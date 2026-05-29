export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: string;
  readTime: string;
  isExternal?: boolean;
  link?: string;
}

export const mockBlogs: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Xu hướng Bất động sản Hàng hiệu (Branded Residences) tại Việt Nam 2026',
    excerpt: 'Tìm hiểu tại sao giới siêu giàu đang đổ xô đầu tư vào các dự án được vận hành bởi các tập đoàn khách sạn 5 sao.',
    content: 'Bất động sản hàng hiệu không chỉ là một nơi để ở, mà là một biểu tượng của đẳng cấp và phong cách sống...',
    category: 'Thị trường',
    author: 'Nguyễn Minh',
    date: '09 Tháng 5, 2026',
    image: 'https://images.unsplash.com/photo-1541123356219-284ebe98ae3b?auto=format&fit=crop&q=80&w=2000',
    readTime: '5 phút',
    isExternal: false,
  },
  {
    id: 'post-2',
    title: 'Nghệ thuật Sống "Quiet Luxury" trong các Dinh thự Biển',
    excerpt: 'Khám phá triết lý thiết kế tối giản nhưng cực kỳ xa hoa đang thống trị phân khúc bất động sản nghỉ dưỡng.',
    content: 'Sự sang trọng không nhất thiết phải ồn ào. Quiet Luxury tập trung vào chất liệu và sự tinh tế...',
    category: 'Kiến trúc',
    author: 'Lê Thảo',
    date: '07 Tháng 5, 2026',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000',
    readTime: '4 phút',
    isExternal: false,
  },
  {
    id: 'post-3',
    title: 'Phong thủy cho Penthouse: Những quy tắc vàng cần lưu ý',
    excerpt: 'Tầm nhìn từ trên cao mang lại năng lượng mạnh mẽ, nhưng làm sao để hài hòa với không gian sống?',
    content: 'Tầng áp mái là nơi tiếp nhận tinh hoa của trời đất. Việc bố trí hồ bơi và vườn treo cần tuân thủ...',
    category: 'Phong thủy',
    author: 'Trần Long',
    date: '05 Tháng 5, 2026',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=2000',
    readTime: '6 phút',
    isExternal: false,
  },
  {
    id: 'post-4',
    title: 'Lifestyle Thượng Lưu: Thiết kế Hồ bơi Vô cực trên Penthouse',
    excerpt: 'Những xu hướng thiết kế hồ bơi trên cao đang định hình lại tiêu chuẩn sống đẳng cấp tại Việt Nam.',
    content: 'Hồ bơi vô cực trên penthouse không chỉ là tiện nghi mà còn là nghệ thuật kiến trúc...',
    category: 'Lifestyle',
    author: 'Hoàng Anh',
    date: '03 Tháng 5, 2026',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=2000',
    readTime: '3 phút',
    isExternal: false,
  },
];

// Mock RSS data — hiển thị khi backend chưa chạy
export const mockRssBlogs: BlogPost[] = [
  {
    id: 'rss-1',
    title: 'Thị trường bất động sản Hà Nội quý II/2026: Phân khúc cao cấp tăng mạnh',
    excerpt: 'Giá căn hộ hạng sang tại Hà Nội ghi nhận mức tăng 12-15% so với cùng kỳ năm ngoái, theo báo cáo mới nhất từ CBRE.',
    content: '',
    category: 'Thị trường',
    author: 'VnExpress',
    date: '28 Tháng 5, 2026',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&q=80&w=2000',
    readTime: '4 phút',
    isExternal: true,
    link: 'https://vnexpress.net/bat-dong-san',
  },
  {
    id: 'rss-2',
    title: 'Sóng đầu tư đổ vào bất động sản nghỉ dưỡng Phú Quốc',
    excerpt: 'Sau giai đoạn trầm lắng, Phú Quốc đang trở lại mạnh mẽ với hàng loạt dự án resort cao cấp được cấp phép trong năm 2026.',
    content: '',
    category: 'Đầu tư',
    author: 'CafeF',
    date: '27 Tháng 5, 2026',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=2000',
    readTime: '5 phút',
    isExternal: true,
    link: 'https://cafef.vn/bat-dong-san',
  },
  {
    id: 'rss-3',
    title: 'TP.HCM điều chỉnh hệ số giá đất: Tác động ra sao với thị trường nhà ở?',
    excerpt: 'Bảng giá đất mới TP.HCM áp dụng từ tháng 6/2026 có thể tác động đáng kể đến giá nhà đất khu vực trung tâm.',
    content: '',
    category: 'Pháp lý',
    author: 'CafeLand',
    date: '26 Tháng 5, 2026',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=2000',
    readTime: '6 phút',
    isExternal: true,
    link: 'https://cafeland.vn',
  },
  {
    id: 'rss-4',
    title: 'Biệt thự ven sông Sài Gòn: Phân khúc khan hiếm, thanh khoản cao',
    excerpt: 'Chỉ còn chưa đến 50 căn biệt thự mặt tiền sông Sài Gòn trên toàn thị trường, giá dao động từ 5-20 triệu USD.',
    content: '',
    category: 'Phân tích',
    author: 'Reatimes',
    date: '25 Tháng 5, 2026',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=2000',
    readTime: '4 phút',
    isExternal: true,
    link: 'https://reatimes.vn',
  },
  {
    id: 'rss-5',
    title: 'Xu hướng "co-living" cao cấp đang thay đổi thị trường cho thuê Hà Nội',
    excerpt: 'Mô hình căn hộ dịch vụ tích hợp tiện ích cộng đồng đẳng cấp đang thu hút mạnh giới chuyên gia nước ngoài.',
    content: '',
    category: 'Xu hướng',
    author: 'VnExpress',
    date: '24 Tháng 5, 2026',
    image: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&q=80&w=2000',
    readTime: '3 phút',
    isExternal: true,
    link: 'https://vnexpress.net/bat-dong-san',
  },
];
