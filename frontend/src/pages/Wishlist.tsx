import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { PropertyCard } from '../components/property/PropertyCard';
import { Heart, Home, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Wishlist = () => {
  const { user, wishlist } = useStore();
  const allProperties = useStore((state) => state.properties);
  const [wishlistProperties, setWishlistProperties] = useState<any[]>([]);

  useEffect(() => {
    // Filter properties that are in the wishlist
    const filtered = allProperties.filter(p => wishlist.includes(p.id));
    setWishlistProperties(filtered);
  }, [wishlist, allProperties]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-luxury-black">
        <div className="text-center">
          <p className="text-white/60 mb-6">Vui lòng đăng nhập để xem danh sách yêu thích</p>
          <Link to="/login">
            <button className="px-8 py-3 bg-luxury-gold text-luxury-black font-bold uppercase tracking-widest text-xs">Đăng Nhập</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-black pt-32 pb-20 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Link to="/" className="flex items-center gap-2 text-luxury-gold text-xs uppercase tracking-[0.2em] mb-4 hover:opacity-80 transition-opacity">
              <ArrowLeft size={14} /> Quay lại trang chủ
            </Link>
            <h1 className="text-4xl font-brand font-bold text-white flex items-center gap-4">
              Danh sách Yêu thích<span className="text-luxury-gold">.</span>
              <Heart className="text-luxury-gold fill-luxury-gold" size={32} />
            </h1>
          </div>
          <p className="text-white/40 text-sm max-w-md">
            Nơi lưu giữ những căn biệt thự và căn hộ đẳng cấp mà bạn đang quan tâm.
          </p>
        </div>

        {wishlistProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlistProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-32 text-center glass-panel border-dashed"
          >
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="text-white/10" size={32} />
            </div>
            <h3 className="text-xl text-white mb-2">Chưa có dự án nào được lưu</h3>
            <p className="text-white/40 mb-8">Hãy khám phá các dự án tuyệt vời của chúng tôi và nhấn "Tim" để lưu lại.</p>
            <Link to="/properties">
              <button className="px-8 py-3 bg-white text-luxury-black font-bold uppercase tracking-widest text-xs hover:bg-luxury-gold transition-colors">Khám Phá Ngay</button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};
