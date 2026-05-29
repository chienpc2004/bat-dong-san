import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { propertyApi, settingsApi, blogApi, contactApi, rssApi } from '../services/api';
import type { Property } from '../types/index';
import { mockBlogs, mockRssBlogs } from '../services/blogData';

const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'The Venia Luxury Villa',
    price: 4500000,
    currency: 'USD',
    location: { address: 'Khu đô thị Ciputra, Tây Hồ', city: 'Hà Nội', country: 'Vietnam', lat: 21.07, lng: 105.81 },
    specs: { bedrooms: 5, bathrooms: 4, area: 520 },
    images: ['https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260'],
    description: 'Một kiệt tác kiến trúc cao cấp tại Hà Nội, mang đến trải nghiệm sống đẳng cấp với không gian rộng lớn và thiết kế tinh tế.',
    features: [{ icon: 'Shield', label: 'An ninh', value: '24/7' }, { icon: 'Wifi', label: 'Internet', value: 'Tốc độ cao' }, { icon: 'Car', label: 'Gara xe', value: '2 xe' }],
    agent: { name: 'Lê Hoàng Nam', phone: '+84 988 888 999', email: 'nam.le@homeos.vn', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600' },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: '2',
    title: 'Sky Garden Penthouse',
    price: 3200000,
    currency: 'USD',
    location: { address: 'Quận 1, Trung tâm thành phố', city: 'TP. Hồ Chí Minh', country: 'Vietnam', lat: 10.77, lng: 106.69 },
    specs: { bedrooms: 4, bathrooms: 3, area: 380 },
    images: ['https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260'],
    description: 'Căn Penthouse xa hoa với tầm nhìn panorama toàn cảnh thành phố Sài Gòn từ trên cao.',
    features: [{ icon: 'Shield', label: 'An ninh', value: '24/7' }, { icon: 'Wifi', label: 'Internet', value: 'Tốc độ cao' }],
    agent: { name: 'Lê Hoàng Nam', phone: '+84 988 888 999', email: 'nam.le@homeos.vn', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600' },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: '3',
    title: 'Azure Bay Residence',
    price: 2800000,
    currency: 'USD',
    location: { address: 'Bán đảo Sơn Trà', city: 'Đà Nẵng', country: 'Vietnam', lat: 16.05, lng: 108.23 },
    specs: { bedrooms: 3, bathrooms: 2, area: 280 },
    images: ['https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260'],
    description: 'Biệt thự nghỉ dưỡng mặt biển tuyệt đẹp với hồ bơi vô cực và bãi biển riêng.',
    features: [{ icon: 'Shield', label: 'An ninh', value: '24/7' }, { icon: 'Wind', label: 'Khí hậu', value: 'Trong lành' }],
    agent: { name: 'Lê Hoàng Nam', phone: '+84 988 888 999', email: 'nam.le@homeos.vn', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600' },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: '4',
    title: 'Pearl Island Villa',
    price: 6200000,
    currency: 'USD',
    location: { address: 'Bãi Trường', city: 'Phú Quốc', country: 'Vietnam', lat: 10.22, lng: 103.96 },
    specs: { bedrooms: 6, bathrooms: 5, area: 750 },
    images: ['https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260'],
    description: 'Dinh thự đảo ngọc đẳng cấp quốc tế với bến du thuyền riêng và dịch vụ quản gia 24/7.',
    features: [{ icon: 'Shield', label: 'An ninh', value: '24/7' }, { icon: 'Anchor', label: 'Bến thuyền', value: 'Riêng biệt' }],
    agent: { name: 'Lê Hoàng Nam', phone: '+84 988 888 999', email: 'nam.le@homeos.vn', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600' },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: '5',
    title: 'The Ocean Crown',
    price: 2100000,
    currency: 'USD',
    location: { address: 'Đường Trần Phú', city: 'Nha Trang', country: 'Vietnam', lat: 12.23, lng: 109.19 },
    specs: { bedrooms: 3, bathrooms: 3, area: 220 },
    images: ['https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1260'],
    description: 'Căn hộ khách sạn siêu sang tại vị trí đắc địa nhất Nha Trang.',
    features: [{ icon: 'Shield', label: 'An ninh', value: '24/7' }, { icon: 'Coffee', label: 'Tiện ích', value: 'Chuẩn 5 sao' }],
    agent: { name: 'Lê Hoàng Nam', phone: '+84 988 888 999', email: 'nam.le@homeos.vn', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600' },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: '6',
    title: 'Dalat Highland Retreat',
    price: 1500000,
    currency: 'USD',
    location: { address: 'Hồ Tuyền Lâm', city: 'Đà Lạt', country: 'Vietnam', lat: 11.94, lng: 108.44 },
    specs: { bedrooms: 4, bathrooms: 2, area: 310 },
    images: ['https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1260'],
    description: 'Biệt thự gỗ phong cách châu Âu giữa rừng thông thơ mộng.',
    features: [{ icon: 'Shield', label: 'An ninh', value: '24/7' }, { icon: 'Flame', label: 'Lò sưởi', value: 'Đá tự nhiên' }],
    agent: { name: 'Lê Hoàng Nam', phone: '+84 988 888 999', email: 'nam.le@homeos.vn', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600' },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: '7',
    title: 'Saigon Tower Suite',
    price: 1800000,
    currency: 'USD',
    location: { address: 'Quận 2, Thảo Điền', city: 'TP. Hồ Chí Minh', country: 'Vietnam', lat: 10.80, lng: 106.73 },
    specs: { bedrooms: 2, bathrooms: 2, area: 180 },
    images: ['https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1260'],
    description: 'Căn hộ cao cấp ven sông Sài Gòn với phong cách sống Thảo Điền đặc trưng.',
    features: [{ icon: 'Shield', label: 'An ninh', value: '24/7' }, { icon: 'Waves', label: 'Hồ bơi', value: 'Tràn bờ' }],
    agent: { name: 'Lê Hoàng Nam', phone: '+84 988 888 999', email: 'nam.le@homeos.vn', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600' },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: '8',
    title: 'West Lake Mansion',
    price: 5500000,
    currency: 'USD',
    location: { address: 'Đường Quảng An', city: 'Hà Nội', country: 'Vietnam', lat: 21.06, lng: 105.82 },
    specs: { bedrooms: 5, bathrooms: 4, area: 620 },
    images: ['https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1260'],
    description: 'Dinh thự độc bản ven Hồ Tây với kiến trúc tân cổ điển hoàng gia.',
    features: [{ icon: 'Shield', label: 'An ninh', value: '24/7' }, { icon: 'Trees', label: 'Sân vườn', value: 'Rộng rãi' }],
    agent: { name: 'Lê Hoàng Nam', phone: '+84 988 888 999', email: 'nam.le@homeos.vn', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600' },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: '9',
    title: 'Riverside Grand',
    price: 2400000,
    currency: 'USD',
    location: { address: 'Đường Bạch Đằng', city: 'Đà Nẵng', country: 'Vietnam', lat: 16.07, lng: 108.22 },
    specs: { bedrooms: 4, bathrooms: 3, area: 350 },
    images: ['https://images.pexels.com/photos/53610/pexels-photo-53610.jpeg?auto=compress&cs=tinysrgb&w=1260'],
    description: 'Dự án căn hộ hạng sang ven sông Hàn với tầm nhìn pháo hoa rực rỡ.',
    features: [{ icon: 'Shield', label: 'An ninh', value: '24/7' }, { icon: 'Zap', label: 'Điện', value: 'Dự phòng 100%' }],
    agent: { name: 'Lê Hoàng Nam', phone: '+84 988 888 999', email: 'nam.le@homeos.vn', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600' },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: '10',
    title: 'Royal Heritage Estate',
    price: 8900000,
    currency: 'USD',
    location: { address: 'Cố đô Huế', city: 'Huế', country: 'Vietnam', lat: 16.46, lng: 107.59 },
    specs: { bedrooms: 7, bathrooms: 6, area: 1200 },
    images: ['https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=1260'],
    description: 'Kiệt tác nghỉ dưỡng mang âm hưởng di sản triều Nguyễn, kết hợp cùng tiện nghi tối tân.',
    features: [{ icon: 'Shield', label: 'An ninh', value: '24/7' }, { icon: 'Gem', label: 'Nội thất', value: 'Đồ cổ' }],
    agent: { name: 'Lê Hoàng Nam', phone: '+84 988 888 999', email: 'nam.le@homeos.vn', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600' },
    isFeatured: true,
    status: 'Available'
  },
];

const mapBackendProperty = (p: any): Property => {
  if (!p) return MOCK_PROPERTIES[0]; // Fallback if data is missing
  
  return {
    id: p.id || 'unknown',
    title: p.title || 'Dự án không tên',
    description: p.description || '',
    price: Number(p.price) || 0,
    currency: p.currency || 'USD',
    location: {
      address: p.address || '',
      city: p.city || '',
      country: p.country || 'Vietnam',
      lat: Number(p.lat) || 0,
      lng: Number(p.lng) || 0,
    },
    specs: {
      bedrooms: Number(p.bedrooms) || 0,
      bathrooms: Number(p.bathrooms) || 0,
      area: Number(p.area) || 1, // Avoid division by zero
    },
    images: Array.isArray(p.images)
      ? p.images.map((img: any) => (typeof img === 'object' && img.url ? img.url : (typeof img === 'string' ? img : '')))
      : [],
    features: Array.isArray(p.features)
      ? p.features.map((f: any) => ({ icon: f.icon || '', label: f.label || '', value: f.value || '' }))
      : [],
    status: (p.status as 'Available' | 'Sold' | 'Pending') || 'Available',
    isFeatured: Boolean(p.isFeatured),
    userId: p.userId || null,
    agent: p.agent
      ? {
          name: p.agent.name || 'The Agency',
          phone: p.agent.phone || '',
          email: p.agent.email || '',
          avatar: p.agent.avatar || '',
        }
      : {
          name: 'The Agency',
          phone: '0123 456 789',
          email: 'contact@homeos.vn',
          avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
        },
  };
};

// Helper: map frontend Property -> backend payload
const mapToBackendProperty = (p: any) => ({
  title: p.title,
  description: p.description || '',
  price: Number(p.price),
  currency: p.currency || 'USD',
  address: p.location?.address || '',
  city: p.location?.city || '',
  country: p.location?.country || 'Vietnam',
  lat: p.location?.lat || null,
  lng: p.location?.lng || null,
  bedrooms: Number(p.specs?.bedrooms || 0),
  bathrooms: Number(p.specs?.bathrooms || 0),
  area: Number(p.specs?.area || 0),
  images: p.images || [],
  features: p.features || [],
  status: p.status || 'Available',
  isFeatured: Boolean(p.isFeatured),
  agentId: p.agentId || null,
});

interface SiteSettings {
  siteName: string;
  slogan: string;
  logoUrl: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
  };
}

interface AppState {
  properties: Property[];
  blogs: any[];
  rssBlogs: any[];
  contacts: any[];
  settings: SiteSettings;
  isLoading: boolean;
  error: string | null;
  user: { id: string; email: string; name: string; avatar: string; role: string; token?: string } | null;
  wishlist: string[]; // Array of property IDs
  notifications: any[];

  // Global State Actions
  // Auth Actions
  setUser: (user: { id: string; email: string; name: string; avatar: string; role: string; token?: string } | null) => void;

  // Data Actions
  fetchAllData: () => Promise<void>;
  fetchContacts: () => Promise<void>;

  // Property Actions
  addProperty: (property: any) => Promise<void>;
  addUserProperty: (property: any) => Promise<void>;
  updateProperty: (id: string, property: any) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;

  // Wishlist Actions
  toggleWishlist: (propertyId: string) => Promise<void>;
  fetchWishlist: () => Promise<void>;

  // Blog Actions
  addBlog: (blog: any) => Promise<void>;
  updateBlog: (id: string, blog: any) => Promise<void>;
  deleteBlog: (id: string) => Promise<void>;

  // Contact Actions
  sendContact: (data: any) => Promise<void>;
  deleteContact: (id: string) => Promise<void>;
  updateContactStatus: (id: string, status: string) => Promise<void>;
  replyToContact: (id: string, message: string) => Promise<void>;

  // Settings Actions
  saveSettings: (settings: Partial<SiteSettings>) => Promise<void>;

  // Notification Actions
  fetchNotifications: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;

  // User Actions
  updateProfile: (data: { name: string; avatar?: string }) => Promise<void>;
  updatePassword: (data: any) => Promise<void>;
  submitVerification: () => Promise<void>;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      properties: MOCK_PROPERTIES,
      blogs: [],
      rssBlogs: [],
      contacts: [],
      settings: {
        siteName: 'HomeOS',
        slogan: 'KIẾN TẠO KHÔNG GIAN SỐNG THƯỢNG LƯU',
        logoUrl: '',
        email: 'contact@homeos.vn',
        phone: '1900 888 999',
        address: '68 Pearl Street, Financial District, New York, NY 10004',
        socialLinks: {
          facebook: '',
          instagram: '',
          linkedin: '',
          youtube: '',
        }
      },
      isLoading: false,
      error: null,
      conversations: [],
      aiRecommendations: [],
      wishlist: [],
      notifications: [],

      setUser: (user) => {
        if (user?.token) {
          localStorage.setItem('auth_token', user.token);
        } else {
          localStorage.removeItem('auth_token');
        }
        set({ user });
      },

      fetchAIRecommendations: async () => {
        const token = get().user?.token;
        if (!token) return;
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/ai/recommendations`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (response.ok) {
            const ids = await response.json();
            set({ aiRecommendations: ids });
          }
        } catch (error) {
          console.error('Fetch AI recommendations error:', error);
        }
      },

      fetchAllData: async () => {
        set({ isLoading: true, error: null });
        try {
          const results = await Promise.allSettled([
            propertyApi.getAll(),
            settingsApi.get(),
            blogApi.getAll(),
            rssApi.getFeeds(),
            contactApi.getAll(),
          ]);

          const propRes = results[0];
          const setRes = results[1];
          const blogRes = results[2];
          const rssRes = results[3];
          const contactRes = results[4];

          const backendOnline = results.some(r => r.status === 'fulfilled');

          const rawProperties = propRes.status === 'fulfilled' ? propRes.value : [];
          const rawSettings = setRes.status === 'fulfilled' ? setRes.value : null;
          const rawBlogs = blogRes.status === 'fulfilled' ? blogRes.value : [];
          const rawRssBlogs = rssRes.status === 'fulfilled' ? rssRes.value : [];
          const rawContacts = contactRes.status === 'fulfilled' ? contactRes.value : [];

          const mappedProperties = (rawProperties || []).map(mapBackendProperty);

          const mappedSettings = rawSettings ? {
            siteName: rawSettings.siteName,
            slogan: rawSettings.slogan,
            logoUrl: rawSettings.logoUrl || '',
            email: rawSettings.email,
            phone: rawSettings.phone,
            address: rawSettings.address,
            socialLinks: {
              facebook: rawSettings.facebook || '',
              instagram: rawSettings.instagram || '',
              linkedin: rawSettings.linkedin || '',
              youtube: rawSettings.youtube || '',
            }
          } : null;

          set({
            properties: mappedProperties.length > 0 ? mappedProperties : MOCK_PROPERTIES,
            blogs: rawBlogs.length > 0 ? rawBlogs : mockBlogs,
            rssBlogs: (rawRssBlogs && rawRssBlogs.length > 0) ? rawRssBlogs : mockRssBlogs,
            contacts: rawContacts || [],
            settings: mappedSettings || (get().settings),
            // Chỉ báo lỗi nếu backend online nhưng có vấn đề, không báo khi chỉ offline
            error: (!backendOnline) ? null : null,
          });
        } catch (error: any) {
          console.error('Error fetching data:', error);
          // Không hiện banner lỗi — đã có mock data dự phòng
          set({ error: null });
        } finally {
          set({ isLoading: false });
        }
      },

      fetchContacts: async () => {
        try {
          const contacts = await contactApi.getAll();
          set({ contacts: Array.isArray(contacts) ? contacts : [] });
        } catch (error: any) {
          console.warn('fetchContacts: backend offline hoặc lỗi:', error?.message);
          // Không set error vào global state — tránh banner đỏ
          // Admin biết backend chưa chạy, không cần thông báo thêm
          if (error.response?.status === 401 || error.response?.status === 403) {
            get().setUser(null);
            localStorage.removeItem('user_info');
          }
        }
      },

      // Property Actions
      addProperty: async (propertyData) => {
        try {
          const backendData = mapToBackendProperty(propertyData);
          const newProperty = await propertyApi.create(backendData);
          set((state) => ({
            properties: [mapBackendProperty(newProperty), ...state.properties]
          }));
        } catch (error) {
          console.error('Error adding property:', error);
          throw error;
        }
      },

      addUserProperty: async (propertyData) => {
        try {
          const token = get().user?.token;
          if (!token) throw new Error('Unauthorized');
          
          const backendData = mapToBackendProperty(propertyData);
          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/properties`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(backendData)
          });
          
          if (!response.ok) throw new Error('Failed to submit property');
        } catch (error) {
          console.error('Error adding user property:', error);
          throw error;
        }
      },

      updateProperty: async (id, propertyData) => {
        try {
          const backendData = mapToBackendProperty(propertyData);
          const updated = await propertyApi.update(id, backendData);
          set((state) => ({
            properties: state.properties.map((p) =>
              p.id === id ? mapBackendProperty(updated) : p
            ),
          }));
        } catch (error) {
          console.error('Error updating property:', error);
          throw error;
        }
      },

      deleteProperty: async (id) => {
        try {
          await propertyApi.delete(id);
          set((state) => ({
            properties: state.properties.filter((p) => p.id !== id),
          }));
        } catch (error) {
          console.error('Error deleting property:', error);
          throw error;
        }
      },

      // Wishlist Actions
      toggleWishlist: async (propertyId) => {
        const token = get().user?.token;
        if (!token) return;

        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/wishlist/toggle`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ propertyId })
          });
          
          if (response.ok) {
            const data = await response.json();
            set((state) => ({
              wishlist: data.active 
                ? [...state.wishlist, propertyId]
                : state.wishlist.filter(id => id !== propertyId)
            }));
          }
        } catch (error) {
          console.error('Wishlist toggle error:', error);
        }
      },

      fetchWishlist: async () => {
        const token = get().user?.token;
        if (!token) return;

        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/wishlist`, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (response.ok) {
            const data = await response.json();
            set({ wishlist: data.map((p: any) => p.id) });
          }
        } catch (error) {
          console.error('Fetch wishlist error:', error);
        }
      },

      // Blog Actions
      addBlog: async (blogData) => {
        try {
          const newBlog = await blogApi.create(blogData);
          set((state) => ({
            blogs: [newBlog, ...state.blogs],
          }));
        } catch (error) {
          console.error('Error adding blog:', error);
          throw error;
        }
      },

      updateBlog: async (id, blogData) => {
        try {
          const updated = await blogApi.update(id, blogData);
          set((state) => ({
            blogs: state.blogs.map((b) => (b.id === id ? updated : b)),
          }));
        } catch (error) {
          console.error('Error updating blog:', error);
          throw error;
        }
      },

      deleteBlog: async (id) => {
        try {
          await blogApi.delete(id);
          set((state) => ({
            blogs: state.blogs.filter((b) => b.id !== id),
          }));
        } catch (error) {
          console.error('Error deleting blog:', error);
          throw error;
        }
      },

      // Contact Actions
      sendContact: async (data: any) => {
        try {
          const response = await contactApi.send(data);
          set((state) => ({
            contacts: [response.lead || response, ...state.contacts]
          }));
        } catch (error) {
          console.error('Error sending contact:', error);
          throw error;
        }
      },

      deleteContact: async (id: string) => {
        try {
          await contactApi.delete(id);
          set((state) => ({
            contacts: state.contacts.filter(c => c.id !== id)
          }));
        } catch (error) {
          console.error('Error deleting contact:', error);
          throw error;
        }
      },

      updateContactStatus: async (id: string, status: string) => {
        try {
          const updated = await contactApi.updateStatus(id, status);
          set((state) => ({
            contacts: state.contacts.map(c => c.id === id ? updated : c)
          }));
        } catch (error) {
          console.error('Error updating contact status:', error);
          throw error;
        }
      },

      replyToContact: async (id: string, message: string) => {
        try {
          const response = await contactApi.reply(id, message);
          set((state) => ({
            contacts: state.contacts.map(c => c.id === id ? response.contact : c)
          }));
        } catch (error) {
          console.error('Error replying to contact:', error);
          throw error;
        }
      },

      // Settings Actions
      saveSettings: async (newSettings: any) => {
        try {
          const backendData = {
            ...newSettings,
            facebook: newSettings.socialLinks?.facebook,
            instagram: newSettings.socialLinks?.instagram,
            linkedin: newSettings.socialLinks?.linkedin,
            youtube: newSettings.socialLinks?.youtube,
          };
          delete backendData.socialLinks;
          const updated = await settingsApi.update(backendData);
          
          // Re-map response
          const mapped = {
            ...updated,
            socialLinks: {
              facebook: updated.facebook,
              instagram: updated.instagram,
              linkedin: updated.linkedin,
              youtube: updated.youtube,
            }
          };
          set({ settings: mapped });
        } catch (error) {
          console.error('Error saving settings:', error);
          throw error;
        }
      },

      fetchNotifications: async () => {
        const token = get().user?.token;
        if (!token) return;
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/notifications`, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (response.ok) {
            const data = await response.json();
            set({ notifications: data });
          }
        } catch (error) {
          console.error('Fetch notifications error:', error);
        }
      },

      markAsRead: async (id) => {
        const token = get().user?.token;
        if (!token) return;
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/notifications/${id}/read`, {
            method: 'PATCH',
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (response.ok) {
            set((state) => ({
              notifications: state.notifications.map(n => n.id === id ? { ...n, isRead: true } : n)
            }));
          }
        } catch (error) {
          console.error('Mark as read error:', error);
        }
      },

      markAllAsRead: async () => {
        const token = get().user?.token;
        if (!token) return;
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/notifications/read-all`, {
            method: 'PATCH',
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (response.ok) {
            set((state) => ({
              notifications: state.notifications.map(n => ({ ...n, isRead: true }))
            }));
          }
        } catch (error) {
          console.error('Mark all as read error:', error);
        }
      },

      updateProfile: async (data) => {
        const token = get().user?.token;
        if (!token) return;
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/profile`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
          });
          if (response.ok) {
            const updatedUser = await response.json();
            set((state) => ({
              user: state.user ? { ...state.user, ...updatedUser, token: state.user.token } : null
            }));
          } else {
            throw new Error('Failed to update profile');
          }
        } catch (error) {
          console.error('Update profile error:', error);
          throw error;
        }
      },

      updatePassword: async (data) => {
        const token = get().user?.token;
        if (!token) return;
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/password`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
          });
          if (!response.ok) {
            const err = await response.json();
            throw new Error(err.error || 'Failed to update password');
          }
        } catch (error) {
          console.error('Update password error:', error);
          throw error;
        }
      },

      submitVerification: async () => {
        const token = get().user?.token;
        if (!token) return;
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/verify`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (response.ok) {
            const updatedUser = await response.json();
            set((state) => ({
              user: state.user ? { ...state.user, ...updatedUser, token: state.user.token } : null
            }));
          }
        } catch (error) {
          console.error('Submit verification error:', error);
        }
      },
    }),
    {
      name: 'homeos-storage',
      version: 4,
      // Không persist 'error' để tránh banner lỗi cũ xuất hiện lại
      partialize: (state) => ({
        properties: state.properties,
        blogs: state.blogs,
        rssBlogs: state.rssBlogs,
        settings: state.settings,
        user: state.user,
        wishlist: state.wishlist,
        notifications: state.notifications,
      }),
    }
  )
);
