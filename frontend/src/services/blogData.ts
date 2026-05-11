export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Thị trường' | 'Kiến trúc' | 'Phong thủy' | 'Lifestyle';
  author: string;
  date: string;
  image: string;
  readTime: string;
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
    readTime: '5 phút'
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
    readTime: '4 phút'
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
    readTime: '6 phút'
  }
];
