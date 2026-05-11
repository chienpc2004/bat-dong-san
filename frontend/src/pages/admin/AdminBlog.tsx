import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Eye,
  FileText,
  User as UserIcon,
  Calendar
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { BlogForm } from '../../components/admin/BlogForm';
import { BlogDetailModal } from '../../components/admin/BlogDetailModal';

export const AdminBlog = () => {
  const navigate = useNavigate();
  const { blogs, deleteBlog, addBlog, updateBlog } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<any>(undefined);
  const [viewingBlog, setViewingBlog] = useState<any>(null);

  const handleAdd = () => {
    setEditingBlog(undefined);
    setIsFormOpen(true);
  };

  const handleEdit = (blog: any) => {
    setEditingBlog(blog);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
      try {
        await deleteBlog(id);
        alert('Đã xóa bài viết thành công.');
      } catch (error) {
        alert('Lỗi khi xóa bài viết.');
      }
    }
  };

  const handleSubmit = async (data: any) => {
    try {
      if (editingBlog) {
        await updateBlog(editingBlog.id, data);
      } else {
        await addBlog(data);
      }
      setIsFormOpen(false);
    } catch (error) {
      alert('Có lỗi xảy ra khi lưu bài viết.');
    }
  };

  const filteredBlogs = (blogs || []).filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif text-white mb-2">Quản lý Tin tức & Blog</h1>
          <p className="text-white/40 font-light">Quản trị các nội dung bài viết trên tạp chí HomeOS.</p>
        </div>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 px-6 py-3 bg-luxury-gold text-luxury-black rounded-xl text-sm font-bold shadow-[0_10px_20px_rgba(212,175,55,0.2)] hover:scale-105 transition-transform"
        >
          <Plus size={18} />
          VIẾT BÀI MỚI
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-luxury-charcoal p-4 rounded-2xl border border-white/5 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text" 
            placeholder="Tìm kiếm bài viết..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-luxury-gold/50 transition-colors text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs tracking-wider uppercase focus:outline-none flex-1 md:flex-none text-white">
            <option value="all">Tất cả danh mục</option>
            <option value="market">Thị trường</option>
            <option value="arch">Kiến trúc</option>
          </select>
        </div>
      </div>

      {/* Grid of Articles */}
      <div className="grid grid-cols-1 gap-4">
        {filteredBlogs.map((post) => (
          <div key={post.id} className="bg-luxury-charcoal p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all group">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="w-full lg:w-48 aspect-video lg:aspect-square rounded-xl overflow-hidden border border-white/10">
                <img src={post.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-luxury-gold/10 text-luxury-gold text-[10px] font-bold uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="text-white/20 text-xs">•</span>
                  <span className="text-white/40 text-[10px] uppercase tracking-widest flex items-center gap-1">
                    <Calendar size={10} /> {new Date(post.date).toLocaleDateString('vi-VN')}
                  </span>
                </div>

                <h3 className="text-xl font-medium text-white group-hover:text-luxury-gold transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-sm text-white/30 font-light line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-6 text-xs text-white/40 pt-2">
                  <span className="flex items-center gap-1.5"><UserIcon size={14} className="text-luxury-gold" /> {post.author}</span>
                  <span className="flex items-center gap-1.5"><FileText size={14} className="text-luxury-gold" /> {post.readTime}</span>
                </div>
              </div>

              <div className="flex lg:flex-col justify-end gap-2 border-t lg:border-t-0 pt-4 lg:pt-0 lg:border-l border-white/10 lg:pl-6 min-w-[120px]">
                <button 
                  onClick={() => {
                    setViewingBlog(post);
                    setIsDetailOpen(true);
                  }}
                  className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold transition-all text-white"
                >
                  <Eye size={14} /> XEM
                </button>
                <button 
                  onClick={() => handleEdit(post)}
                  className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold transition-all text-luxury-gold"
                >
                  <Edit2 size={14} /> SỬA
                </button>
                <button 
                  onClick={() => handleDelete(post.id)}
                  className="p-2 text-white/20 hover:text-red-500 transition-colors hidden lg:block mx-auto"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
        <AnimatePresence>
          {isDetailOpen && (
            <BlogDetailModal 
              blog={viewingBlog}
              onClose={() => setIsDetailOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>

      {isFormOpen && (
        <BlogForm 
          initialData={editingBlog}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};
