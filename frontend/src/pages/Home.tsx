import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Bed, Bath, Square, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Button } from '../components/common/Button';
import { PropertyCard } from '../components/property/PropertyCard';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';
import emailjs from '@emailjs/browser';
// Nguồn ảnh Pexels cực kỳ ổn định
// Sử dụng ảnh nội bộ từ thư mục assets
const FALLBACK_IMAGE = '/assets/images/luxury-villa-1.jpg';

export const Home = () => {
  const settings = useStore((state) => state.settings);
  const properties = useStore((state) => state.properties);
  const featuredProperties = properties.filter(p => p.isFeatured).slice(0, 10);
  const { user, aiRecommendations, fetchAIRecommendations } = useStore();
  const recommendedProperties = properties.filter(p => aiRecommendations.includes(p.id));
  
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState('');
  const subscriber = useStore((state) => state.subscriber);
  const setSubscriber = useStore((state) => state.setSubscriber);

  useEffect(() => {
    if (user) {
      fetchAIRecommendations();
    }
  }, [user]);

  // Hàm gọi EmailJS để gửi email tự động
  const sendWelcomeEmail = async (userEmail: string) => {
    try {
      const SERVICE_ID = "service_o8kgva7"; 
      const TEMPLATE_ID = "template_92xjjm8";
      const PUBLIC_KEY = "cV0IVjkwTG9bgdObZ";

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          to_email: userEmail,
          site_name: settings.siteName || "HomeOS Luxury",
        },
        PUBLIC_KEY
      );
    } catch (error) {
      console.error("Lỗi khi gửi email:", error);
    }
  };

  const handleGoogleSubscribe = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const userEmail = result.user.email;
      if (userEmail) {
        setSubscriber({
          name: result.user.displayName || "Quý khách",
          email: userEmail,
          photoURL: result.user.photoURL || ""
        });
        await sendWelcomeEmail(userEmail);
      }
    } catch (error) {
      console.error("Lỗi đăng nhập Google:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setSubscriber(null);
    } catch (error) {
      console.error("Lỗi đăng xuất:", error);
    }
  };

  const handleEmailSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscriber({
        name: "Quý khách",
        email: email,
        photoURL: ""
      });
      await sendWelcomeEmail(email);
      setEmail('');
    }
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src !== FALLBACK_IMAGE) {
      target.src = FALLBACK_IMAGE;
    }
  };

  return (
    <div className="bg-luxury-black">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-luxury-charcoal">
          <img
            src="https://images.pexels.com/photos/27675475/pexels-photo-27675475.jpeg?auto=compress&cs=tinysrgb&w=1920"
            onError={handleImageError}
            referrerPolicy="no-referrer"
            alt="Hero"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/60 to-transparent" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            <h1 className="text-6xl md:text-8xl font-serif text-white mb-6 leading-tight">
              {settings.siteName || 'HomeOS'}<br />
              <span className="text-luxury-gold italic">Đẳng Cấp</span> Sống.
            </h1>
            <p className="text-xl text-white/60 mb-10 font-light max-w-xl leading-relaxed">
              {settings.slogan || 'Khám phá những bất động sản phi thường nhất Việt Nam.'}
            </p>
            <div className="flex gap-6">
              <Link to="/properties">
                <Button size="lg" className="px-10">Khám Phá Dự Án</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-32 container mx-auto px-6 md:px-12">
        <div className="flex justify-between items-end mb-20">
          <div>
            <h3 className="text-luxury-gold text-sm tracking-[0.4em] uppercase mb-4">Bộ sưu tập</h3>
            <h2 className="text-5xl font-serif text-white">Dự Án Nổi Bật</h2>
          </div>
          <Link to="/properties" className="group flex items-center gap-3 text-white/60 hover:text-luxury-gold transition-colors tracking-widest text-xs uppercase">
            Xem tất cả <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredProperties.map((property: any, i: number) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="group"
            >
              <Link to={`/properties/${property.id}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-8 bg-luxury-charcoal">
                  <img
                    src={property.images?.[0]}
                    onError={handleImageError}
                    referrerPolicy="no-referrer"
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-luxury-gold text-xs uppercase tracking-widest">
                    <MapPin size={14} /> {property.location?.city}
                  </div>
                  <h3 className="text-2xl font-serif text-white group-hover:text-luxury-gold transition-colors">{property.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Latest Projects Section */}
      <section className="py-32 bg-white/[0.01] border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <h3 className="text-luxury-gold text-xs font-bold uppercase tracking-[0.4em] mb-4">Mới nhất</h3>
              <h2 className="text-4xl font-serif text-white">Tin Đăng Vừa Duyệt</h2>
            </div>
            <Link to="/properties" className="text-white/40 hover:text-luxury-gold transition-colors text-xs uppercase tracking-widest font-bold border-b border-white/10 pb-1">
              Khám phá toàn bộ
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {properties.slice(0, 3).map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommendations Section */}
      {user && recommendedProperties.length > 0 && (
        <section className="py-32 bg-white/[0.02] border-b border-white/5 overflow-hidden">
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 rounded-2xl bg-luxury-gold/10 flex items-center justify-center text-luxury-gold">
                <Sparkles className="animate-pulse" size={24} />
              </div>
              <div>
                <h3 className="text-luxury-gold text-xs font-bold uppercase tracking-[0.3em] mb-1">HomeOS Intelligence</h3>
                <h2 className="text-3xl font-serif text-white">Gợi ý dành riêng cho bạn</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {recommendedProperties.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Section */}
      <section className="relative py-32 flex justify-center items-center overflow-hidden border-t border-white/5">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/images/luxury-villa-2.jpg" 
            alt="Newsletter Background" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/85 backdrop-blur-sm" />
        </div>

        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-luxury-gold mb-6">Nhận Bản Tin</h2>
            <p className="text-white/60 font-light mb-12">
              Đăng ký để nhận thông tin cập nhật mới nhất về bất động sản hạng sang và thông tin thị trường độc quyền.
            </p>
            
            {!subscriber ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="bg-white/5 border border-white/10 p-10 md:p-12 rounded-[2.5rem] max-w-xl mx-auto backdrop-blur-md relative overflow-hidden shadow-2xl"
              >
                {/* Decorative glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-luxury-gold/20 blur-[60px] rounded-full pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-luxury-gold/10 blur-[60px] rounded-full pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center justify-center gap-8 w-full">
                  {/* Google Auth Button */}
                  <button 
                    onClick={handleGoogleSubscribe}
                    className="group relative flex items-center justify-center gap-4 w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-medium transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,215,0,0.15)] hover:border-luxury-gold/50 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5 opacity-90 group-hover:opacity-100 relative z-10" />
                    <span className="tracking-wide text-white group-hover:text-luxury-gold transition-colors relative z-10">Kết nối nhanh với Google</span>
                  </button>
                  
                  <div className="flex items-center gap-4 w-full">
                    <div className="h-px bg-white/10 flex-1"></div>
                    <span className="text-[10px] text-white/30 uppercase tracking-[0.2em]">hoặc đăng ký qua email</span>
                    <div className="h-px bg-white/10 flex-1"></div>
                  </div>

                  {/* Manual Email Form */}
                  <form onSubmit={handleEmailSubscribe} className="relative w-full">
                    <div className="relative flex items-center p-1.5 bg-white/5 border border-white/10 rounded-full focus-within:border-luxury-gold/50 focus-within:bg-white/10 transition-all duration-300 shadow-inner">
                      <input 
                        type="email" 
                        required
                        placeholder="Nhập địa chỉ email của bạn..." 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-transparent py-3 pl-6 pr-4 text-white placeholder-white/30 focus:outline-none tracking-wide"
                      />
                      <button 
                        type="submit" 
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-luxury-gold text-black rounded-full hover:bg-white transition-colors duration-300 font-medium tracking-wide flex-shrink-0"
                      >
                        <span className="hidden sm:inline">Đăng Ký</span>
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </form>
                  {subscribeStatus && (
                    <p className="mt-2 text-sm tracking-wide text-red-400">{subscribeStatus}</p>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }} 
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="bg-white/5 border border-luxury-gold/30 p-10 rounded-[2rem] max-w-lg mx-auto backdrop-blur-md relative overflow-hidden shadow-2xl"
              >
                {/* Decorative background glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[150%] bg-luxury-gold/10 blur-[80px] rounded-full pointer-events-none" />
                
                <div className="relative z-10 flex flex-col items-center">
                  {subscriber.photoURL ? (
                    <img 
                      src={subscriber.photoURL} 
                      alt={subscriber.name} 
                      className="w-24 h-24 rounded-full border-2 border-luxury-gold mb-6 shadow-[0_0_30px_rgba(255,215,0,0.4)] object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full border-2 border-luxury-gold mb-6 flex items-center justify-center bg-luxury-gold/10 shadow-[0_0_30px_rgba(255,215,0,0.4)]">
                      <span className="text-4xl text-luxury-gold font-serif">{subscriber.name.charAt(0)}</span>
                    </div>
                  )}
                  
                  <h3 className="text-3xl font-serif text-white mb-3">
                    Chào mừng, <span className="text-luxury-gold">{subscriber.name}</span>
                  </h3>
                  
                  <p className="text-white/70 font-light text-center mb-8 text-lg leading-relaxed">
                    Bạn đã chính thức gia nhập cộng đồng VIP của <span className="text-white font-medium">{settings.siteName || 'HomeOS'}</span>. Một email độc quyền vừa được gửi tới:
                  </p>
                  
                  <div className="bg-black/60 px-8 py-4 rounded-full border border-luxury-gold/40 text-luxury-gold tracking-widest mb-8 shadow-inner">
                    {subscriber.email}
                  </div>
                  
                  <p className="text-sm text-white/40 italic mb-6">
                    * Vui lòng kiểm tra hộp thư đến (hoặc mục Quảng cáo/Spam).
                  </p>
                  
                  <button 
                    onClick={handleLogout}
                    className="text-xs text-white/40 hover:text-luxury-gold uppercase tracking-widest transition-colors border-b border-transparent hover:border-luxury-gold pb-1 mt-4"
                  >
                    Đăng xuất / Dùng tài khoản khác
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};
