import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, BedDouble, Bath, Square, Heart, CheckCircle } from 'lucide-react';
import type { Property } from '../../types';
import { useStore } from '../../store/useStore';
import { useToastStore } from '../common/Toast';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export const PropertyCard = ({ property, index = 0 }: PropertyCardProps) => {
  const { wishlist, toggleWishlist, user } = useStore();
  const { addToast } = useToastStore();
  const isWishlisted = wishlist.includes(property.id);

  const formatPrice = (price: number) => {
    return `$${price.toLocaleString()}`;
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      addToast('Vui lòng đăng nhập để lưu tin yêu thích', 'info');
      return;
    }
    toggleWishlist(property.id);
    if (!isWishlisted) {
      addToast('Đã thêm vào danh sách yêu thích', 'success');
    }
  };

  const statusMap: Record<string, string> = {
    'Available': 'Đã Duyệt',
    'Sold': 'Đã Bán',
    'Pending': 'Chờ Duyệt',
    'Rejected': 'Bị Từ Chối'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group block bg-luxury-gray border border-white/5 overflow-hidden hover:border-luxury-gold/30 transition-colors duration-500"
    >
      <div className="block relative overflow-hidden aspect-[4/3]">
        <Link to={`/properties/${property.id}`} className="absolute inset-0 z-10 group-hover:bg-black/10 transition-colors duration-500" />
        
        {/* Wishlist Heart */}
        <button 
          onClick={handleWishlist}
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-luxury-black/40 backdrop-blur-md flex items-center justify-center border border-white/10 hover:bg-luxury-gold/20 hover:border-luxury-gold/50 transition-all group/heart"
        >
          <Heart 
            size={18} 
            className={`transition-all duration-300 ${isWishlisted ? 'fill-luxury-gold text-luxury-gold' : 'text-white group-hover/heart:text-luxury-gold'}`} 
          />
        </button>

        {/* Status Badge */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
          {user && property.userId === user.id && (
            <span className="bg-luxury-gold text-luxury-black text-[10px] font-bold tracking-widest px-3 py-1 uppercase flex items-center gap-1 shadow-lg">
              <CheckCircle size={12} /> Tin của bạn
            </span>
          )}
          {((user && property.userId === user.id) || property.status === 'Sold') && (
            <span className="bg-luxury-black/70 backdrop-blur-md text-white text-xs tracking-wider px-3 py-1 uppercase border border-white/10 w-fit">
              {statusMap[property.status] || property.status}
            </span>
          )}
        </div>

        {/* Price Tag Overlay */}
        <div className="absolute bottom-4 left-4 z-20">
          <span className="text-white font-serif text-2xl drop-shadow-md">
            {formatPrice(property.price)}
          </span>
        </div>

        <motion.img
          src={property.images[0] || '/assets/images/luxury-villa-1.jpg'}
          alt={property.title}
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            if (target.src !== '/assets/images/luxury-villa-1.jpg') {
              target.src = '/assets/images/luxury-villa-1.jpg';
            }
          }}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="p-6">
        <Link to={`/properties/${property.id}`}>
          <h3 className="text-xl font-serif text-white mb-2 group-hover:text-luxury-gold transition-colors duration-300">
            {property.title}
          </h3>
        </Link>
        
        <div className="flex items-start gap-2 text-white/60 text-sm mb-6">
          <MapPin size={16} className="text-luxury-gold shrink-0 mt-0.5" />
          <p className="line-clamp-1">{property.location.address}, {property.location.city}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5">
          <div className="flex flex-col items-center justify-center gap-1">
            <BedDouble size={18} className="text-luxury-gold" />
            <span className="text-white text-xs tracking-wider">{property.specs.bedrooms} NGỦ</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 border-l border-r border-white/5">
            <Bath size={18} className="text-luxury-gold" />
            <span className="text-white text-xs tracking-wider">{property.specs.bathrooms} TẮM</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1">
            <Square size={18} className="text-luxury-gold" />
            <span className="text-white text-xs tracking-wider">{property.specs.area} M²</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
