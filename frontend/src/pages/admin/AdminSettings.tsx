import { useState } from 'react';
import { 
  Globe, 
  Shield, 
  Bell, 
  Save, 
  Share2,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { useStore } from '../../store/useStore';

export const AdminSettings = () => {
  const { settings, saveSettings } = useStore();
  
  const [siteName, setSiteName] = useState(settings.siteName);
  const [slogan, setSlogan] = useState(settings.slogan);
  const [email, setEmail] = useState(settings.email);
  const [phone, setPhone] = useState(settings.phone);
  const [address, setAddress] = useState(settings.address);
  const [logoUrl, setLogoUrl] = useState(settings.logoUrl);
  const [socialLinks, setSocialLinks] = useState(settings.socialLinks);

  const handleSave = async () => {
    try {
      await saveSettings({
        siteName,
        slogan,
        email,
        phone,
        address,
        logoUrl,
        socialLinks
      });
      alert('Cài đặt đã được lưu thành công!');
    } catch (error) {
      alert('Có lỗi xảy ra khi lưu cài đặt.');
    }
  };

  return (
    <div className="space-y-10 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif text-white mb-2">Cài đặt hệ thống</h1>
        <p className="text-white/40 font-light">Cấu hình thông tin thương hiệu và vận hành website.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        {/* Left Column: Main Settings */}
        <div className="xl:col-span-2 space-y-8">
          {/* Branding Section */}
          <section className="bg-luxury-charcoal rounded-3xl border border-white/5 p-8 space-y-6">
            <div className="flex items-center gap-3 text-luxury-gold border-b border-white/5 pb-4">
              <Globe size={20} />
              <h3 className="text-sm font-bold uppercase tracking-widest">Thương hiệu & Nhận diện</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Tên Website / Thương hiệu</label>
                <input 
                  type="text" 
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:border-luxury-gold/50 outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Slogan chính</label>
                <input 
                  type="text" 
                  value={slogan}
                  onChange={(e) => setSlogan(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:border-luxury-gold/50 outline-none transition-colors"
                />
              </div>
              <div className="space-y-2 col-span-2">
                <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Link Logo (URL)</label>
                <input 
                  type="text" 
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  placeholder="https://example.com/logo.png"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:border-luxury-gold/50 outline-none transition-colors"
                />
              </div>
            </div>
          </section>

          {/* Contact Info Section */}
          <section className="bg-luxury-charcoal rounded-3xl border border-white/5 p-8 space-y-6">
            <div className="flex items-center gap-3 text-luxury-gold border-b border-white/5 pb-4">
              <Mail size={20} />
              <h3 className="text-sm font-bold uppercase tracking-widest">Thông tin liên hệ công ty</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 mb-1">
                  <Mail size={12} className="text-white/40" />
                  <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Email hỗ trợ</label>
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:border-luxury-gold/50 outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 mb-1">
                  <Phone size={12} className="text-white/40" />
                  <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Hotline</label>
                </div>
                <input 
                  type="text" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:border-luxury-gold/50 outline-none transition-colors"
                />
              </div>
              <div className="space-y-2 col-span-2">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={12} className="text-white/40" />
                  <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Địa chỉ trụ sở</label>
                </div>
                <input 
                  type="text" 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:border-luxury-gold/50 outline-none transition-colors"
                />
              </div>
            </div>
          </section>

          {/* Social Links */}
          <section className="bg-luxury-charcoal rounded-3xl border border-white/5 p-8 space-y-6">
            <div className="flex items-center gap-3 text-luxury-gold border-b border-white/5 pb-4">
              <Share2 size={20} />
              <h3 className="text-sm font-bold uppercase tracking-widest">Mạng xã hội</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(socialLinks).map(([key, value]) => (
                <div key={key} className="space-y-2">
                  <label className="text-xs font-medium text-white/40 uppercase tracking-wider">{key} URL</label>
                  <input 
                    type="text" 
                    value={value}
                    onChange={(e) => setSocialLinks({ ...socialLinks, [key]: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:border-luxury-gold/50 outline-none transition-colors"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Sidebar Settings */}
        <div className="space-y-8">
          <div className="bg-luxury-charcoal rounded-3xl border border-white/5 p-8 space-y-6">
            <div className="flex items-center gap-3 text-luxury-gold border-b border-white/5 pb-4">
              <Shield size={20} />
              <h3 className="text-sm font-bold uppercase tracking-widest">Bảo mật</h3>
            </div>
            <div className="space-y-4">
              <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">
                Đổi mật khẩu Admin
              </button>
              <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors text-red-500/60">
                Xóa cache hệ thống
              </button>
            </div>
          </div>

          <div className="bg-luxury-charcoal rounded-3xl border border-white/5 p-8 space-y-6">
            <div className="flex items-center gap-3 text-luxury-gold border-b border-white/5 pb-4">
              <Bell size={20} />
              <h3 className="text-sm font-bold uppercase tracking-widest">Thông báo</h3>
            </div>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm text-white/60 group-hover:text-white transition-colors">Thông báo email mới</span>
                <div className="w-10 h-5 bg-luxury-gold rounded-full relative">
                  <div className="w-4 h-4 bg-luxury-black rounded-full absolute right-0.5 top-0.5"></div>
                </div>
              </label>
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm text-white/60 group-hover:text-white transition-colors">Báo cáo hàng tuần</span>
                <div className="w-10 h-5 bg-white/10 rounded-full relative">
                  <div className="w-4 h-4 bg-white/20 rounded-full absolute left-0.5 top-0.5"></div>
                </div>
              </label>
            </div>
          </div>

          <button 
            onClick={handleSave}
            className="w-full py-5 bg-luxury-gold text-luxury-black rounded-2xl font-bold uppercase tracking-[0.2em] shadow-[0_20px_40px_rgba(212,175,55,0.2)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            <Save size={20} />
            LƯU TẤT CẢ THAY ĐỔI
          </button>
        </div>
      </div>
    </div>
  );
};
