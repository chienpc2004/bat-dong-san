import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '../components/common/Button';
import { useStore } from '../store/useStore';
import { useState } from 'react';
import { useToastStore } from '../components/common/Toast';

export const Contact = () => {
  const settings = useStore((state) => state.settings);
  const sendContact = useStore((state) => state.sendContact);
  const { addToast } = useToastStore();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.email || !formData.message) {
      addToast('Vui lòng điền đầy đủ các thông tin bắt buộc.', 'info');
      return;
    }

    setIsSubmitting(true);
    try {
      await sendContact({
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        message: formData.message
      });
      
      addToast('Yêu cầu của bạn đã được gửi thành công! Chúng tôi sẽ liên hệ sớm nhất.', 'success');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      addToast('Có lỗi xảy ra khi gửi yêu cầu. Vui lòng thử lại sau.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="bg-luxury-black min-h-screen pt-32 pb-24 text-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <h3 className="text-luxury-gold text-sm tracking-[0.3em] uppercase mb-6">Kết Nối Với Chúng Tôi</h3>
          <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Tư Vấn Đặc Quyền</h1>
          <p className="text-white/60 text-lg font-light leading-relaxed">
            Hãy liên hệ với đội ngũ cố vấn tận tâm của chúng tôi để bắt đầu hành trình tìm kiếm ngôi nhà mơ ước của bạn.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-panel p-10 border border-white/10"
          >
            <h2 className="text-3xl font-serif text-luxury-gold mb-8">Gửi Yêu Cầu</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/50 text-xs tracking-widest uppercase mb-2">Tên</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" 
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-white/50 text-xs tracking-widest uppercase mb-2">Họ</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" 
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/50 text-xs tracking-widest uppercase mb-2">Địa Chỉ Email</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-white/50 text-xs tracking-widest uppercase mb-2">Số Điện Thoại</label>
                  <input 
                    type="tel" 
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-white/50 text-xs tracking-widest uppercase mb-2">Nội Dung Tin Nhắn</label>
                <textarea 
                  rows={4} 
                  required
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <Button 
                size="lg" 
                className="w-full mt-4"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Đang gửi...' : 'Gửi Yêu Cầu'}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-3xl font-serif text-white mb-8">Thông Tin Liên Hệ</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 rounded-full bg-luxury-gold/10 flex items-center justify-center shrink-0 group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-500">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-luxury-gold text-xs tracking-widest uppercase mb-2">Trụ Sở Chính</h4>
                    <p className="text-white/80 font-light leading-relaxed">{settings.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 rounded-full bg-luxury-gold/10 flex items-center justify-center shrink-0 group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-500">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-luxury-gold text-xs tracking-widest uppercase mb-2">Hotline 24/7</h4>
                    <p className="text-white/80 font-light leading-relaxed">{settings.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 rounded-full bg-luxury-gold/10 flex items-center justify-center shrink-0 group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-500">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-luxury-gold text-xs tracking-widest uppercase mb-2">Email Hỗ Trợ</h4>
                    <p className="text-white/80 font-light leading-relaxed">{settings.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 border border-white/10 rounded-2xl bg-white/[0.02]">
              <div className="flex items-center gap-4 mb-4">
                <Clock className="text-luxury-gold" size={20} />
                <h4 className="text-white font-medium">Giờ Làm Việc</h4>
              </div>
              <div className="space-y-2 text-sm text-white/60 font-light">
                <div className="flex justify-between">
                  <span>Thứ Hai - Thứ Sáu:</span>
                  <span>08:30 - 20:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Thứ Bảy:</span>
                  <span>09:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Chủ Nhật:</span>
                  <span className="text-luxury-gold">Hỗ trợ 24/7 qua Hotline</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
