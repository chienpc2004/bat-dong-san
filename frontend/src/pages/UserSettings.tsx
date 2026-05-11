import { useState } from 'react';
import { useStore } from '../store/useStore';
import { Button } from '../components/common/Button';
import { motion } from 'framer-motion';
import { User, Lock, Camera, CheckCircle2 } from 'lucide-react';
import { useToastStore } from '../components/common/Toast';

export const UserSettings = () => {
  const { user, updateProfile, updatePassword } = useStore();
  const { addToast } = useToastStore();
  const [activeTab, setActiveTab] = useState<'profile' | 'password'>('profile');
  const [isLoading, setIsLoading] = useState(false);

  // Profile state
  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');

  // Password state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await updateProfile({ name, avatar });
      addToast('Cập nhật thông tin thành công!', 'success');
    } catch (error) {
      addToast('Cập nhật thất bại. Vui lòng thử lại.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      addToast('Mật khẩu xác nhận không khớp', 'error');
      return;
    }
    setIsLoading(true);
    try {
      await updatePassword({ oldPassword, newPassword });
      addToast('Đổi mật khẩu thành công!', 'success');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error: any) {
      addToast(error.message || 'Đổi mật khẩu thất bại.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-luxury-black pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-brand font-bold text-white mb-2">Cài đặt tài khoản<span className="text-luxury-gold">.</span></h1>
          <p className="text-white/40">Quản lý thông tin cá nhân và bảo mật tài khoản của bạn.</p>
        </div>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase transition-all ${
              activeTab === 'profile' ? 'bg-luxury-gold text-luxury-black' : 'text-white/40 hover:text-white'
            }`}
          >
            Thông tin cá nhân
          </button>
          <button
            onClick={() => setActiveTab('password')}
            className={`px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase transition-all ${
              activeTab === 'password' ? 'bg-luxury-gold text-luxury-black' : 'text-white/40 hover:text-white'
            }`}
          >
            Đổi mật khẩu
          </button>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8"
        >
          {activeTab === 'profile' ? (
            <form onSubmit={handleUpdateProfile} className="space-y-8">
              <div className="flex flex-col items-center mb-8">
                <div className="relative group cursor-pointer">
                  <img
                    src={avatar || 'https://via.placeholder.com/150'}
                    alt={name}
                    className="w-32 h-32 rounded-full border-2 border-luxury-gold p-1 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="text-white" />
                  </div>
                </div>
                <p className="text-white/20 text-[10px] uppercase tracking-widest mt-4">Nhấp để thay đổi ảnh đại diện</p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Họ và tên</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-luxury-gold outline-none transition-all"
                    placeholder="Nhập tên của bạn"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Email (Không thể thay đổi)</label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white/40 cursor-not-allowed outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white/40 text-[10px] uppercase tracking-widest font-bold">URL Ảnh đại diện</label>
                  <input
                    type="text"
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-luxury-gold outline-none transition-all"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <Button type="submit" loading={isLoading} className="w-full py-4 uppercase tracking-widest font-bold">
                Lưu thay đổi
              </Button>
            </form>
          ) : (
            <form onSubmit={handleUpdatePassword} className="space-y-6">
              <div className="space-y-2">
                <label className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Mật khẩu hiện tại</label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-luxury-gold outline-none transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Mật khẩu mới</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-luxury-gold outline-none transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Xác nhận mật khẩu mới</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-luxury-gold outline-none transition-all"
                  required
                />
              </div>

              <Button type="submit" loading={isLoading} className="w-full py-4 uppercase tracking-widest font-bold">
                Cập nhật mật khẩu
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};
