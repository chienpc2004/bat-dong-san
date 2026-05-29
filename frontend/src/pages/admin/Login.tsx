import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

// Tài khoản admin dự phòng từ biến môi trường (dùng khi backend offline)
const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || 'admin@homeos.vn';
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loginWithFallback = (emailInput: string) => {
    // Tạo admin session cục bộ khi backend offline
    const adminUser = {
      id: 'local-admin',
      email: emailInput,
      name: 'Admin HomeOS',
      role: 'ADMIN',
    };
    localStorage.setItem('auth_token', 'local-admin-token');
    localStorage.setItem('user_info', JSON.stringify(adminUser));
    navigate('/admin');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Thử kết nối backend trước
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000); // timeout 5s

      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      const data = await response.json();

      if (response.ok) {
        if (data.user.role !== 'ADMIN') {
          setError('Tài khoản này không có quyền Admin.');
          setIsLoading(false);
          return;
        }
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user_info', JSON.stringify(data.user));
        navigate('/admin');
        return;
      } else {
        setError(data.error || 'Email hoặc mật khẩu không đúng.');
        setIsLoading(false);
        return;
      }
    } catch {
      // Backend offline → kiểm tra credentials từ .env
    }

    // Fallback: xác thực bằng thông tin .env khi backend không chạy
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      loginWithFallback(email);
    } else {
      setError('Backend chưa chạy. Dùng tài khoản mặc định từ file .env để đăng nhập.');
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-luxury-black flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-luxury-gold/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-luxury-gold/5 rounded-full blur-[120px]"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-luxury-gold to-luxury-gold/50 p-0.5 mb-6">
            <div className="w-full h-full bg-luxury-black rounded-[14px] flex items-center justify-center">
              <ShieldCheck className="text-luxury-gold" size={32} />
            </div>
          </div>
          <h1 className="text-3xl font-serif text-white mb-2">HomeOS Admin</h1>
          <p className="text-white/40 font-light">Hệ thống quản trị bất động sản cao cấp</p>
        </div>

        <form
          onSubmit={handleLogin}
          className="bg-luxury-charcoal/50 backdrop-blur-xl border border-white/5 p-8 rounded-3xl space-y-6 shadow-2xl"
        >
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs py-3 px-4 rounded-xl text-center">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">Email quản trị</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@homeos.vn"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:border-luxury-gold/50 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">Mật khẩu</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:border-luxury-gold/50 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-white/30">
            <label className="flex items-center gap-2 cursor-pointer hover:text-white/50 transition-colors">
              <input type="checkbox" className="accent-luxury-gold" /> Ghi nhớ đăng nhập
            </label>
            <button type="button" className="hover:text-luxury-gold transition-colors">Quên mật khẩu?</button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-luxury-gold text-luxury-black rounded-xl font-bold uppercase tracking-[0.2em] shadow-[0_10px_30px_rgba(212,175,55,0.2)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? 'ĐANG XỬ LÝ...' : (
              <>
                ĐĂNG NHẬP <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <p className="text-center mt-8 text-white/20 text-xs">
          &copy; 2026 HomeOS Luxury Real Estate Management.
        </p>
      </div>
    </div>
  );
};
