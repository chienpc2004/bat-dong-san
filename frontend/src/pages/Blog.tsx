import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, User, Clock, ArrowRight, ExternalLink, Newspaper, Bookmark } from 'lucide-react';
import { useStore } from '../store/useStore';

// Sử dụng ảnh nội bộ từ thư mục assets làm ảnh dự phòng
const FALLBACK_IMAGE = '/assets/images/luxury-villa-1.jpg';

export const Blog = () => {
  const blogs = useStore((state) => state.blogs);
  const rssBlogs = useStore((state) => state.rssBlogs);
  const isLoading = useStore((state) => state.isLoading);
  const error = useStore((state) => state.error);
  
  const [activeTab, setActiveTab] = useState<'internal' | 'rss'>('internal');

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src !== FALLBACK_IMAGE) {
      target.src = FALLBACK_IMAGE;
    }
  };

  const currentPosts = activeTab === 'internal' ? blogs : rssBlogs;

  if (isLoading && blogs.length === 0 && rssBlogs.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-luxury-black flex items-center justify-center text-white/40">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-luxury-gold border-t-transparent animate-spin rounded-full mx-auto mb-4" />
          Đang tải tin tức...
        </div>
      </div>
    );
  }

  const featuredPost = currentPosts[0];
  const otherPosts = currentPosts.slice(1);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-luxury-black">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-20 text-center">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-luxury-gold text-sm tracking-[0.4em] uppercase mb-4"
          >
            Tạp chí HomeOS
          </motion.h3>
          <h1 className="text-5xl md:text-6xl font-serif text-white mb-10">Tin Tức & Kiến Thức</h1>

          {/* Tab Switcher */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setActiveTab('internal')}
              className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'internal' 
                  ? 'bg-luxury-gold text-luxury-black' 
                  : 'bg-white/5 text-white/40 hover:bg-white/10'
              }`}
            >
              <Bookmark size={14} />
              Tin Độc Quyền
            </button>
            <button
              onClick={() => setActiveTab('rss')}
              className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'rss' 
                  ? 'bg-luxury-gold text-luxury-black' 
                  : 'bg-white/5 text-white/40 hover:bg-white/10'
              }`}
            >
              <Newspaper size={14} />
              Tin BĐS Việt Nam
            </button>
          </div>
        </div>

        {currentPosts.length > 0 ? (
          <>
            {/* Featured Post */}
            <motion.div 
              key={`${activeTab}-featured`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-[600px] rounded-3xl overflow-hidden mb-20 group border border-white/5 bg-luxury-charcoal"
            >
              <img 
                src={featuredPost.image} 
                onError={handleImageError}
                referrerPolicy="no-referrer"
                alt="" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-10 md:p-16 max-w-3xl">
                <span className="inline-block px-4 py-1 rounded-full bg-luxury-gold text-luxury-black text-[10px] font-bold uppercase tracking-widest mb-6">
                  {featuredPost.category}
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">{featuredPost.title}</h2>
                
                {featuredPost.isExternal ? (
                  <a 
                    href={featuredPost.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-luxury-gold font-bold tracking-widest text-[10px] uppercase group/btn"
                  >
                    XEM NGUỒN BÁO <ExternalLink size={16} className="group-hover:translate-x-2 transition-transform" />
                  </a>
                ) : (
                  <Link to={`/blog/${featuredPost.id}`} className="inline-flex items-center gap-3 text-luxury-gold font-bold tracking-widest text-[10px] uppercase group/btn">
                    ĐỌC BÀI VIẾT <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </Link>
                )}
              </div>
            </motion.div>

            {/* Blog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              <AnimatePresence mode="wait">
                {otherPosts.map((post: any, i: number) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group"
                  >
                    {post.isExternal ? (
                      <a href={post.link} target="_blank" rel="noopener noreferrer">
                        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 border border-white/5 bg-luxury-charcoal">
                          <img 
                            src={post.image} 
                            onError={handleImageError}
                            referrerPolicy="no-referrer"
                            alt="" 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                          />
                          <div className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full text-white/70 group-hover:text-luxury-gold transition-colors">
                            <ExternalLink size={14} />
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-[10px] font-bold text-luxury-gold uppercase tracking-tighter">{post.author}</span>
                          <span className="w-1 h-1 rounded-full bg-white/20" />
                          <span className="text-[10px] text-white/40 uppercase tracking-tighter">{post.category}</span>
                        </div>
                        <h3 className="text-xl font-serif text-white group-hover:text-luxury-gold transition-colors leading-snug line-clamp-2">{post.title}</h3>
                      </a>
                    ) : (
                      <Link to={`/blog/${post.id}`}>
                        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 border border-white/5 bg-luxury-charcoal">
                          <img 
                            src={post.image} 
                            onError={handleImageError}
                            referrerPolicy="no-referrer"
                            alt="" 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                          />
                        </div>
                        <h3 className="text-xl font-serif text-white group-hover:text-luxury-gold transition-colors leading-snug">{post.title}</h3>
                      </Link>
                    )}
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <div className="text-center py-20 text-white/40">
            <div className="text-luxury-gold mb-4 text-4xl">!</div>
            <p className="text-lg font-serif italic">Hiện chưa có tin tức trong mục này.</p>
          </div>
        )}
      </div>
    </div>
  );
};
