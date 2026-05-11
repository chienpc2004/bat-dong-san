import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function createAdmin(email: string, name: string, pass: string) {
  try {
    const hashedPassword = await bcrypt.hash(pass, 10);
    const user = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        role: 'ADMIN'
      }
    });
    console.log(`✅ Đã tạo tài khoản Admin thành công: ${user.email}`);
  } catch (error) {
    console.error('❌ Lỗi: Tài khoản email này đã tồn tại hoặc có lỗi xảy ra.');
  } finally {
    await prisma.$disconnect();
  }
}

// Lấy thông tin từ dòng lệnh: npm run create-admin <email> <tên> <mật khẩu>
const args = process.argv.slice(2);
if (args.length < 3) {
  console.log('Sử dụng: npx ts-node scripts/create-admin.ts <email> <tên> <mật khẩu>');
  process.exit(1);
}

createAdmin(args[0], args[1], args[2]);
