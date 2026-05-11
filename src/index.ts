import dotenv from 'dotenv';
dotenv.config();

import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Parser from 'rss-parser';
import { firebaseAdmin } from './config/firebase.js';
import { sendContactNotification, sendLoginNotification, sendPriceAlert, sendAdminReply } from './utils/mailer.js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import http from 'http';
import { Server } from 'socket.io';

const prisma = new PrismaClient();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const app = express();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve uploaded files statically
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}
app.use('/uploads', express.static(uploadsDir));

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

// --- STORAGE CONFIG ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// --- MIDDLEWARE ---
const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = typeof authHeader === 'string' ? authHeader.split(' ')[1] : undefined;

  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  try {
    // Try Local JWT first
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      (req as any).user = await prisma.user.findUnique({ where: { id: decoded.id } });
      if ((req as any).user) return next();
    } catch (e) {
      // If Local JWT fails, try Firebase
      try {
        const decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
        (req as any).user = await prisma.user.findUnique({ where: { firebaseId: decodedToken.uid } });
        if ((req as any).user) return next();
      } catch (fe) {
        // Dev bypass fallback
        try {
          const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
          const uid = payload.user_id || payload.sub;
          (req as any).user = await prisma.user.findUnique({ where: { firebaseId: uid } });
          if ((req as any).user) return next();
        } catch (de) {}
      }
    }
    res.status(401).json({ error: 'Invalid token or user not found' });
  } catch (error) {
    res.status(401).json({ error: 'Authentication failed' });
  }
};

// Unified Admin Middleware (Supports both Local JWT and Firebase)
const adminAuthMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = typeof authHeader === 'string' ? authHeader.split(' ')[1] : undefined;

  if (!token) {
    console.log('❌ [Auth] No token provided');
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    let user;
    
    // Try Local JWT first
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      user = await prisma.user.findUnique({ where: { id: decoded.id } });
      if (user) console.log(`✅ [Auth] Local Admin verified: ${user.email}`);
    } catch (e) {
      // If Local JWT fails, try Firebase
      try {
        let decodedToken;
        try {
          decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
        } catch (fe) {
          // Fallback for dev bypass
          const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
          decodedToken = { uid: payload.user_id || payload.sub };
        }
        user = await prisma.user.findUnique({ where: { firebaseId: decodedToken.uid } });
        if (user) console.log(`✅ [Auth] Firebase Admin verified: ${user.email}`);
      } catch (fe) {
        console.error('❌ [Auth] All auth methods failed');
        return res.status(401).json({ error: 'Invalid token' });
      }
    }

    if (!user) {
      console.log('❌ [Auth] User not found in database');
      return res.status(403).json({ error: 'User not found' });
    }

    if (user.role !== 'ADMIN') {
      console.log(`❌ [Auth] Access denied: User ${user.email} is role ${user.role}, not ADMIN`);
      return res.status(403).json({ error: 'Forbidden. Admin access required.' });
    }

    (req as any).user = user;
    next();
  } catch (error) {
    console.error('❌ [Auth] Internal server error during auth:', error);
    res.status(500).json({ error: 'Internal server error during auth' });
  }
};

const firebaseAuthMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = typeof authHeader === 'string' ? authHeader.split(' ')[1] : undefined;

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    let user;

    // 1. Try Local JWT first (Supports Admins or Local Users)
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      user = await prisma.user.findUnique({ where: { id: decoded.id } });
      if (user) {
        (req as any).user = user;
        return next();
      }
    } catch (e) {
      // Local JWT failed, proceed to Firebase
    }

    // 2. Try Firebase Auth
    try {
      const decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
      
      // Sync with local database
      user = await prisma.user.findUnique({
        where: { firebaseId: decodedToken.uid }
      });

      if (!user) {
        // Check if a user with the same email already exists
        const existingUser = await prisma.user.findUnique({
          where: { email: decodedToken.email || '' }
        });

        if (existingUser) {
          // Link the Firebase ID to the existing account
          user = await prisma.user.update({
            where: { id: existingUser.id },
            data: { 
              firebaseId: decodedToken.uid,
              avatar: existingUser.avatar || decodedToken.picture || ''
            }
          });
          console.log(`🔗 Linked Google account to existing user: ${user.email}`);
        } else {
          // Create a new user if none exists
          user = await prisma.user.create({
            data: {
              firebaseId: decodedToken.uid,
              email: decodedToken.email || '',
              name: decodedToken.name || '',
              avatar: decodedToken.picture || '',
              role: 'USER'
            }
          });
          console.log(`✨ Created new user via Firebase: ${user.email}`);
        }
      }

      (req as any).user = user;
      return next();
    } catch (fe) {
      console.error('❌ [UserAuth] All auth methods failed:', fe.message);
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
  } catch (error) {
    console.error('❌ [UserAuth] Internal Auth Error:', error);
    res.status(500).json({ error: 'Internal authentication failure' });
  }
};

