import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { useToastStore } from '../../components/common/Toast';
import { Check, X, Clock, Eye, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PropertyDetailModal } from '../../components/admin/PropertyDetailModal';

export const Moderation = () => {
  const navigate = useNavigate();
  const [pendingProperties, setPendingProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useStore();
  const { addToast } = useToastStore();
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [viewingProperty, setViewingProperty] = useState<any>(null);

  // Get token from store or localStorage (Admin login saves to localStorage)
  // Use token from localStorage (Admin login saves to localStorage)
  const token = localStorage.getItem('auth_token');
  const userInfo = JSON.parse(localStorage.getItem('user_info') || '{}');

  const fetchPending = async () => {
    if (!token) {
      console.error('No admin token found');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/admin/properties/pending`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setPendingProperties(data);
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error('Fetch pending failed:', response.status, errorData);
        if (response.status === 403) {
          addToast('Bạn không có quyền truy cập trang này', 'error');
        } else {
          addToast('Không thể tải danh sách tin chờ duyệt', 'error');
        }
      }
    } catch (error) {
      console.error('Fetch pending error:', error);
      addToast('Lỗi kết nối đến máy chủ', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, [token]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/admin/properties/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        addToast(newStatus === 'Available' ? 'Đã duyệt tin thành công' : 'Đã từ chối tin', 'success');
        setPendingProperties(prev => prev.filter(p => p.id !== id));
      } else {
        addToast('Thao tác thất bại', 'error');
      }
    } catch (error) {
      addToast('Lỗi kết nối', 'error');
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-brand font-bold text-white mb-2">Duyệt Tin Bất Động Sản<span className="text-luxury-gold">.</span></h1>
          <p className="text-white/40">Quản lý và kiểm duyệt các tin đăng mới từ người dùng.</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full">
          <Clock size={16} className="text-orange-400" />
          <span className="text-orange-400 text-xs font-bold uppercase tracking-widest">{pendingProperties.length} Tin đang chờ</span>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-12 h-12 border-2 border-luxury-gold/20 border-t-luxury-gold rounded-full animate-spin mx-auto"></div>
        </div>
      ) : pendingProperties.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence>
            {pendingProperties.map((property) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-panel p-6 flex flex-col md:flex-row gap-8 items-start md:items-center hover:border-luxury-gold/20 transition-all"
              >
                <div className="w-full md:w-48 aspect-video rounded-xl overflow-hidden border border-white/5">
                  <img 
                    src={property.images?.[0]?.url || 'https://via.placeholder.com/300'} 
                    alt={property.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-white font-bold text-xl">{property.title}</h3>
                    <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-white/40 uppercase tracking-widest">ID: {property.id.slice(-6)}</span>
                  </div>
                  <p className="text-white/40 text-sm mb-4 line-clamp-1">{property.address}, {property.city}</p>
                  
                  <div className="flex flex-wrap gap-4 text-[10px] font-bold uppercase tracking-[0.15em]">
                    <div className="flex items-center gap-1.5 text-luxury-gold">
                      <span className="opacity-50">Giá:</span> ${property.price.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-1.5 text-white/60">
                      <span className="opacity-50">Người đăng:</span> {property.user?.name || 'Ẩn danh'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto border-t md:border-t-0 md:border-l border-white/5 pt-6 md:pt-0 md:pl-8">
                  <button 
                    onClick={() => {
                      setViewingProperty(property);
                      setIsDetailOpen(true);
                    }}
                    className="p-3 bg-white/5 text-white/40 hover:text-white rounded-lg transition-all"
                    title="Xem chi tiết"
                  >
                    <Eye size={20} />
                  </button>
                  <button 
                    onClick={() => handleStatusChange(property.id, 'Available')}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-luxury-gold text-luxury-black rounded-lg font-bold text-[10px] uppercase tracking-widest hover:bg-white transition-all"
                  >
                    <Check size={16} /> Duyệt Tin
                  </button>
                  <button 
                    onClick={() => handleStatusChange(property.id, 'Rejected')}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white/5 text-red-400 rounded-lg font-bold text-[10px] uppercase tracking-widest border border-red-400/20 hover:bg-red-400/10 transition-all"
                  >
                    <X size={16} /> Từ Chối
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <AnimatePresence>
            {isDetailOpen && (
              <PropertyDetailModal 
                property={viewingProperty}
                onClose={() => setIsDetailOpen(false)}
              />
            )}
          </AnimatePresence>
        </div>
      ) : (
        <div className="py-32 text-center glass-panel border-dashed">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="text-white/10" size={32} />
          </div>
          <h3 className="text-xl text-white mb-2">Hiện không có tin nào cần duyệt</h3>
          <p className="text-white/40">Tất cả các tin đăng đã được xử lý sạch sẽ.</p>
        </div>
      )}
    </div>
  );
};
