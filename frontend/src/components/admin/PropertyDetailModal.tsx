import { X, MapPin, BedDouble, Bath, Square, Calendar, Tag, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Property } from '../../types';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
}

export const PropertyDetailModal = ({ property, onClose }: PropertyDetailModalProps) => {
  if (!property) return null;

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
          className="relative w-full max-w-4xl bg-luxury-charcoal rounded-3xl border border-white/10 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/[0.02]">
            <div>
              <h2 className="text-xl font-serif text-white mb-1">Chi tiết Bất động sản</h2>
              <p className="text-xs text-white/40 uppercase tracking-widest">ID: {property.id}</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto p-8 custom-scrollbar">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Left Column: Images & Basic Info */}
              <div className="space-y-8">
                {/* Image Gallery */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="aspect-video rounded-2xl overflow-hidden border border-white/10">
                    <img 
                      src={property.images[0] || 'https://via.placeholder.com/800x450'} 
                      alt="" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {property.images.slice(1, 4).map((img, i) => (
                      <div key={i} className="aspect-square rounded-xl overflow-hidden border border-white/5">
                        <img src={img} alt="" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status & Price */}
                <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5">
                  <div className="space-y-1">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest">Giá niêm yết</span>
                    <div className="text-3xl font-serif text-luxury-gold">${property.price.toLocaleString()}</div>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest">Trạng thái</span>
                    <div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        property.status === 'Available' ? 'bg-green-500/10 text-green-500' : 'bg-luxury-gold/10 text-luxury-gold'
                      }`}>
                        {property.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Detailed Specs */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-medium text-white mb-4 leading-tight">{property.title}</h3>
                  <div className="flex items-start gap-2 text-white/60 mb-6">
                    <MapPin size={18} className="text-luxury-gold shrink-0 mt-1" />
                    <p>{property.location.address}, {property.location.city}, {property.location.country}</p>
                  </div>
                </div>

                {/* Main Specs */}
                <div className="grid grid-cols-3 gap-4 p-6 bg-luxury-black/40 rounded-2xl border border-white/5">
                  <div className="text-center space-y-2">
                    <BedDouble size={20} className="mx-auto text-luxury-gold" />
                    <div className="text-white font-bold">{property.specs.bedrooms}</div>
                    <div className="text-[10px] text-white/40 uppercase">Phòng ngủ</div>
                  </div>
                  <div className="text-center space-y-2 border-l border-r border-white/10">
                    <Bath size={20} className="mx-auto text-luxury-gold" />
                    <div className="text-white font-bold">{property.specs.bathrooms}</div>
                    <div className="text-[10px] text-white/40 uppercase">Phòng tắm</div>
                  </div>
                  <div className="text-center space-y-2">
                    <Square size={20} className="mx-auto text-luxury-gold" />
                    <div className="text-white font-bold">{property.specs.area}</div>
                    <div className="text-[10px] text-white/40 uppercase">Diện tích (m²)</div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Tag size={14} className="text-luxury-gold" /> Mô tả dự án
                  </h4>
                  <p className="text-white/60 text-sm leading-relaxed font-light">
                    {property.description || 'Chưa có mô tả chi tiết cho dự án này.'}
                  </p>
                </div>

                {/* Agent/Owner Info */}
                <div className="pt-6 border-t border-white/10">
                  <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                    <User size={14} className="text-luxury-gold" /> Thông tin liên hệ
                  </h4>
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-luxury-black border border-white/10">
                      <img src={property.agent?.avatar || 'https://via.placeholder.com/100'} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="text-white font-medium">{property.agent?.name || 'Chưa cập nhật'}</div>
                      <div className="text-xs text-white/40">{property.agent?.phone || 'Liên hệ qua hệ thống'}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-white/5 bg-white/[0.02] flex justify-end gap-3">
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
