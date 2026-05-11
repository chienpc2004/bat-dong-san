import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { PropertyCard } from '../components/property/PropertyCard';
import { Building2, Plus, ArrowLeft, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export const MyProperties = () => {
  const { user } = useStore();
  const [myProperties, setMyProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchMyProperties = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/my-properties`, {
          headers: { 'Authorization': `Bearer ${user.token}` }
        });
        if (response.ok) {
          const data = await response.json();
          // Map to match frontend structure
          const mapped = data.map((p: any) => ({
            ...p,
            location: { 
              address: p.address || 'Địa chỉ đang cập nhật', 
              city: p.city || '', 
              country: p.country || 'Vietnam' 
            },
            specs: { 
              bedrooms: p.bedrooms || 0, 
              bathrooms: p.bathrooms || 0, 
              area: p.area || 0 
            },
            images: Array.isArray(p.images) 
              ? p.images.map((img: any) => typeof img === 'object' ? img.url : img)
              : []
          }));
          setMyProperties(mapped);
        }
      } catch (error) {
        console.error('Fetch my properties error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyProperties();
  }, [user, navigate]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending': return <Clock size={14} className="text-orange-400" />;
      case 'Available': return <CheckCircle size={14} className="text-green-400" />;
      default: return <AlertCircle size={14} className="text-white/40" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'Pending': return 'Chờ Duyệt';
      case 'Available': return 'Đã Duyệt';
      case 'Rejected': return 'Bị Từ Chối';
      case 'Sold': return 'Đã Bán';
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-luxury-black pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Link to="/dashboard" className="flex items-center gap-2 text-luxury-gold text-xs uppercase tracking-[0.2em] mb-4 hover:opacity-80 transition-opacity">
              <ArrowLeft size={14} /> Quay lại Dashboard
            </Link>
            <h1 className="text-4xl font-brand font-bold text-white flex items-center gap-4">
              Tin đã đăng<span className="text-luxury-gold">.</span>
            </h1>
          </div>
          <Link to="/post-property">
            <button className="flex items-center gap-2 px-8 py-3 bg-luxury-gold text-luxury-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors">
              <Plus size={16} /> Đăng Tin Mới
            </button>
          </Link>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <div className="w-12 h-12 border-2 border-luxury-gold/20 border-t-luxury-gold rounded-full animate-spin mx-auto"></div>
          </div>
        ) : myProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {myProperties.map((property, index) => (
              <div key={property.id} className="relative">
                <div className="absolute top-4 left-4 z-40 flex items-center gap-2 bg-luxury-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  {getStatusIcon(property.status)}
                  <span className="text-[10px] uppercase tracking-widest font-bold text-white">
                    {getStatusText(property.status)}
                  </span>
                </div>
                <PropertyCard property={property} index={index} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center glass-panel border-dashed">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Building2 className="text-white/10" size={32} />
            </div>
            <h3 className="text-xl text-white mb-2">Bạn chưa đăng tin nào</h3>
            <p className="text-white/40 mb-8">Hãy bắt đầu giới thiệu dự án của bạn đến những nhà đầu tư tiềm năng.</p>
            <Link to="/post-property">
              <button className="px-8 py-3 border border-luxury-gold text-luxury-gold font-bold uppercase tracking-widest text-xs hover:bg-luxury-gold hover:text-luxury-black transition-all">Đăng Tin Ngay</button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
