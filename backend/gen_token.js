import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
const token = jwt.sign(
  { id: 'cmozppagz0000njdy9nkgr1z8', email: 'vuducchien2004@gmail.com', role: 'ADMIN' },
  JWT_SECRET,
  { expiresIn: '24h' }
);
console.log(token);
