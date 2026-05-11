import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🚀 Seeding HomeOS database...');
  
  await prisma.propertyImage.deleteMany();
  await prisma.propertyFeature.deleteMany();
  await prisma.property.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.agent.deleteMany();
  await prisma.siteSettings.deleteMany();
  await prisma.user.deleteMany();

  // --- Admin User ---
  const hashedPassword = await bcrypt.hash('chien@2004', 10);
  await prisma.user.create({
    data: { email: 'vuducchien2004@gmail.com', password: hashedPassword, name: 'Vũ Đức Chiến', role: 'ADMIN' }
  });

  // --- Agent ---
  const agent = await prisma.agent.create({
    data: {
      name: 'Lê Hoàng Nam',
      email: 'nam.le@homeos.vn',
      phone: '+84 988 888 999',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  });

  // --- Site Settings ---
  await prisma.siteSettings.create({
    data: {
      siteName: 'HomeOS',
      slogan: 'Bộ sưu tập bất động sản phi thường cho giới thượng lưu',
      email: 'vuducchien2004@gmail.com',
      phone: '+84 24 3333 8888',
      address: '68 Liễu Giai, Ba Đình, Hà Nội',
      facebook: 'https://facebook.com/homeos.vn',
      instagram: 'https://instagram.com/homeos.vn',
    }
  });

  // --- Properties ---
  const propImages = [
    'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260',
    'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260',
    'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260',
    'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260',
    'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1260',
    'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1260',
    'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1260',
    'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1260',
    'https://images.pexels.com/photos/53610/pexels-photo-53610.jpeg?auto=compress&cs=tinysrgb&w=1260',
    'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=1260',
  ];

  const properties = [
    { title: 'The Venia Luxury Villa', price: 4500000, city: 'Hà Nội', bedrooms: 5, bathrooms: 4, area: 520, isFeatured: true, img: propImages[0] },
    { title: 'Sky Garden Penthouse', price: 3200000, city: 'TP. Hồ Chí Minh', bedrooms: 4, bathrooms: 3, area: 380, isFeatured: true, img: propImages[1] },
    { title: 'Azure Bay Residence', price: 2800000, city: 'Đà Nẵng', bedrooms: 3, bathrooms: 2, area: 280, isFeatured: true, img: propImages[2] },
    { title: 'Pearl Island Villa', price: 6200000, city: 'Phú Quốc', bedrooms: 6, bathrooms: 5, area: 750, isFeatured: true, img: propImages[3] },
    { title: 'The Ocean Crown', price: 2100000, city: 'Nha Trang', bedrooms: 3, bathrooms: 3, area: 220, isFeatured: true, img: propImages[4] },
    { title: 'Dalat Highland Retreat', price: 1500000, city: 'Đà Lạt', bedrooms: 4, bathrooms: 2, area: 310, isFeatured: true, img: propImages[5] },
    { title: 'Saigon Tower Suite', price: 1800000, city: 'TP. Hồ Chí Minh', bedrooms: 2, bathrooms: 2, area: 180, isFeatured: true, img: propImages[6] },
    { title: 'West Lake Mansion', price: 5500000, city: 'Hà Nội', bedrooms: 5, bathrooms: 4, area: 620, isFeatured: true, img: propImages[7] },
    { title: 'Riverside Grand', price: 2400000, city: 'Đà Nẵng', bedrooms: 4, bathrooms: 3, area: 350, isFeatured: true, img: propImages[8] },
    { title: 'Royal Heritage Estate', price: 8900000, city: 'Huế', bedrooms: 7, bathrooms: 6, area: 1200, isFeatured: true, img: propImages[9] },
  ];

  for (const prop of properties) {
    await prisma.property.create({
      data: {
        title: prop.title,
        price: prop.price,
        currency: 'USD',
        description: `Một kiệt tác kiến trúc cao cấp tại ${prop.city}, mang đến trải nghiệm sống đẳng cấp với không gian rộng lớn và thiết kế tinh tế.`,
        bedrooms: prop.bedrooms,
        bathrooms: prop.bathrooms,
        area: prop.area,
        address: `Khu đô thị hạng sang, ${prop.city}`,
        city: prop.city,
        country: 'Vietnam',
        isFeatured: prop.isFeatured,
        status: 'Available',
        agentId: agent.id,
        images: { create: [{ url: prop.img }] },
        features: {
          create: [
            { icon: 'Shield', label: 'An ninh', value: '24/7' },
            { icon: 'Wifi', label: 'Internet', value: 'Tốc độ cao' },
            { icon: 'Car', label: 'Gara xe', value: '2 xe' },
          ]
        }
      }
    });
  }

  // --- Blog Posts (Internal, high quality) ---
  const blogImages = [
    'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800',
  ];

  const blogs = [
    {
      title: 'Thị trường bất động sản hạng sang Hà Nội 2025: Cơ hội và thách thức',
      excerpt: 'Phân tích chuyên sâu về diễn biến thị trường BĐS cao cấp Hà Nội, từ những dự án nổi bật đến các xu hướng đầu tư đang định hình tương lai.',
      content: 'Thị trường bất động sản hạng sang tại Hà Nội đang trải qua một giai đoạn chuyển mình mạnh mẽ...',
      category: 'Thị Trường',
      author: 'HomeOS Research',
      image: blogImages[0],
      readTime: '8 phút',
    },
    {
      title: 'Kiến trúc Indochine: Vẻ đẹp trường tồn trong biệt thự hiện đại',
      excerpt: 'Những ngôi biệt thự kết hợp tinh tế giữa phong cách Đông Dương cổ điển và tiện nghi đương đại đang được giới sưu tầm nhà xa xỉ cực kỳ ưa chuộng.',
      content: 'Phong cách kiến trúc Indochine đang trở lại mạnh mẽ trong phân khúc biệt thự cao cấp...',
      category: 'Kiến Trúc',
      author: 'Kiến trúc sư Minh Tuấn',
      image: blogImages[1],
      readTime: '6 phút',
    },
    {
      title: 'Đầu tư BĐS nghỉ dưỡng Phú Quốc: Lợi nhuận kép từ cho thuê và tăng giá',
      excerpt: 'Phú Quốc tiếp tục là điểm đến hàng đầu cho nhà đầu tư BĐS nghỉ dưỡng nhờ hạ tầng đồng bộ và lượng khách du lịch quốc tế tăng vọt.',
      content: 'Bất động sản nghỉ dưỡng tại Phú Quốc đang mang lại tỷ suất lợi nhuận hấp dẫn...',
      category: 'Đầu Tư',
      author: 'Chuyên gia HomeOS',
      image: blogImages[2],
      readTime: '10 phút',
    },
    {
      title: 'Smart Home 2025: Công nghệ nào đang thay đổi trải nghiệm sống cao cấp?',
      excerpt: 'Từ hệ thống điều khiển giọng nói AI đến quản lý năng lượng thông minh — công nghệ Smart Home đang trở thành tiêu chuẩn tất yếu trong nhà hạng sang.',
      content: 'Công nghệ Smart Home đang cách mạng hóa trải nghiệm sống trong các căn nhà hạng sang...',
      category: 'Phong Cách Sống',
      author: 'HomeOS Technology',
      image: blogImages[3],
      readTime: '7 phút',
    },
    {
      title: 'Nội thất xa xỉ 2025: Xu hướng thiết kế định nghĩa đẳng cấp mới',
      excerpt: 'Màu trung tính sang trọng, vật liệu tự nhiên cao cấp và nghệ thuật đương đại đang dẫn đầu các xu hướng trang trí nội thất cho căn nhà hạng sang năm 2025.',
      content: 'Xu hướng nội thất xa xỉ năm 2025 đề cao sự kết hợp giữa thiên nhiên và hiện đại...',
      category: 'Phong Cách Sống',
      author: 'HomeOS Design',
      image: blogImages[4],
      readTime: '5 phút',
    },
    {
      title: 'Hành lang pháp lý mới cho BĐS cao cấp: Cơ hội cho nhà đầu tư nước ngoài',
      excerpt: 'Chính sách mới của Chính phủ mở rộng quyền sở hữu nhà cho người nước ngoài tại Việt Nam, mở ra cơ hội đầu tư chưa từng có trong phân khúc hạng sang.',
      content: 'Những thay đổi trong hành lang pháp lý đang tạo ra cơ hội vàng cho nhà đầu tư nước ngoài...',
      category: 'Pháp Lý',
      author: 'Luật sư BĐS HomeOS',
      image: blogImages[5],
      readTime: '9 phút',
    },
  ];

  for (const blog of blogs) {
    await prisma.blogPost.create({ data: blog });
  }

  console.log('✅ Database seeded successfully!');
  console.log(`   - ${properties.length} properties`);
  console.log(`   - ${blogs.length} blog posts`);
  console.log('   - 1 admin user (vuducchien2004@gmail.com / chien@2004)');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
