import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';
import { useStore } from '../store/useStore';
import { useToastStore } from '../components/common/Toast';
import { Button } from '../components/common/Button';
import { LogIn, Mail, Lock, User, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const setUser = useStore((state) => state.setUser);
  const { addToast } = useToastStore();
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();
      
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/profile`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (response.ok) {
          const userData = await response.json();
          setUser({ ...userData, token });
          addToast(`Chào mừng ${userData.name} quay trở lại!`, 'success');
          navigate('/');
          return;
        }
      } catch {
        // Backend không chạy — dùng thông tin Firebase
      }

      // Fallback: dùng thông tin từ Firebase
      const firebaseUser = result.user;
      setUser({
        id: firebaseUser.uid,
        email: firebaseUser.email || '',
        name: firebaseUser.displayName || 'Thành viên HomeOS',
        avatar: firebaseUser.photoURL || '',
        role: 'user',
        token,
      });
      addToast(`Chào mừng ${firebaseUser.displayName || 'bạn'} đến với HomeOS!`, 'success');
      navigate('/');
    } catch (err: any) {
      const msg = err.code === 'auth/popup-closed-by-user'
        ? 'Đăng nhập bị huỷ.'
        : err.code === 'auth/network-request-failed'
        ? 'Lỗi kết nối mạng. Vui lòng thử lại.'
        : `Đăng nhập thất bại: ${err.message}`;
      setError(msg);
      addToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      let userCredential;
      if (isLogin) {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
      }
      
      const token = await userCredential.user.getIdToken();

      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/user/profile`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const userData = await response.json();
          setUser({ ...userData, token });
          addToast(isLogin ? 'Đăng nhập thành công!' : 'Tạo tài khoản thành công!', 'success');
          navigate('/');
          return;
        }
      } catch {
        // Backend không chạy — dùng thông tin Firebase
      }

      // Fallback: dùng thông tin từ Firebase
      const firebaseUser = userCredential.user;
      setUser({
        id: firebaseUser.uid,
        email: firebaseUser.email || email,
        name: firebaseUser.displayName || name || email.split('@')[0],
        avatar: firebaseUser.photoURL || '',
        role: 'user',
        token,
      });
      addToast(isLogin ? 'Đăng nhập thành công!' : 'Tạo tài khoản thành công!', 'success');
      navigate('/');
    } catch (err: any) {
      let msg = err.message;
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') msg = 'Email hoặc mật khẩu không đúng.';
      else if (err.code === 'auth/email-already-in-use') msg = 'Email này đã được đăng ký.';
      else if (err.code === 'auth/weak-password') msg = 'Mật khẩu phải có ít nhất 6 ký tự.';
      else if (err.code === 'auth/user-not-found') msg = 'Tài khoản không tồn tại.';
      else if (err.code === 'auth/network-request-failed') msg = 'Lỗi kết nối mạng. Vui lòng thử lại.';
      else if (err.code === 'auth/too-many-requests') msg = 'Quá nhiều lần thử. Vui lòng thử lại sau.';
      setError(msg);
      addToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-luxury-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-luxury-gold/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-luxury-gold/10 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md px-8 py-12 glass-panel z-10 mx-4"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-brand font-bold text-white mb-2 tracking-tight">
            HomeOS<span className="text-luxury-gold">.</span>
          </h1>
          <p className="text-white/40 text-xs uppercase tracking-widest font-medium">Cổng thông tin VIP Member</p>
        </div>

        {/* Tab Toggle */}
        <div className="flex border-b border-white/5 mb-10">
          <button 
            type="button"
            onClick={() => { setIsLogin(true); setError(''); }}
            className={`flex-1 py-4 text-[10px] uppercase tracking-[0.2em] font-bold transition-all ${isLogin ? 'text-luxury-gold border-b-2 border-luxury-gold' : 'text-white/20 hover:text-white'}`}
          >
            Đăng nhập
          </button>
          <button 
            type="button"
            onClick={() => { setIsLogin(false); setError(''); }}
            className={`flex-1 py-4 text-[10px] uppercase tracking-[0.2em] font-bold transition-all ${!isLogin ? 'text-luxury-gold border-b-2 border-luxury-gold' : 'text-white/20 hover:text-white'}`}
          >
            Tạo tài khoản
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-luxury-gold transition-colors" size={18} />
              <input
                type="text"
                placeholder="Họ và tên"
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-luxury-gold/50 transition-all"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-luxury-gold transition-colors" size={18} />
            <input
              type="email"
              placeholder="Email"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-luxury-gold/50 transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-luxury-gold transition-colors" size={18} />
            <input
              type="password"
              placeholder="Mật khẩu"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-luxury-gold/50 transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full py-4 rounded-lg font-bold tracking-widest uppercase text-sm mt-4"
            disabled={loading}
          >
            {loading ? 'Đang xử lý...' : (isLogin ? 'Đăng Nhập' : 'Tạo Tài Khoản')}
          </Button>
        </form>

        <div className="mt-8 flex items-center gap-4 text-white/20">
          <div className="h-[1px] flex-1 bg-current" />
          <span className="text-[10px] uppercase tracking-[0.2em]">Hoặc với</span>
          <div className="h-[1px] flex-1 bg-current" />
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full mt-6 flex items-center justify-center gap-3 bg-white text-luxury-black py-3.5 rounded-lg font-bold hover:bg-white/90 transition-colors"
        >
          <Globe size={20} />
          <span>Tiếp tục với Google</span>
        </button>

        <div className="mt-8 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-white/60 hover:text-luxury-gold text-sm transition-colors"
          >
            {isLogin ? 'Chưa có tài khoản? Đăng ký ngay' : 'Đã có tài khoản? Đăng nhập'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
