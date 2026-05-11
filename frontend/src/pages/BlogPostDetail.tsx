import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Clock, ChevronLeft, Share2, MessageCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

export const BlogPostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const blogs = useStore((state) => state.blogs);
  const blog = blogs.find(b => b.id === id);

  // Fallback image logic
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80';
  };

  if (!blog) {
    return (
      <div className="min-h-screen pt-32 bg-luxury-black flex flex-col items-center justify-center text-white/40">
        <h2 className="text-2xl font-serif mb-4">Không tìm thấy bài viết</h2>
        <Link to="/blog" className="text-luxury-gold hover:underline">Quay lại tạp chí</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-black pb-24">
      {/* Hero Section */}
      <section className="relative h-[70vh] w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={blog.image} 
          onError={handleImageError}
          alt={blog.title} 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/20 to-transparent" />
        
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-6 md:px-12 pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Link to="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-luxury-gold transition-colors text-xs uppercase tracking-[0.2em] mb-8">
                <ChevronLeft size={16} /> Quay lại tạp chí
              </Link>
              <span className="inline-block px-4 py-1 rounded-full bg-luxury-gold text-luxury-black text-[10px] font-bold uppercase tracking-widest mb-6">
                {blog.category}
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-8 leading-tight max-w-5xl">
                {blog.title}
              </h1>
              <div className="flex flex-wrap items-center gap-8 text-white/60 text-xs uppercase tracking-widest">
                <span className="flex items-center gap-2"><User size={14} className="text-luxury-gold" /> {blog.author}</span>
                <span className="flex items-center gap-2">
                  <Calendar size={14} className="text-luxury-gold" /> {new Date(blog.createdAt).toLocaleDateString('vi-VN')}
                </span>
                <span className="flex items-center gap-2"><Clock size={14} className="text-luxury-gold" /> {blog.readTime} đọc</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="container mx-auto px-6 md:px-12 -mt-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-8 bg-luxury-charcoal p-8 md:p-16 rounded-3xl border border-white/5 shadow-2xl"
          >
            <p className="text-2xl font-serif text-white/90 leading-relaxed italic mb-12 border-l-4 border-luxury-gold pl-8">
              {blog.excerpt}
            </p>
            
            <div className="prose prose-invert max-w-none prose-p:text-white/60 prose-p:font-light prose-p:leading-loose prose-p:text-lg prose-headings:font-serif prose-headings:text-white prose-img:rounded-2xl">
              {/* Giả lập nội dung dài cho bài viết */}
              <div className="space-y-8">
                <p>{blog.content}</p>
                <p>
                  Trong bối cảnh thị trường bất động sản đang có những bước chuyển mình mạnh mẽ, việc sở hữu một không gian sống không chỉ dừng lại ở sự xa hoa về vật chất mà còn là sự tinh tế trong trải nghiệm tinh thần. Các dự án Branded Residences hay những căn Penthouse độc bản đang trở thành tâm điểm của giới thượng lưu.
                </p>
                <div className="aspect-video w-full rounded-2xl overflow-hidden my-12">
                  <img src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&q=80" alt="Architecture" className="w-full h-full object-cover" />
                </div>
                <p>
                  Sự kết hợp giữa kiến trúc bền vững và công nghệ thông minh đang định hình lại phong cách sống tương lai. Không chỉ là thiết kế bên ngoài, nội thất bên trong cũng được chăm chút tỉ mỉ với các vật liệu tự nhiên quý hiếm như đá Marble, gỗ Óc Chó nhập khẩu, mang lại vẻ đẹp vĩnh cửu theo thời gian.
                </p>
                <h3 className="text-2xl text-white mt-12 mb-6">Tầm nhìn chiến lược cho tương lai</h3>
                <p>
                  Chúng tôi tin rằng mỗi ngôi nhà là một tác phẩm nghệ thuật, một di sản truyền đời cho thế hệ mai sau. HomeOS cam kết mang đến những giá trị độc bản, nơi mỗi chi tiết nhỏ nhất cũng mang đậm dấu ấn cá nhân của chủ sở hữu.
                </p>
              </div>
            </div>

            {/* Tags & Share */}
            <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex gap-4">
                <span className="text-white/20 text-xs uppercase tracking-widest">Tags:</span>
                <span className="text-luxury-gold text-xs uppercase tracking-widest hover:underline cursor-pointer">Luxury</span>
                <span className="text-luxury-gold text-xs uppercase tracking-widest hover:underline cursor-pointer">Architecture</span>
                <span className="text-luxury-gold text-xs uppercase tracking-widest hover:underline cursor-pointer">Lifestyle</span>
              </div>
              <div className="flex gap-6">
                <button className="text-white/40 hover:text-white transition-colors flex items-center gap-2 text-xs uppercase tracking-widest">
                  <Share2 size={16} /> Chia sẻ
                </button>
                <button className="text-white/40 hover:text-white transition-colors flex items-center gap-2 text-xs uppercase tracking-widest">
                  <MessageCircle size={16} /> Phản hồi
                </button>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-10">
            <div className="bg-luxury-charcoal p-8 rounded-3xl border border-white/5 sticky top-32">
              <h4 className="text-white font-serif text-xl mb-8 border-b border-white/5 pb-4">Tác giả bài viết</h4>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-luxury-gold">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80" alt="Author" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h5 className="text-white font-medium">{blog.author}</h5>
                  <p className="text-white/40 text-xs uppercase tracking-widest">Chuyên gia BĐS</p>
                </div>
              </div>
              <p className="text-white/50 text-sm font-light leading-relaxed mb-6">
                Hơn 15 năm kinh nghiệm trong thị trường bất động sản cao cấp, chuyên tư vấn các giải pháp đầu tư cho giới siêu giàu tại Việt Nam.
              </p>
              <button className="w-full py-4 bg-white/5 hover:bg-luxury-gold hover:text-luxury-black text-white rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500">
                Theo dõi tác giả
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
