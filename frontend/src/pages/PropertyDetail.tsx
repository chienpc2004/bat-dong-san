import { motion, AnimatePresence } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, Bed, Bath, Square, ChevronLeft, Phone, Mail, 
  Calendar, Shield, Wind, Waves, Anchor, Sun, Droplets, 
  CheckCircle2, MessageSquare, Clock, ArrowRight, 
  Heart, Share2, Info, Compass, Layers, Building2, FileText, Layout
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { Button } from '../components/common/Button';
import { PropertyCard } from '../components/property/PropertyCard';
import { PropertyMap } from '../components/property/PropertyMap';
import { VerifiedBadge } from '../components/common/VerifiedBadge';
import { useState, useEffect } from 'react';

const FALLBACK_IMAGE = '/assets/images/luxury-villa-1.jpg';
const IconMap: { [key: string]: any } = { Shield, Wind, Waves, Anchor, Sun, Droplets, CheckCircle2 };

export const PropertyDetail = () => {
  const { id } = useParams();
  const properties = useStore((state) => state.properties);
  const user = useStore((state) => state.user);
  
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [inquiryStatus, setInquiryStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [inquiryData, setInquiryData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [activeImage, setActiveImage] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const sendContact = useStore((state) => state.sendContact);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const loadProperty = async () => {
      setLoading(true);
      // Try finding in store first
      const foundInStore = properties.find((p) => p.id === id);
      if (foundInStore) {
        setProperty(foundInStore);
        setLoading(false);
      } else {
        // Fetch from API
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/properties/${id}`);
          if (response.ok) {
            const data = await response.json();
            // Map the backend property to frontend format
            const mapped = {
              ...data,
              location: {
                address: data.address || '',
                city: data.city || '',
                country: data.country || 'Vietnam',
                lat: data.lat,
                lng: data.lng
              },
              specs: {
                bedrooms: data.bedrooms || 0,
                bathrooms: data.bathrooms || 0,
                area: data.area || 0
              },
              images: data.images?.map((img: any) => typeof img === 'object' ? img.url : img) || []
            };
            setProperty(mapped);
          }
        } catch (error) {
          console.error('Error fetching property:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    loadProperty();
  }, [id, properties]);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 bg-luxury-black flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-2 border-luxury-gold/20 border-t-luxury-gold rounded-full animate-spin mb-4"></div>
        <p className="text-white/40 animate-pulse uppercase tracking-widest text-[10px]">Đang tải thông tin dự án...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen pt-32 bg-luxury-black flex flex-col items-center justify-center text-white/40">
        <h2 className="text-2xl font-serif mb-4">Không tìm thấy dự án</h2>
        <Link to="/properties" className="text-luxury-gold hover:underline">Quay lại danh mục</Link>
      </div>
    );
  }

  const pricePerM2 = property.price / (property.specs?.area || 1);
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src !== FALLBACK_IMAGE) target.src = FALLBACK_IMAGE;
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInquiryStatus('sending');
    try {
      await sendContact({
        name: inquiryData.name,
        email: inquiryData.email,
        phone: inquiryData.phone,
        message: inquiryData.message,
        propertyTitle: property.title,
        status: 'New'
      });
      setInquiryStatus('sent');
      setInquiryData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setInquiryStatus('idle'), 5000);
    } catch (error) {
      setInquiryStatus('error');
    }
  };

  const characteristics = [
    { label: 'Tình trạng', value: property.status === 'Available' ? 'Đang mở bán' : 'Đã bàn giao', icon: Clock },
    { label: 'Loại hình', value: 'Căn hộ cao cấp', icon: Building2 },
    { label: 'Diện tích', value: `${property.specs?.area} m²`, icon: Square },
    { label: 'Giá/m²', value: `$${Math.round(pricePerM2).toLocaleString()}/m²`, icon: Info },
    { label: 'Pháp lý', value: 'Sổ hồng riêng', icon: FileText },
    { label: 'Phòng ngủ', value: `${property.specs?.bedrooms} phòng`, icon: Bed },
    { label: 'Phòng vệ sinh', value: `${property.specs?.bathrooms} phòng`, icon: Bath },
    { label: 'Nội thất', value: 'Bàn giao cơ bản cao cấp', icon: Layout },
    { label: 'Hướng ban công', value: 'Đông Nam', icon: Compass },
    { label: 'Tầng số', value: 'Tầng trung (Lầu 18)', icon: Layers },
  ];

  return (
    <div className="bg-luxury-black pb-24 pt-20">
      <div className="container mx-auto px-6 md:px-12">
        {/* Breadcrumb */}
        <div className="py-6 flex items-center justify-between border-b border-white/5 mb-8">
          <Link to="/properties" className="flex items-center gap-2 text-white/40 hover:text-luxury-gold transition-colors text-[10px] uppercase tracking-widest">
            <ChevronLeft size={14} /> Dự án bất động sản
          </Link>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={`p-2 rounded-full border border-white/10 transition-colors ${isLiked ? 'bg-red-500/20 border-red-500/50 text-red-500' : 'text-white/40 hover:text-white'}`}
            >
              <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
            </button>
            <button className="p-2 rounded-full border border-white/10 text-white/40 hover:text-white transition-colors">
              <Share2 size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Gallery Section */}
            <section className="space-y-4">
              <div className="relative aspect-[16/9] rounded-3xl overflow-hidden bg-luxury-charcoal border border-white/5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    src={property.images?.[activeImage] || FALLBACK_IMAGE}
                    onError={handleImageError}
                    className="w-full h-full object-cover"
                    alt={property.title}
                  />
                </AnimatePresence>
                <div className="absolute bottom-6 right-6 px-4 py-2 bg-black/60 backdrop-blur-md rounded-full text-white/70 text-[10px] font-bold tracking-widest border border-white/10">
                  {activeImage + 1} / {property.images?.length || 1}
                </div>
              </div>
              
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {property.images?.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-24 md:w-32 aspect-video rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImage === i ? 'border-luxury-gold scale-95' : 'border-transparent opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={img} onError={handleImageError} className="w-full h-full object-cover" alt="" />
                  </button>
                ))}
              </div>
            </section>

            {/* Headline & Pricing */}
            <section className="space-y-6">
              <h1 className="text-3xl md:text-4xl font-serif text-white leading-tight">
                {property.title} - {property.location?.city}
              </h1>
              
              <div className="flex flex-wrap items-end gap-6 border-b border-white/5 pb-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Giá niêm yết</p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-serif text-luxury-gold">${property.price.toLocaleString()}</span>
                    <span className="text-white/40 text-sm font-light">~ {Math.round(pricePerM2).toLocaleString()} / m²</span>
                  </div>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <div className="bg-white/5 h-12 rounded-2xl flex items-center px-6 border border-white/10">
                    <div className="flex-1 relative">
                      <div className="h-1 bg-white/10 rounded-full w-full overflow-hidden">
                        <div className="h-full bg-luxury-gold w-[65%]" />
                      </div>
                      <div className="absolute top-1/2 left-[65%] -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-luxury-gold rounded-full shadow-[0_0_10px_rgba(255,215,0,0.5)]" />
                    </div>
                    <span className="ml-4 text-[10px] text-white/40 uppercase tracking-widest whitespace-nowrap">Giá thị trường</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-y-4 gap-x-10 text-sm text-white/60">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-luxury-gold" />
                  <span>{property.location?.address}, {property.location?.city}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-luxury-gold" />
                  <span>Cập nhật: {new Date().toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
            </section>

            {/* Characteristics Table */}
            <section className="space-y-8 bg-white/[0.02] p-10 rounded-[2.5rem] border border-white/5">
              <h3 className="text-xl font-serif text-white uppercase tracking-[0.2em] border-l-2 border-luxury-gold pl-6">
                Đặc điểm bất động sản
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {characteristics.map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-4 border-b border-white/5 group hover:border-white/10 transition-colors">
                    <div className="flex items-center gap-4">
                      <item.icon size={18} className="text-luxury-gold/50 group-hover:text-luxury-gold transition-colors" />
                      <span className="text-white/40 text-sm">{item.label}</span>
                    </div>
                    <span className="text-white text-sm font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* VIP Download Section */}
            <section className="p-8 bg-luxury-gold/5 border border-luxury-gold/20 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-luxury-gold/20 rounded-xl flex items-center justify-center text-luxury-gold">
                  <FileText size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Tài liệu dự án (PDF)</h4>
                  <p className="text-white/40 text-xs">Brochure, mặt bằng chi tiết và bảng tính dòng tiền.</p>
                </div>
              </div>
              {user ? (
                <button className="flex items-center gap-2 px-6 py-3 bg-luxury-gold text-luxury-black rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-white transition-all">
                   Tải tài liệu ngay
                </button>
              ) : (
                <Link to="/login" className="flex items-center gap-2 px-6 py-3 border border-luxury-gold text-luxury-gold rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-luxury-gold hover:text-luxury-black transition-all">
                   Đăng nhập để tải
                </Link>
              )}
            </section>

            {/* Description */}
            <section className="space-y-8">
              <h3 className="text-xl font-serif text-white uppercase tracking-[0.2em] border-l-2 border-luxury-gold pl-6">
                Mô tả chi tiết
              </h3>
              <div className="prose prose-invert max-w-none">
                <p className="text-white/60 font-light leading-relaxed text-lg">
                  {property.description}
                </p>
                <div className="mt-8 p-8 bg-luxury-gold/5 border border-luxury-gold/10 rounded-3xl">
                  <h4 className="text-luxury-gold font-serif text-lg mb-4 flex items-center gap-2">
                    <Shield size={20} /> Cam kết từ HomeOS
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white/60">
                    <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-luxury-gold" /> Pháp lý minh bạch 100%</li>
                    <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-luxury-gold" /> Hỗ trợ vay ngân hàng 70%</li>
                    <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-luxury-gold" /> Tư vấn thủ tục miễn phí</li>
                    <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-luxury-gold" /> Xem nhà 24/7</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Amenities */}
            {property.features && property.features.length > 0 && (
              <section className="space-y-8">
                <h3 className="text-xl font-serif text-white uppercase tracking-[0.2em] border-l-2 border-luxury-gold pl-6">
                  Tiện ích xung quanh
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {property.features.map((feature, i) => {
                    const Icon = IconMap[feature.icon] || CheckCircle2;
                    return (
                      <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-luxury-gold/30 transition-all group">
                        <Icon size={24} className="text-luxury-gold mb-3" />
                        <span className="text-white/80 text-[10px] uppercase tracking-widest font-bold">{feature.label}</span>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-32 space-y-8">
              
              {/* Agent Card */}
              <div className="bg-luxury-charcoal p-8 rounded-[2rem] border border-white/5 shadow-2xl overflow-hidden relative group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/5 blur-[40px] rounded-full group-hover:bg-luxury-gold/10 transition-all" />
                
                <div className="flex items-center gap-5 mb-8">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-luxury-gold shadow-xl">
                      <img src={property.agent?.avatar} onError={handleImageError} className="w-full h-full object-cover" alt="Agent" />
                    </div>
                    <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-4 border-luxury-charcoal rounded-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-white font-bold truncate">{property.agent?.name}</h4>
                      {property.agent?.isVerified && <VerifiedBadge size={14} />}
                    </div>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">Đại lý chuyên nghiệp</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {property?.userId && user && property.userId !== user?.id && (
                    <button 
                      onClick={async () => {
                        try {
                          const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/chat/conversations`, {
                            method: 'POST',
                            headers: {
                              'Content-Type': 'application/json',
                              'Authorization': `Bearer ${user?.token}`
                            },
                            body: JSON.stringify({ participantId: property.userId })
                          });
                          if (response.ok) {
                            window.dispatchEvent(new CustomEvent('openChat'));
                          }
                        } catch (error) {
                          console.error('Start chat error:', error);
                        }
                      }}
                      className="flex items-center justify-center gap-3 w-full py-4 bg-luxury-gold text-luxury-black rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                    >
                      <MessageSquare size={16} /> Nhắn tin trực tiếp
                    </button>
                  )}
                  <a href={`tel:${property?.agent?.phone || ''}`} className="flex items-center justify-center gap-3 w-full py-4 bg-white/5 text-white rounded-xl font-bold text-xs uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all">
                    <Phone size={16} /> Gọi điện ngay
                  </a>
                  <a href={`https://zalo.me/${(property?.agent?.phone || '').replace(/\s/g, '')}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 w-full py-4 bg-white/5 text-white rounded-xl font-bold text-xs uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all">
                    <MessageSquare size={16} /> Nhắn tin Zalo
                  </a>
                </div>
              </div>

              {/* Quick Inquiry Form */}
              <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 backdrop-blur-md relative overflow-hidden">
                <h4 className="text-white font-serif text-lg mb-6 tracking-widest uppercase">Yêu cầu tư vấn</h4>
                
                {inquiryStatus === 'sent' ? (
                  <div className="py-6 text-center text-luxury-gold">
                    <CheckCircle2 size={40} className="mx-auto mb-4" />
                    <p className="text-xs font-bold uppercase tracking-widest">Đã gửi yêu cầu!</p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <input 
                      required 
                      type="text" 
                      value={inquiryData.name}
                      onChange={(e) => setInquiryData({...inquiryData, name: e.target.value})}
                      className="w-full bg-luxury-black border border-white/10 rounded-xl p-4 text-white text-xs focus:border-luxury-gold transition-colors" 
                      placeholder="Họ và tên" 
                    />
                    <input 
                      required 
                      type="email" 
                      value={inquiryData.email}
                      onChange={(e) => setInquiryData({...inquiryData, email: e.target.value})}
                      className="w-full bg-luxury-black border border-white/10 rounded-xl p-4 text-white text-xs focus:border-luxury-gold transition-colors" 
                      placeholder="Địa chỉ Email" 
                    />
                    <input 
                      required 
                      type="tel" 
                      value={inquiryData.phone}
                      onChange={(e) => setInquiryData({...inquiryData, phone: e.target.value})}
                      className="w-full bg-luxury-black border border-white/10 rounded-xl p-4 text-white text-xs focus:border-luxury-gold transition-colors" 
                      placeholder="Số điện thoại" 
                    />
                    <textarea 
                      value={inquiryData.message}
                      onChange={(e) => setInquiryData({...inquiryData, message: e.target.value})}
                      className="w-full bg-luxury-black border border-white/10 rounded-xl p-4 text-white text-xs focus:border-luxury-gold transition-colors min-h-[100px]" 
                      placeholder="Tôi quan tâm đến dự án này..." 
                    />
                    <Button 
                      type="submit" 
                      className="w-full py-4 uppercase tracking-[0.2em] text-[10px] font-bold" 
                      disabled={inquiryStatus === 'sending'}
                    >
                      {inquiryStatus === 'sending' ? 'Đang gửi...' : 'Gửi thông tin'}
                    </Button>
                    {inquiryStatus === 'error' && <p className="text-red-500 text-[10px] text-center mt-2">Có lỗi xảy ra. Vui lòng thử lại.</p>}
                  </form>
                )}
              </div>

              {/* Location Map */}
              <div className="rounded-[2rem] overflow-hidden aspect-video relative border border-white/10 shadow-2xl">
                <PropertyMap 
                  lat={property.location?.lat} 
                  lng={property.location?.lng} 
                  address={property.location?.address} 
                  title={property.title} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Similar Properties Section */}
        <section className="mt-24 pt-24 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-serif text-white mb-2">Gợi ý dành cho bạn<span className="text-luxury-gold">.</span></h2>
              <p className="text-white/40 text-sm">Các bất động sản tương tự tại khu vực {property.location?.city}</p>
            </div>
            <Link to="/properties">
              <Button variant="outline" size="sm" className="flex items-center gap-2 group">
                Xem tất cả <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {properties
              .filter(p => p.id !== property.id && p.location?.city === property.location?.city)
              .slice(0, 3)
              .map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
          </div>
        </section>
      </div>
    </div>
  );
};
