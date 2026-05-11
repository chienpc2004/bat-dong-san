import { useStore } from '../store/useStore';
import { useNavigate, Link } from 'react-router-dom';
import { User, Settings, Heart, Building2, Bell, LogOut, ShieldCheck, ChevronRight } from 'lucide-react';
import { Button } from '../components/common/Button';
import { motion } from 'framer-motion';

export const Dashboard = () => {
  const { user, setUser, wishlist, submitVerification } = useStore();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const menuItems = [
    { icon: <Building2 size={20} />, label: 'Quản lý tin đăng', desc: 'Xem và cập nhật các bất động sản bạn đã đăng', path: '/my-properties' },
    { icon: <Heart size={20} />, label: 'Danh sách yêu thích', desc: `Bạn đang lưu ${wishlist.length} dự án`, path: '/wishlist' },
    { icon: <Bell size={20} />, label: 'Thông báo & Price Alert', desc: 'Quản lý các thông báo biến động giá', path: '/notifications' },
    { icon: <Settings size={20} />, label: 'Cài đặt tài khoản', desc: 'Cập nhật thông tin cá nhân và mật khẩu', path: '/settings' },
  ];

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const handleVerify = async () => {
    try {
      await submitVerification();
      // Toast is handled or just let the state update
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-luxury-black pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar / Profile Card */}
          <div className="w-full md:w-1/3">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-panel p-8 text-center sticky top-32"
            >
              <div className="relative inline-block mb-6">
                <img 
                  src={user.avatar || 'https://via.placeholder.com/150'} 
                  alt={user.name} 
                  className="w-32 h-32 rounded-full border-2 border-luxury-gold p-1 object-cover"
                />
                {user.isVerified && (
                  <div className="absolute bottom-1 right-1 bg-luxury-gold text-luxury-black p-1.5 rounded-full">
                    <ShieldCheck size={16} />
                  </div>
                )}
              </div>
              <h2 className="text-2xl font-brand font-bold text-white mb-1">{user.name}</h2>
              <p className="text-white/40 text-sm mb-6">{user.email}</p>
              
              <div className="flex flex-col gap-2 mb-8">
                <div className="inline-block px-4 py-1.5 bg-luxury-gold/10 border border-luxury-gold/30 rounded-full">
                  <span className="text-luxury-gold text-[10px] font-bold uppercase tracking-widest">Thành viên {user.role}</span>
                </div>
                {user.verificationStatus === 'Pending' && (
                  <div className="text-[10px] text-luxury-gold/60 uppercase tracking-widest font-bold">Đang chờ xác minh...</div>
                )}
              </div>

              <div className="space-y-3">
                <button 
                  onClick={handleLogout}
                  className="w-full py-3 flex items-center justify-center gap-2 text-white/40 hover:text-red-400 transition-colors text-xs uppercase tracking-widest font-bold"
                >
                  <LogOut size={16} /> Đăng xuất
                </button>
              </div>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="w-full md:w-2/3">
            <div className="mb-10">
              <h1 className="text-4xl font-brand font-bold text-white mb-2">Trung tâm Điều khiển<span className="text-luxury-gold">.</span></h1>
              <p className="text-white/40">Chào mừng bạn trở lại, hãy quản lý các hoạt động đầu tư của bạn tại đây.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {menuItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link 
                    to={item.path}
                    className="flex items-center gap-6 p-6 glass-panel hover:border-luxury-gold/30 transition-all group"
                  >
                    <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-luxury-gold group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-bold tracking-tight">{item.label}</h3>
                      <p className="text-white/40 text-sm">{item.desc}</p>
                    </div>
                    <ChevronRight size={20} className="text-white/20 group-hover:text-luxury-gold transition-colors" />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <Link to="/wishlist" className="glass-panel p-6 bg-luxury-gold/5 border-luxury-gold/20 hover:bg-luxury-gold/10 transition-all">
                <p className="text-luxury-gold text-[10px] uppercase tracking-widest font-bold mb-1">Dự án quan tâm</p>
                <p className="text-3xl text-white font-serif">{wishlist.length}</p>
              </Link>
              <Link to="/my-properties" className="glass-panel p-6 hover:bg-white/5 transition-all">
                <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-1">Tin đã đăng</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl text-white font-serif">0</p>
                  <span className="text-[10px] text-white/20 uppercase tracking-widest">(Đang đồng bộ)</span>
                </div>
              </Link>
            </div>

            <div className="mt-12 p-8 glass-panel border-dashed border-white/10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-luxury-gold/20 rounded-full flex items-center justify-center text-luxury-gold">
                  <ShieldCheck size={20} />
                </div>
                <h4 className="text-white font-bold">Xác thực chính chủ</h4>
              </div>
              <p className="text-white/40 text-sm mb-6 leading-relaxed">
                {user.isVerified 
                  ? 'Tài khoản của bạn đã được xác thực chính chủ. Bạn nhận được các ưu đãi đặc quyền dành cho đối tác VIP.'
                  : 'Nâng cấp tài khoản của bạn bằng cách xác thực danh tính. Tài khoản có "Tích xanh" sẽ được ưu tiên hiển thị tin đăng và tăng độ tin cậy với khách hàng lên 200%.'}
              </p>
              {!user.isVerified && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleVerify}
                  disabled={user.verificationStatus === 'Pending'}
                >
                  {user.verificationStatus === 'Pending' ? 'Đang chờ duyệt...' : 'Bắt đầu xác thực'}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
