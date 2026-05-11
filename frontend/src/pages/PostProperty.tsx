import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { useToastStore } from '../components/common/Toast';
import { Button } from '../components/common/Button';
import { Building2, MapPin, Bed, Bath, Maximize, Image as ImageIcon, CheckCircle, ArrowRight, ArrowLeft, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const PostProperty = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    address: '',
    city: 'Hà Nội',
    images: [] as string[],
    features: [] as { icon: string, label: string, value: string }[]
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const { user, addUserProperty } = useStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await addUserProperty({
        ...formData,
        price: Number(formData.price),
        specs: {
          bedrooms: Number(formData.bedrooms),
          bathrooms: Number(formData.bathrooms),
          area: Number(formData.area)
        },
        location: {
          address: formData.address,
          city: formData.city,
          country: 'Vietnam'
        }
      });
      setSuccess(true);
      addToast('Tin đăng của bạn đã được gửi thành công!', 'success');
    } catch (error) {
      console.error(error);
      addToast('Có lỗi xảy ra khi đăng tin. Vui lòng thử lại.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const uploadFiles = async (files: File[]) => {
    addToast(`Đang tải lên ${files.length} ảnh...`, 'info');
    
    for (const file of files) {
      const formDataUpload = new FormData();
      formDataUpload.append('image', file);
      
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/admin/upload`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${user?.token}` },
          body: formDataUpload
        });
        
        if (res.ok) {
          const data = await res.json();
          setFormData(prev => ({ ...prev, images: [...prev.images, data.url] }));
        } else {
          addToast(`Không thể tải lên ${file.name}`, 'error');
        }
      } catch (error) {
        console.error('Upload error:', error);
        addToast('Lỗi khi tải ảnh lên', 'error');
      }
    }
  };

  const steps = [
    { title: 'Thông tin cơ bản', icon: <Building2 size={20} /> },
    { title: 'Vị trí & Quy mô', icon: <MapPin size={20} /> },
    { title: 'Hình ảnh & Hoàn tất', icon: <ImageIcon size={20} /> }
  ];

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-luxury-black pt-20 px-6">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full glass-panel p-10 text-center"
        >
          <div className="w-20 h-20 bg-luxury-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-luxury-gold" size={40} />
          </div>
          <h2 className="text-2xl font-brand font-bold text-white mb-4">Đăng tin thành công!</h2>
          <p className="text-white/60 mb-8">
            Tin đăng của bạn đã được gửi đến ban quản trị. Chúng tôi sẽ duyệt và hiển thị tin của bạn trong vòng 24h tới.
          </p>
          <Button onClick={() => navigate('/properties')} className="w-full">Xem danh sách dự án</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-black pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-brand font-bold text-white mb-4">Ký gửi Bất động sản<span className="text-luxury-gold">.</span></h1>
          <p className="text-white/60">Chia sẻ không gian thượng lưu của bạn với cộng đồng HomeOS.</p>
        </div>

        {/* Stepper */}
        <div className="flex justify-between items-center mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2 z-0" />
          {steps.map((s, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                step > i + 1 ? 'bg-luxury-gold text-luxury-black' : 
                step === i + 1 ? 'bg-luxury-gold text-luxury-black shadow-[0_0_20px_rgba(212,175,55,0.4)]' : 
                'bg-luxury-black border border-white/20 text-white/40'
              }`}>
                {step > i + 1 ? <CheckCircle size={20} /> : s.icon}
              </div>
              <span className={`text-[10px] uppercase tracking-widest mt-3 font-bold ${step === i + 1 ? 'text-luxury-gold' : 'text-white/40'}`}>
                {s.title}
              </span>
            </div>
          ))}
        </div>

        <div className="glass-panel p-8 md:p-12 min-h-[400px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-bold">Tiêu đề tin đăng</label>
                  <input 
                    type="text" 
                    placeholder="Ví dụ: Biệt thự đơn lập ven hồ Ciputra..." 
                    className="w-full bg-white/5 border border-white/10 rounded py-4 px-4 text-white focus:outline-none focus:border-luxury-gold/50"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-bold">Giá mong muốn (USD)</label>
                  <input 
                    type="number" 
                    placeholder="500,000" 
                    className="w-full bg-white/5 border border-white/10 rounded py-4 px-4 text-white focus:outline-none focus:border-luxury-gold/50"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-bold">Mô tả chi tiết</label>
                  <textarea 
                    rows={5}
                    placeholder="Mô tả các đặc điểm nổi bật, nội thất, pháp lý..." 
                    className="w-full bg-white/5 border border-white/10 rounded py-4 px-4 text-white focus:outline-none focus:border-luxury-gold/50 resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 mb-2 font-bold">
                      <Bed size={14} /> Phòng ngủ
                    </label>
                    <input 
                      type="number" 
                      className="w-full bg-white/5 border border-white/10 rounded py-4 px-4 text-white focus:outline-none focus:border-luxury-gold/50"
                      value={formData.bedrooms}
                      onChange={(e) => setFormData({...formData, bedrooms: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 mb-2 font-bold">
                      <Bath size={14} /> Phòng tắm
                    </label>
                    <input 
                      type="number" 
                      className="w-full bg-white/5 border border-white/10 rounded py-4 px-4 text-white focus:outline-none focus:border-luxury-gold/50"
                      value={formData.bathrooms}
                      onChange={(e) => setFormData({...formData, bathrooms: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 mb-2 font-bold">
                      <Maximize size={14} /> Diện tích (m²)
                    </label>
                    <input 
                      type="number" 
                      className="w-full bg-white/5 border border-white/10 rounded py-4 px-4 text-white focus:outline-none focus:border-luxury-gold/50"
                      value={formData.area}
                      onChange={(e) => setFormData({...formData, area: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-bold">Địa chỉ</label>
                  <input 
                    type="text" 
                    placeholder="Số nhà, tên đường..." 
                    className="w-full bg-white/5 border border-white/10 rounded py-4 px-4 text-white focus:outline-none focus:border-luxury-gold/50 mb-4"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded py-4 px-4 text-white focus:outline-none focus:border-luxury-gold/50"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  >
                    <option value="Hà Nội">Hà Nội</option>
                    <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                    <option value="Đà Nẵng">Đà Nẵng</option>
                    <option value="Nha Trang">Nha Trang</option>
                    <option value="Phú Quốc">Phú Quốc</option>
                  </select>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div 
                  onClick={() => document.getElementById('fileInput')?.click()}
                  onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const files = Array.from(e.dataTransfer.files);
                    uploadFiles(files);
                  }}
                  className="border-2 border-dashed border-white/10 rounded-xl p-12 text-center group hover:border-luxury-gold/30 transition-colors cursor-pointer"
                >
                  <input 
                    id="fileInput"
                    type="file" 
                    multiple 
                    className="hidden" 
                    onChange={(e) => {
                      const files = e.target.files ? Array.from(e.target.files) : [];
                      uploadFiles(files);
                    }}
                  />
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-luxury-gold/10 transition-colors">
                    <ImageIcon className="text-white/20 group-hover:text-luxury-gold transition-colors" size={32} />
                  </div>
                  <p className="text-white/60 mb-2">Kéo thả hoặc click để tải ảnh lên</p>
                  <p className="text-[10px] text-white/20 uppercase tracking-widest">Tối đa 10 ảnh, định dạng JPG/PNG</p>
                </div>

                {/* Previews */}
                {formData.images.length > 0 && (
                  <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
                    {formData.images.map((img, i) => (
                      <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-white/10 group">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            const newImgs = [...formData.images];
                            newImgs.splice(i, 1);
                            setFormData({ ...formData, images: newImgs });
                          }}
                          className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="p-4 bg-luxury-gold/5 border border-luxury-gold/20 rounded-lg">
                  <p className="text-xs text-luxury-gold leading-relaxed italic">
                    * Lưu ý: Để đảm bảo hình ảnh Luxury của website, chúng tôi ưu tiên các tin đăng có hình ảnh chất lượng cao, không có watermark lạ và mô tả rõ ràng.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-12 flex justify-between items-center pt-8 border-t border-white/10">
            {step > 1 ? (
              <button 
                onClick={handleBack}
                className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold"
              >
                <ArrowLeft size={16} /> Quay lại
              </button>
            ) : <div />}

            <Button 
              onClick={step === 3 ? handleSubmit : handleNext}
              disabled={loading}
              className="flex items-center gap-2 min-w-[160px] justify-center"
            >
              {loading ? 'Đang gửi...' : (
                <>
                  {step === 3 ? 'Đăng tin ngay' : 'Tiếp theo'}
                  {step < 3 && <ArrowRight size={16} />}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
