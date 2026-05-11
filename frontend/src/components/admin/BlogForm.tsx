import React, { useState } from 'react';
import {
  X,
  Upload,
  Save,
  Info,
  Loader2,
  FileText,
  Tag,
  User
} from 'lucide-react';
import { uploadApi } from '../../services/api';

interface BlogFormProps {
  initialData?: any;
  onSubmit: (data: any) => void;
  onClose: () => void;
}

export const BlogForm: React.FC<BlogFormProps> = ({ initialData, onSubmit, onClose }) => {
  const [formData, setFormData] = useState<any>(initialData || {
    title: '',
    excerpt: '',
    content: '',
    category: 'Thị trường',
    author: 'Admin',
    image: '',
    readTime: '5 phút'
  });

  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const { url } = await uploadApi.uploadImage(file);
      setFormData({ ...formData, image: url });
    } catch (error) {
      alert('Lỗi khi tải ảnh lên server');
    } finally {
      setIsUploading(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-end bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-4xl h-full bg-luxury-black border-l border-white/10 overflow-y-auto animate-in slide-in-from-right duration-500">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-luxury-black/80 backdrop-blur-md border-b border-white/10 p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-serif text-white">{initialData ? 'Chỉnh sửa bài viết' : 'Viết bài mới'}</h2>
            <p className="text-white/40 text-sm">Chia sẻ những thông tin mới nhất về thị trường và kiến trúc.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/40 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-12">
          {/* Content Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-luxury-gold border-b border-luxury-gold/20 pb-2 mb-6">
              <FileText size={18} />
              <h3 className="text-sm font-bold uppercase tracking-widest">Nội dung bài viết</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Tiêu đề bài viết</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 focus:border-luxury-gold/50 outline-none transition-colors text-white"
                  placeholder="Ví dụ: Xu hướng thiết kế nội thất 2026"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Tóm tắt ngắn (Excerpt)</label>
                <textarea
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-luxury-gold/50 outline-none transition-colors resize-none text-white text-sm"
                  placeholder="Mô tả ngắn gọn nội dung bài viết..."
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Nội dung chi tiết</label>
                <textarea
                  rows={10}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:border-luxury-gold/50 outline-none transition-colors resize-none text-white text-sm"
                  placeholder="Viết nội dung bài viết tại đây..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                />
              </div>
            </div>
          </section>

          {/* Meta & Media Section */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-luxury-gold border-b border-luxury-gold/20 pb-2">
                <Tag size={18} />
                <h3 className="text-sm font-bold uppercase tracking-widest">Thông tin bổ sung</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Danh mục</label>
                  <select
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-luxury-gold/50 outline-none transition-colors text-white"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="Thị trường">Thị trường</option>
                    <option value="Kiến trúc">Kiến trúc</option>
                    <option value="Phong thủy">Phong thủy</option>
                    <option value="Tin tức">Tin tức</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Tác giả</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:border-luxury-gold/50 outline-none transition-colors text-white"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-2 text-luxury-gold border-b border-luxury-gold/20 pb-2">
                <Upload size={18} />
                <h3 className="text-sm font-bold uppercase tracking-widest">Ảnh bìa bài viết</h3>
              </div>

              <div className="space-y-4">
                <div className="aspect-video w-full rounded-2xl border-2 border-dashed border-white/10 overflow-hidden relative group">
                  {formData.image ? (
                    <>
                      <img src={formData.image} alt="Cover" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <label className="cursor-pointer bg-white/10 hover:bg-white/20 p-4 rounded-full backdrop-blur-md transition-all">
                          <Upload className="text-white" size={24} />
                          <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                        </label>
                      </div>
                    </>
                  ) : (
                    <label className="w-full h-full flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-white/5 transition-colors">
                      {isUploading ? (
                        <Loader2 className="animate-spin text-luxury-gold" size={32} />
                      ) : (
                        <>
                          <Upload className="text-white/20" size={32} />
                          <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Click để tải ảnh lên</span>
                        </>
                      )}
                      <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
                    </label>
                  )}
                </div>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-[10px] text-white/30 focus:border-luxury-gold/50 outline-none transition-colors"
                  placeholder="Hoặc dán URL ảnh tại đây..."
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
              </div>
            </div>
          </section>

          {/* Form Actions */}
          <div className="pt-10 border-t border-white/10 flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-4 bg-white/5 text-white/60 rounded-xl font-bold tracking-widest hover:bg-white/10 transition-all uppercase text-xs"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="flex-[2] py-4 bg-luxury-gold text-luxury-black rounded-xl font-bold tracking-widest shadow-[0_10px_30px_rgba(212,175,55,0.3)] hover:scale-[1.02] active:scale-95 transition-all uppercase text-xs flex items-center justify-center gap-2"
            >
              <Save size={18} />
              Lưu bài viết
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