// --- Verification APIs ---
app.post('/api/user/verify', firebaseAuthMiddleware, async (req: any, res) => {
  try {
    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: { verificationStatus: 'Pending' }
    });
    res.json(user);
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ error: 'Failed to submit verification request' });
  }
});

// Update Profile
app.patch('/api/user/profile', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const user = (req as any).user;
  const { name, avatar } = req.body;
  try {
    const updated = await prisma.user.update({
      where: { id: user.id },
      data: { name, avatar }
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Update Password (only for local users)
app.post('/api/user/password', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const user = (req as any).user;
  const { oldPassword, newPassword } = req.body;
  try {
    if (!user.password) {
      return res.status(400).json({ error: 'Google account does not have a password. Please use Google login.' });
    }

    const isValid = await bcrypt.compare(String(oldPassword), user.password);
    if (!isValid) {
      return res.status(401).json({ error: 'Current password is incorrect' });
    }

    const hashedPassword = await bcrypt.hash(String(newPassword), 10);
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword }
    });
    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update password' });
  }
});

app.get('/api/admin/verifications/pending', adminAuthMiddleware, async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      where: { verificationStatus: 'Pending' }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pending verifications' });
  }
});

app.patch('/api/admin/verifications/:id/approve', adminAuthMiddleware, async (req, res) => {
  try {
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { 
        isVerified: true,
        verificationStatus: 'Approved'
      }
    });
    
    // Notify user
    await prisma.notification.create({
      data: {
        userId: user.id,
        title: 'Xác minh thành công 🌟',
        message: 'Tài khoản của bạn đã được cấp Tích xanh VIP. Chúc mừng bạn!',
        type: 'Success',
        link: '/profile'
      }
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to approve verification' });
  }
});

app.patch('/api/admin/verifications/:id/reject', adminAuthMiddleware, async (req, res) => {
  try {
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { verificationStatus: 'Rejected' }
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to reject verification' });
  }
});

