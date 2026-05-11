import { X, Calendar, User, Tag, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface BlogDetailModalProps {
  blog: any | null;
  onClose: () => void;
}

export const BlogDetailModal = ({ blog, onClose }: BlogDetailModalProps) => {
  if (!blog) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-luxury-black/90 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-luxury-charcoal rounded-3xl border border-white/10 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/[0.02]">
            <div>
              <h2 className="text-xl font-serif text-white mb-1">Xem Bài Viết</h2>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">{blog.category}</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto p-8 custom-scrollbar space-y-8">
            <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10">
              <img src={blog.image} alt="" className="w-full h-full object-cover" />
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-serif text-white leading-tight">{blog.title}</h3>
              
              <div className="flex flex-wrap gap-6 py-4 border-y border-white/5 text-xs text-white/40 uppercase tracking-widest">
                <span className="flex items-center gap-2">
                  <User size={14} className="text-luxury-gold" /> {blog.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar size={14} className="text-luxury-gold" /> {new Date(blog.date).toLocaleDateString('vi-VN')}
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={14} className="text-luxury-gold" /> {blog.readTime}
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-luxury-gold font-light italic leading-relaxed">
                {blog.excerpt}
              </p>
              
              <div 
                className="text-white/60 leading-relaxed space-y-4 font-light blog-content"
                dangerouslySetInnerHTML={{ __html: blog.content || 'Nội dung bài viết đang được cập nhật...' }}
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-white/5 bg-white/[0.02] flex justify-end">
            <button 
              onClick={onClose}
              className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-bold transition-all"
            >
              Đóng
            </button>
          </div>
        </motion.div>
      </div>
  );
};
