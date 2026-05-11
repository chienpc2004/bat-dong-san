import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square } from 'lucide-react';
import { useStore } from '../store/useStore';

const FALLBACK_IMAGE = 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1';

export const Properties = () => {
  const properties = useStore((state) => state.properties);
  const [filterCity, setFilterCity] = useState('Tất cả');

  const cities = ['Tất cả', ...new Set(properties.map((p) => p.location?.city).filter(Boolean))];

  const filteredProperties = filterCity === 'Tất cả' 
    ? properties 
    : properties.filter(p => p.location?.city === filterCity);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src !== FALLBACK_IMAGE) {
      target.src = FALLBACK_IMAGE;
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-luxury-black">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h1 className="text-5xl font-serif text-white mb-4">Bộ Sưu Tập</h1>
            <p className="text-white/40 font-light tracking-wide">Khám phá {properties.length} bất động sản độc bản trên khắp Việt Nam</p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => setFilterCity(city)}
                className={`px-6 py-2 rounded-full border text-[10px] uppercase tracking-widest transition-all duration-300 ${
                  filterCity === city 
                    ? 'bg-luxury-gold border-luxury-gold text-luxury-black' 
                    : 'border-white/10 text-white/60 hover:border-white/30'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProperties.map((property: any, i: number) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group"
              >
                <Link to={`/properties/${property.id}`}>
                  <div className="relative aspect-[16/11] overflow-hidden rounded-2xl mb-6 border border-white/5 bg-luxury-charcoal">
                    <img
                      src={property.images?.[0]}
                      onError={handleImageError}
                      referrerPolicy="no-referrer"
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-luxury-gold text-[10px] uppercase tracking-widest">
                      <MapPin size={12} /> {property.location?.city}
                    </div>
                    <h3 className="text-xl font-serif text-white group-hover:text-luxury-gold transition-colors">{property.title}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