// --- AI Recommendations API ---
app.post('/api/ai/recommendations', firebaseAuthMiddleware, async (req: any, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { firebaseId: req.user.uid },
      include: { wishlist: true }
    });

    if (!user) return res.status(404).json({ error: 'User not found' });

    const allProperties = await prisma.property.findMany({
      where: { status: 'Available' },
      select: { id: true, title: true, price: true, city: true, area: true, bedrooms: true }
    });

    const wishlistIds = (user as any).wishlist.map((w: any) => w.propertyId);
    
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      const random = allProperties.sort(() => 0.5 - Math.random()).slice(0, 3);
      return res.json(random.map(r => r.id));
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const prompt = `Dựa trên danh sách các dự án bất động sản mà người dùng đã thích (IDs: ${wishlistIds.join(', ')}), 
    hãy chọn ra 3 dự án phù hợp nhất từ danh sách sau đây: ${JSON.stringify(allProperties)}.
    Chỉ trả về danh sách 3 ID của các dự án phù hợp nhất dưới dạng mảng JSON [ "id1", "id2", "id3" ], không giải thích gì thêm.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const recommendedIds = JSON.parse(text.match(/\[.*\]/)?.[0] || '[]');
    res.json(recommendedIds);
  } catch (error) {
    console.error('AI Error:', error);
    const all = await prisma.property.findMany({ where: { status: 'Available' }, take: 3 });
    res.json(all.map(p => p.id));
  }
});

// --- AUTH ROUTES ---

app.post('/api/auth/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email: String(email) } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isValid = await bcrypt.compare(String(password), user.password);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Gửi email thông báo bảo mật
    sendLoginNotification(user).catch(err => console.error('Login notify error:', err));

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// --- PUBLIC ROUTES ---

// Get Site Settings
app.get('/api/settings', async (req: Request, res: Response) => {
  try {
    const settings = await prisma.siteSettings.findFirst();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

// Get All Properties
app.get('/api/properties', async (req: Request, res: Response) => {
  try {
    const properties = await prisma.property.findMany({
      where: { status: 'Available' }, // Only show approved/available properties
      include: {
        images: true,
        features: true,
        agent: true
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch properties' });
  }
});

// Get Single Property
app.get('/api/properties/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const property = await prisma.property.findUnique({
      where: { id: String(id) },
      include: {
        images: true,
        features: true,
        agent: true
      }
    });
    if (!property) return res.status(404).json({ error: 'Property not found' });
    res.json(property);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch property' });
  }
});

// Get Blog Posts
app.get('/api/blogs', async (req: Request, res: Response) => {
  try {
    const blogs = await prisma.blogPost.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
});

// Submit Contact Lead
app.post('/api/contacts', async (req: Request, res: Response) => {
  const { name, email, phone, message, propertyTitle } = req.body;
  try {
    const lead = await prisma.contactLead.create({
      data: { 
        name: String(name), 
        email: String(email), 
        phone: String(phone), 
        message: String(message), 
        propertyTitle: propertyTitle ? String(propertyTitle) : null 
      }
    });
    
    // Gửi mail thông báo
    sendContactNotification(lead).catch(err => console.error('Email notify error:', err));

    res.status(201).json({ message: 'Message sent successfully', lead });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit contact' });
  }
});

// --- MEMBER ROUTES (Firebase Protected) ---

// Get current user profile
app.get('/api/user/profile', firebaseAuthMiddleware, (req: Request, res: Response) => {
  res.json((req as any).user);
});

// Post Property (as User)
app.post('/api/user/properties', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const user = (req as any).user;
  const { title, price, currency, description, bedrooms, bathrooms, area, address, city, country, lat, lng, images, features } = req.body;
  
  try {
    const property = await prisma.property.create({
      data: {
        title: String(title || 'Chưa có tiêu đề'),
        price: Number(price) || 0,
        currency: String(currency || 'USD'),
        description: String(description || ''),
        bedrooms: Number(bedrooms) || 0,
        bathrooms: Number(bathrooms) || 0,
        area: Number(area) || 0,
        address: String(address || ''),
        city: String(city || ''),
        country: String(country || 'Vietnam'),
        lat: lat ? Number(lat) : null,
        lng: lng ? Number(lng) : null,
        status: 'Pending', 
        userId: user.id,
        images: { create: (images || []).map((url: string) => ({ url })) },
        features: { create: (features || []) }
      },
      include: { images: true, features: true }
    });
    res.status(201).json(property);
  } catch (error: any) {
    console.error('❌ Error submitting property:', error);
    res.status(500).json({ error: 'Failed to submit property', details: error.message });
  }
});

// Get User's Properties
app.get('/api/user/my-properties', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const user = (req as any).user;
  try {
    const properties = await prisma.property.findMany({
      where: { userId: user.id },
      include: { images: true, features: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch your properties' });
  }
});

// Wishlist toggle
app.post('/api/user/wishlist/toggle', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const user = (req as any).user;
  const { propertyId } = req.body;

  try {
    const existing = await prisma.wishlist.findUnique({
      where: { userId_propertyId: { userId: user.id, propertyId } }
    });

    if (existing) {
      await prisma.wishlist.delete({ where: { id: existing.id } });
      return res.json({ active: false });
    } else {
      await prisma.wishlist.create({ data: { userId: user.id, propertyId } });
      return res.json({ active: true });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update wishlist' });
  }
});

// Get Wishlist
app.get('/api/user/wishlist', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const user = (req as any).user;
  try {
    const wishlist = await prisma.wishlist.findMany({
      where: { userId: user.id },
      include: { property: { include: { images: true } } }
    });
    res.json(wishlist.map(w => w.property));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch wishlist' });
  }
});

// --- ADMIN ROUTES (Protected) ---

// Upload Image
app.post('/api/admin/upload', authMiddleware, upload.single('image'), (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.json({ url: fileUrl });
});

// --- Properties CRUD ---
app.post('/api/admin/properties', authMiddleware, async (req: Request, res: Response) => {
  const { title, price, currency, description, bedrooms, bathrooms, area, address, city, country, lat, lng, images, features, agentId, isFeatured, status } = req.body;
  try {
    const property = await prisma.property.create({
      data: {
        title: String(title),
        price: Number(price),
        currency: String(currency),
        description: String(description),
        bedrooms: Number(bedrooms),
        bathrooms: Number(bathrooms),
        area: Number(area),
        address: String(address),
        city: String(city),
        country: String(country),
        lat: lat ? Number(lat) : null,
        lng: lng ? Number(lng) : null,
        isFeatured: Boolean(isFeatured),
        status: String(status),
        agentId: agentId ? String(agentId) : null,
        images: { create: (images || []).map((url: string) => ({ url })) },
        features: { create: (features || []) }
      },
      include: { images: true, features: true }
    });
    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create property' });
  }
});

app.put('/api/admin/properties/:id', authMiddleware, async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, price, currency, description, bedrooms, bathrooms, area, address, city, country, lat, lng, images, features, agentId, isFeatured, status } = req.body;
  try {
    const propertyId = String(id);
    
    // Check for price change
    const existing = await prisma.property.findUnique({ where: { id: propertyId } });
    const oldPrice = existing?.price || 0;
    const newPrice = Number(price);

    await prisma.propertyImage.deleteMany({ where: { propertyId } });
    await prisma.propertyFeature.deleteMany({ where: { propertyId } });

    const property = await prisma.property.update({
      where: { id: propertyId },
      data: {
        title: String(title),
        price: newPrice,
        currency: String(currency),
        description: String(description),
        bedrooms: Number(bedrooms),
        bathrooms: Number(bathrooms),
        area: Number(area),
        address: String(address),
        city: String(city),
        country: String(country),
        lat: lat ? Number(lat) : null,
        lng: lng ? Number(lng) : null,
        isFeatured: Boolean(isFeatured),
        status: String(status),
        agentId: agentId ? String(agentId) : null,
        images: { create: (images || []).map((url: string) => ({ url })) },
        features: { create: (features || []) }
      },
      include: { images: true, features: true }
    });

    // Notify users if price decreased
    if (newPrice < oldPrice) {
      const wishlisted = await prisma.wishlist.findMany({
        where: { propertyId },
        include: { user: true }
      });
      
      wishlisted.forEach(w => {
        if (w.user.email) {
          sendPriceAlert(w.user.email, property, oldPrice).catch(err => console.error('Price alert error:', err));
        }
        // Also create an in-app notification
        prisma.notification.create({
          data: {
            userId: w.userId,
            title: 'Giảm giá dự án!',
            message: `Dự án "${property.title}" bạn đang quan tâm vừa giảm giá xuống còn $${newPrice.toLocaleString()}.`,
            type: 'PriceAlert',
            link: `/properties/${property.id}`
          }
        }).catch(err => console.error('Create notification error:', err));
      });
    }

    res.json(property);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update property' });
  }
});

// --- NOTIFICATION ROUTES ---

app.get('/api/user/notifications', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const user = (req as any).user;
  try {
    const notifications = await prisma.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' }
    });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

app.patch('/api/user/notifications/:id/read', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const notification = await prisma.notification.update({
      where: { id: String(id) },
      data: { isRead: true }
    });
    res.json(notification);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update notification' });
  }
});

app.patch('/api/user/notifications/read-all', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const user = (req as any).user;
  try {
    await prisma.notification.updateMany({
      where: { userId: user.id, isRead: false },
      data: { isRead: true }
    });
    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update notifications' });
  }
});

app.delete('/api/admin/properties/:id', authMiddleware, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.property.delete({ where: { id: String(id) } });
    res.json({ message: 'Property deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete property' });
  }
});

// Moderate Property (Approve/Reject)
app.patch('/api/admin/properties/:id/status', adminAuthMiddleware, async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body; // 'Available', 'Pending', 'Sold'
  try {
    const property = await prisma.property.update({
      where: { id: String(id) },
      data: { status: String(status) },
      include: { user: true }
    });

    // Create notification for user
    if (property.userId) {
      const notification = await prisma.notification.create({
        data: {
          userId: property.userId,
          title: status === 'Available' ? 'Tin đăng được duyệt 🏠' : 'Tin đăng bị từ chối ⚠️',
          message: status === 'Available' 
            ? `Tuyệt vời! Dự án "${property.title}" của bạn đã được phê duyệt và đang hiển thị công khai.` 
            : `Rất tiếc, dự án "${property.title}" của bạn không đủ điều kiện hiển thị. Vui lòng kiểm tra lại thông tin.`,
          type: 'Moderation',
          link: status === 'Available' ? `/properties/${property.id}` : '/dashboard'
        }
      });

      // Real-time notification via socket
      io.to(property.userId).emit('new_notification', notification);
    }

    res.json(property);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update property status' });
  }
});

// Get Pending Properties for Moderation
app.get('/api/admin/properties/pending', adminAuthMiddleware, async (req: Request, res: Response) => {
  try {
    console.log('Fetching pending properties...');
    const pending = await prisma.property.findMany({
      where: { 
        OR: [
          { status: 'Pending' },
          { status: 'pending' }
        ]
      },
      include: {
        images: true,
        features: true,
        user: true
      },
      orderBy: { createdAt: 'desc' }
    });
    console.log(`Found ${pending.length} pending properties`);
    res.json(pending);
  } catch (error) {
    console.error('Failed to fetch pending properties:', error);
    res.status(500).json({ error: 'Failed to fetch pending properties' });
  }
});

// --- Blogs CRUD ---
app.post('/api/admin/blogs', authMiddleware, async (req: Request, res: Response) => {
  const { title, excerpt, content, category, author, image, readTime } = req.body;
  try {
    const blog = await prisma.blogPost.create({
      data: { 
        title: String(title), 
        excerpt: String(excerpt), 
        content: String(content), 
        category: String(category), 
        author: String(author), 
        image: String(image), 
        readTime: String(readTime) 
      }
    });
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create blog post' });
  }
});

app.put('/api/admin/blogs/:id', authMiddleware, async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, excerpt, content, category, author, image, readTime } = req.body;
  try {
    const blog = await prisma.blogPost.update({
      where: { id: String(id) },
      data: { 
        title: String(title), 
        excerpt: String(excerpt), 
        content: String(content), 
        category: String(category), 
        author: String(author), 
        image: String(image), 
        readTime: String(readTime) 
      }
    });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update blog post' });
  }
});

app.delete('/api/admin/blogs/:id', authMiddleware, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.blogPost.delete({ where: { id: String(id) } });
    res.json({ message: 'Blog post deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete blog post' });
  }
});

// --- CHAT API ---
// Get all conversations for a user
app.get('/api/chat/conversations', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const user = (req as any).user;
  try {
    const conversations = await prisma.conversation.findMany({
      where: {
        users: { some: { id: user.id } }
      },
      include: {
        users: {
          select: { id: true, name: true, avatar: true, email: true }
        },
        messages: {
          take: 1,
          orderBy: { createdAt: 'desc' }
        }
      },
      orderBy: { updatedAt: 'desc' }
    });
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

// Get messages for a conversation
app.get('/api/chat/conversations/:id/messages', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const messages = await prisma.chatMessage.findMany({
      where: { conversationId: String(id) },
      include: { sender: { select: { id: true, name: true, avatar: true } } },
      orderBy: { createdAt: 'asc' }
    });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Create or get conversation between current user and another user
app.post('/api/chat/conversations', firebaseAuthMiddleware, async (req: Request, res: Response) => {
  const user = (req as any).user;
  const { participantId } = req.body;
  
  if (!participantId) return res.status(400).json({ error: 'Participant ID is required' });

  try {
    // Check if conversation already exists between these two users
    const existing = await prisma.conversation.findFirst({
      where: {
        AND: [
          { users: { some: { id: user.id } } },
          { users: { some: { id: participantId } } }
        ]
      },
      include: {
        users: { select: { id: true, name: true, avatar: true } }
      }
    });

    if (existing) return res.json(existing);

    // Create new conversation
    const conversation = await prisma.conversation.create({
      data: {
        users: {
          connect: [
            { id: user.id },
            { id: participantId }
          ]
        }
      },
      include: {
        users: { select: { id: true, name: true, avatar: true } }
      }
    });
    res.status(201).json(conversation);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create conversation' });
  }
});

// --- Settings and Contacts ---
app.put('/api/admin/settings', authMiddleware, async (req: Request, res: Response) => {
  const { siteName, slogan, logoUrl, email, phone, address, facebook, instagram, linkedin, youtube } = req.body;
  try {
    const settings = await prisma.siteSettings.update({
      where: { id: 1 }, 
      data: { 
        siteName: String(siteName), 
        slogan: String(slogan), 
        logoUrl: logoUrl ? String(logoUrl) : null, 
        email: String(email), 
        phone: String(phone), 
        address: String(address), 
        facebook: facebook ? String(facebook) : null, 
        instagram: instagram ? String(instagram) : null, 
        linkedin: linkedin ? String(linkedin) : null, 
        youtube: youtube ? String(youtube) : null 
      }
    });
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

app.get('/api/admin/contacts', adminAuthMiddleware, async (req: Request, res: Response) => {
  try {
    const contacts = await prisma.contactLead.findMany({
      orderBy: { createdAt: 'desc' }
    });
    console.log(`📋 Admin Contacts Fetch: Found ${contacts.length} items`);
    res.json(contacts);
  } catch (error) {
    console.error('❌ Failed to fetch contacts:', error);
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

app.patch('/api/admin/contacts/:id/status', adminAuthMiddleware, async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const contact = await prisma.contactLead.update({
      where: { id: String(id) },
      data: { status: String(status) }
    });
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update contact status' });
  }
});

app.post('/api/admin/contacts/:id/reply', adminAuthMiddleware, async (req: Request, res: Response) => {
  const { id } = req.params;
  const { message } = req.body;

  try {
    const contact = await prisma.contactLead.findUnique({
      where: { id: String(id) }
    });

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    // 1. Tìm người dùng dựa trên email để gửi thông báo in-app
    const targetUser = await prisma.user.findUnique({
      where: { email: contact.email }
    });

    if (targetUser) {
      // Tạo thông báo trong database
      const notification = await prisma.notification.create({
        data: {
          userId: targetUser.id,
          title: 'Phản hồi từ Ban Quản Trị 🏠',
          message: message, // Nội dung admin viết
          type: 'System',
          link: '/dashboard'
        }
      });

      // Gửi real-time qua socket.io
      io.to(targetUser.id).emit('new_notification', notification);
    } else {
      // Nếu khách hàng chưa có tài khoản, báo lỗi để admin biết
      return res.status(400).json({ error: 'Khách hàng này chưa có tài khoản trên hệ thống để nhận thông báo.' });
    }

    // 2. Cập nhật trạng thái
    const updatedContact = await prisma.contactLead.update({
      where: { id: String(id) },
      data: { status: 'Responded' }
    });

    res.json({ 
      message: 'Đã gửi phản hồi vào phần thông báo của khách hàng!', 
      contact: updatedContact 
    });
  } catch (error) {
    console.error('Error in admin reply:', error);
    res.status(500).json({ error: 'Internal server error when sending notification' });
  }
});

app.delete('/api/admin/contacts/:id', adminAuthMiddleware, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.contactLead.delete({
      where: { id: String(id) }
    });
    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete contact' });
  }
});

// --- RSS FEEDS — Crawl trực tiếp báo BĐS Việt Nam mỗi lần gọi API ---
const rssParser = new Parser({
  timeout: 15000, // Tăng timeout lên 15s cho mạng chậm
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
  },
  customFields: {
    item: [
      ['media:content', 'mediaContent'],
      ['media:thumbnail', 'mediaThumbnail'],
      ['description', 'description'],
      ['content:encoded', 'contentEncoded']
    ],
  },
});

// Endpoint cho Make.com hoặc các công cụ tự động đẩy tin vào
app.post('/api/webhooks/news', async (req: Request, res: Response) => {
  const { secret, title, excerpt, content, category, author, image, link } = req.body;
  
  // Đơn giản hóa bảo mật bằng secret key từ .env hoặc mặc định
  if (secret !== 'homeos_webhook_2026' && process.env.WEBHOOK_SECRET !== secret) {
    return res.status(401).json({ error: 'Unauthorized webhook request' });
  }

  try {
    const blog = await prisma.blogPost.create({
      data: {
        title: String(title),
        excerpt: String(excerpt),
        content: String(content || excerpt),
        category: String(category || 'Tin Tức'),
        author: String(author || 'Make.com'),
        image: String(image || PROPERTY_IMAGES[0]),
        readTime: '5 phút'
      }
    });
    res.status(201).json({ message: 'News pushed successfully', blog });
  } catch (error) {
    res.status(500).json({ error: 'Failed to push news' });
  }
});

const PROPERTY_IMAGES = [
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=600',
];

app.get('/api/rss-feeds', async (req: Request, res: Response) => {
  console.log('📡 Fetching RSS feeds...');
  const allItems: any[] = [];
  
  const VN_REALESTATE_RSS = [
    { url: 'https://vnexpress.net/rss/bat-dong-san.rss', author: 'VnExpress', category: 'Thị Trường' },
    { url: 'https://cafef.vn/bat-dong-san.rss', author: 'CafeF', category: 'Tài Chính' },
    { url: 'https://cafeland.vn/rss/tin-tuc-1/', author: 'CafeLand', category: 'Tin Tức' },
    { url: 'https://reatimes.vn/rss', author: 'Reatimes', category: 'Phân Tích' },
  ];

  const results = await Promise.allSettled(
    VN_REALESTATE_RSS.map(async (source) => {
      try {
        console.log(`   - Crawling: ${source.author}`);
        const feed = await rssParser.parseURL(source.url);
        
        return (feed.items || []).slice(0, 8).map((item: any, idx: number) => {
          let image = PROPERTY_IMAGES[idx % PROPERTY_IMAGES.length];
          if (item.enclosure?.url) image = item.enclosure.url;
          else if (item.mediaContent?.$?.url) image = item.mediaContent.$.url;
          else if (item.mediaThumbnail?.$?.url) image = item.mediaThumbnail.$.url;
          else {
            const description = item.description || item.contentEncoded || '';
            const imgMatch = description.match(/src="([^"]+)"/);
            if (imgMatch) image = imgMatch[1];
          }

          const rawExcerpt = item.contentSnippet || item.description || '';
          const excerpt = rawExcerpt.replace(/<[^>]*>/g, '').trim().slice(0, 180) + '...';

          return {
            id: `${source.author}-${item.guid || idx}-${Date.now()}`,
            title: item.title?.trim() || 'Tin tức BĐS',
            excerpt,
            link: item.link || '#',
            image,
            author: source.author,
            category: source.category,
            date: item.pubDate || item.isoDate || new Date().toISOString(),
            isExternal: true,
          };
        });
      } catch (err: any) {
        console.error(`   ❌ Failed: ${source.author} - ${err.message}`);
        return [];
      }
    })
  );

  results.forEach((res) => {
    if (res.status === 'fulfilled') {
      allItems.push(...res.value);
    }
  });

  console.log(`📊 Total RSS items: ${allItems.length}`);
  allItems.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  res.json(allItems);
});

server.listen(PORT, () => {
  console.log(`🚀 HomeOS Backend with Real-time Chat is running at http://localhost:${PORT}`);
});

// --- SOCKET.IO CHAT LOGIC ---
io.on('connection', (socket) => {
  console.log('🔌 New client connected:', socket.id);

  socket.on('join_conversation', (conversationId) => {
    socket.join(conversationId);
    console.log(`🗨️ User joined conversation: ${conversationId}`);
  });

  socket.on('join_user', (userId) => {
    socket.join(userId);
    console.log(`🔔 User joined private notification room: ${userId}`);
  });

  socket.on('send_message', async (data) => {
    const { conversationId, senderId, content } = data;
    try {
      const message = await prisma.chatMessage.create({
        data: {
          content,
          senderId,
          conversationId
        },
        include: { sender: true }
      });

      // Broadcast to everyone in the room
      io.to(conversationId).emit('receive_message', message);
      
      // Update conversation updatedAt
      await prisma.conversation.update({
        where: { id: conversationId },
        data: { updatedAt: new Date() }
      });
    } catch (error) {
      console.error('Error sending message via socket:', error);
    }
  });

  socket.on('disconnect', () => {
    console.log('🔌 Client disconnected');
  });
});

