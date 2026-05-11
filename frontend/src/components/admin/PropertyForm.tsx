import React, { useState, useRef } from 'react';
import {
  X,
  Upload,
  Plus,
  Trash2,
  Save,
  MapPin,
  Home,
  Info,
  Loader2
} from 'lucide-react';
import type { Property } from '../../types';
import { uploadApi } from '../../services/api';

interface PropertyFormProps {
  initialData?: Partial<Property>;
  onSubmit: (data: Partial<Property>) => void;
  onClose: () => void;
}

export const PropertyForm: React.FC<PropertyFormProps> = ({ initialData, onSubmit, onClose }) => {
  const [formData, setFormData] = useState<Partial<Property>>(initialData || {
    title: '',
    price: 0,
    currency: 'USD',
    location: { address: '', city: 'Hà Nội', country: 'Vietnam', lat: 21.0, lng: 105.0 },
    specs: { bedrooms: 0, bathrooms: 0, area: 0 },
    features: [],
    images: [''],
    description: '',
    agent: { name: 'Trần Long', phone: '', email: '', avatar: '' },
    isFeatured: false,
    status: 'Available'
  });

  const [isUploading, setIsUploading] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (index: number, value: string) => {
    const newImages = [...(formData.images || [])];
    newImages[index] = value;
    setFormData({ ...formData, images: newImages });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(index);
    try {
      const { url } = await uploadApi.uploadImage(file);
      handleImageChange(index, url);
    } catch (error) {
      alert('Lỗi khi tải ảnh lên server');
    } finally {
      setIsUploading(null);
      if (e.target) e.target.value = ''; // Reset input
    }
  };

  const addImageField = () => {
    setFormData({ ...formData, images: [...(formData.images || []), ''] });
  };

  const removeImageField = (index: number) => {
    const newImages = (formData.images || []).filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages });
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
            <h2 className="text-2xl font-serif text-white">{initialData ? 'Chỉnh sửa dự án' : 'Thêm dự án mới'}</h2>
            <p className="text-white/40 text-sm">Điền đầy đủ thông tin để đăng tải bất động sản.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/40 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-12">
          {/* Basic Info Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-luxury-gold border-b border-luxury-gold/20 pb-2 mb-6">
              <Info size={18} />
              <h3 className="text-sm font-bold uppercase tracking-widest">Thông tin cơ bản</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 col-span-2">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Tiêu đề dự án</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-luxury-gold/50 outline-none transition-colors text-white"
                  placeholder="Ví dụ: Penthouse Legacy West Lake"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Giá trị</label>
                <div className="relative">
                  <input
                    type="number"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-luxury-gold/50 outline-none transition-colors text-white"
                    placeholder="0"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 text-sm uppercase">USD</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Trạng thái</label>
                <select
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-luxury-gold/50 outline-none transition-colors text-white"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                >
                  <option value="Available">Đang mở bán</option>
                  <option value="Sold">Đã bán</option>
                  <option value="Rented">Đã cho thuê</option>
                </select>
              </div>
            </div>
          </section>

          {/* Location Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-luxury-gold border-b border-luxury-gold/20 pb-2 mb-6">
              <MapPin size={18} />
              <h3 className="text-sm font-bold uppercase tracking-widest">Vị trí địa lý</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Thành phố</label>
                <select
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-luxury-gold/50 outline-none transition-colors text-white"
                  value={formData.location?.city}
                  onChange={(e) => setFormData({
                    ...formData,
                    location: { ...formData.location!, city: e.target.value }
                  })}
                >
                  <option value="Hà Nội">Hà Nội</option>
                  <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                  <option value="Đà Nẵng">Đà Nẵng</option>
                  <option value="Nha Trang">Nha Trang</option>
                  <option value="Phú Quốc">Phú Quốc</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Địa chỉ chi tiết</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-luxury-gold/50 outline-none transition-colors text-white"
                  placeholder="Số nhà, tên đường..."
                  value={formData.location?.address}
                  onChange={(e) => setFormData({
                    ...formData,
                    location: { ...formData.location!, address: e.target.value }
                  })}
                />
              </div>
            </div>
          </section>

          {/* Specs Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-luxury-gold border-b border-luxury-gold/20 pb-2 mb-6">
              <Home size={18} />
              <h3 className="text-sm font-bold uppercase tracking-widest">Thông số kỹ thuật</h3>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Phòng ngủ</label>
                <input
                  type="number"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-luxury-gold/50 outline-none transition-colors text-center text-white"
                  value={formData.specs?.bedrooms}
                  onChange={(e) => setFormData({
                    ...formData,
                    specs: { ...formData.specs!, bedrooms: Number(e.target.value) }
                  })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Phòng tắm</label>
                <input
                  type="number"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-luxury-gold/50 outline-none transition-colors text-center text-white"
                  value={formData.specs?.bathrooms}
                  onChange={(e) => setFormData({
                    ...formData,
                    specs: { ...formData.specs!, bathrooms: Number(e.target.value) }
                  })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Diện tích (m²)</label>
                <input
                  type="number"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-luxury-gold/50 outline-none transition-colors text-center text-white"
                  value={formData.specs?.area}
                  onChange={(e) => setFormData({
                    ...formData,
                    specs: { ...formData.specs!, area: Number(e.target.value) }
                  })}
                />
              </div>
            </div>
          </section>

          {/* Images Section */}
          <section className="space-y-6">
            <div className="flex justify-between items-end border-b border-luxury-gold/20 pb-2 mb-6">
              <div className="flex items-center gap-2 text-luxury-gold">
                <Upload size={18} />
                <h3 className="text-sm font-bold uppercase tracking-widest">Hình ảnh dự án</h3>
              </div>
              <button
                type="button"
                onClick={addImageField}
                className="text-[10px] font-bold text-luxury-gold hover:text-white transition-colors flex items-center gap-1"
              >
                <Plus size={12} /> THÊM Ô NHẬP ẢNH
              </button>
            </div>

            <div className="space-y-6">
              {formData.images?.map((url, index) => (
                <div key={index} className="flex flex-col gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="flex gap-3">
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-luxury-gold/50 outline-none transition-colors text-white text-sm"
                        placeholder="Dán link ảnh hoặc tải ảnh lên bên dưới..."
                        value={url}
                        onChange={(e) => handleImageChange(index, e.target.value)}
                      />
                    </div>
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => removeImageField(index)}
                        className="p-3 text-red-500/40 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="flex-1 flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-white/10 rounded-xl hover:border-luxury-gold/30 hover:bg-white/5 transition-all cursor-pointer">
                      {isUploading === index ? (
                        <Loader2 className="animate-spin text-luxury-gold" size={18} />
                      ) : (
                        <Upload className="text-white/40" size={18} />
                      )}
                      <span className="text-[11px] font-bold text-white/40 uppercase tracking-widest">
                        {isUploading === index ? 'Đang tải lên...' : 'Tải ảnh từ máy tính'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, index)}
                        disabled={isUploading !== null}
                      />
                    </label>
                    {url && (
                      <div className="w-20 h-12 rounded-lg overflow-hidden border border-white/10">
                        <img src={url} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Description */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-luxury-gold border-b border-luxury-gold/20 pb-2 mb-6">
              <Info size={18} />
              <h3 className="text-sm font-bold uppercase tracking-widest">Mô tả dự án</h3>
            </div>
            <textarea
              rows={6}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:border-luxury-gold/50 outline-none transition-colors resize-none text-white"
              placeholder="Nhập mô tả chi tiết về dự án, phong cách thiết kế, tiện ích xung quanh..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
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
              Lưu & Đăng tải
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
