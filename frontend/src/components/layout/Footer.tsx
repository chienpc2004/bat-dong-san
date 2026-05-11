import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const Footer = () => {
  const settings = useStore((state) => state.settings);
  
  return (
    <footer className="bg-luxury-charcoal pt-20 pb-10 border-t border-white/5 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-brand font-bold text-white tracking-tighter block">
              {settings.siteName}<span className="text-luxury-gold">.</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Tuyển chọn những bất động sản phi thường nhất thế giới dành cho những người tìm kiếm sự hoàn mỹ trong phong cách sống thượng lưu.
            </p>
            <div className="flex space-x-4">
              <a href={settings.socialLinks.instagram} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-luxury-gold hover:border-luxury-gold transition-colors duration-300">
                IN
              </a>
              <a href={settings.socialLinks.facebook} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-luxury-gold hover:border-luxury-gold transition-colors duration-300">
                FB
              </a>
              <a href={settings.socialLinks.youtube} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-luxury-gold hover:border-luxury-gold transition-colors duration-300">
                YT
              </a>
              <a href={settings.socialLinks.linkedin} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-luxury-gold hover:border-luxury-gold transition-colors duration-300">
                LI
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6 tracking-wide">Liên Kết Nhanh</h4>
            <ul className="space-y-4">
              <li><Link to="/properties" className="text-white/60 hover:text-luxury-gold text-sm transition-colors">Bộ Sưu Tập Độc Quyền</Link></li>
              <li><Link to="/about" className="text-white/60 hover:text-luxury-gold text-sm transition-colors">Câu Chuyện Của Chúng Tôi</Link></li>
              <li><Link to="/contact" className="text-white/60 hover:text-luxury-gold text-sm transition-colors">Liên Hệ</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6 tracking-wide">Thông Tin Liên Hệ</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-white/60 text-sm">
                <MapPin size={18} className="text-luxury-gold shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center space-x-3 text-white/60 text-sm">
                <Phone size={18} className="text-luxury-gold shrink-0" />
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center space-x-3 text-white/60 text-sm">
                <Mail size={18} className="text-luxury-gold shrink-0" />
                <span>{settings.email}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6 tracking-wide">Nhận Bản Tin</h4>
            <p className="text-white/60 text-sm mb-4">Đăng ký để nhận thông tin cập nhật mới nhất về bất động sản hạng sang và thông tin thị trường độc quyền.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Địa chỉ Email của bạn" 
                className="w-full bg-transparent border-b border-white/20 py-2 text-white placeholder:text-white/40 focus:outline-none focus:border-luxury-gold transition-colors text-sm"
              />
              <button 
                type="submit"
                className="absolute right-0 top-1 text-luxury-gold text-sm font-medium tracking-wider hover:text-white transition-colors"
              >
                ĐĂNG KÝ
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs tracking-wider">
            &copy; {new Date().getFullYear()} HomeOS BẤT ĐỘNG SẢN. ĐÃ ĐĂNG KÝ BẢN QUYỀN.
          </p>
          <div className="flex space-x-6 text-xs text-white/40 tracking-wider">
            <a href="#" className="hover:text-white transition-colors">CHÍNH SÁCH BẢO MẬT</a>
            <a href="#" className="hover:text-white transition-colors">ĐIỀU KHOẢN DỊCH VỤ</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
