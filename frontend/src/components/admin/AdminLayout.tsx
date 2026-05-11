import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Home, 
  Users, 
  Settings, 
  LogOut,
  ChevronRight,
  ExternalLink,
  FileText,
  CheckCircle
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const userInfo = JSON.parse(localStorage.getItem('user_info') || '{}');
    
    if (!token || userInfo.role !== 'ADMIN') {
      console.log('Unauthorized access to admin panel');
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_info');
    navigate('/admin/login');
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Tổng quan', path: '/admin' },
    { icon: Home, label: 'Bất động sản', path: '/admin/properties' },
    { icon: CheckCircle, label: 'Duyệt tin', path: '/admin/moderation' },
    { icon: FileText, label: 'Tin tức', path: '/admin/blog' },
    { icon: Users, label: 'Khách hàng', path: '/admin/contacts' },
    { icon: Settings, label: 'Cài đặt', path: '/admin/settings' },
  ];

  return (
    <div className="flex h-screen bg-luxury-black font-sans text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 flex flex-col">
        <div className="p-8">
          <Link to="/" className="text-2xl font-brand font-bold tracking-tighter">
            HomeOS<span className="text-luxury-gold">.</span>
            <span className="block text-[10px] text-white/40 tracking-[0.3em] uppercase mt-1">Admin Panel</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    location.pathname === item.path
                      ? 'bg-luxury-gold text-luxury-black font-medium shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                      : 'text-white/50 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon size={20} />
                  <span className="text-sm tracking-wide">{item.label}</span>
                  {location.pathname === item.path && <ChevronRight size={14} className="ml-auto" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-6 border-t border-white/10 space-y-4">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-xs tracking-wider"
          >
            <ExternalLink size={14} />
            XEM TRANG CHỦ
          </Link>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-500/60 hover:text-red-500 transition-colors text-xs tracking-wider uppercase"
          >
            <LogOut size={14} />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-10 bg-luxury-black/50 backdrop-blur-md">
          <h2 className="text-lg font-medium text-white/90">
            {menuItems.find(item => item.path === location.pathname)?.label || 'Quản trị'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">{JSON.parse(localStorage.getItem('user_info') || '{}').name || 'Quản trị viên'}</p>
              <p className="text-[10px] text-white/40 tracking-wider uppercase">{JSON.parse(localStorage.getItem('user_info') || '{}').role || 'ADMIN'}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-luxury-gold flex items-center justify-center text-luxury-black font-bold overflow-hidden">
              {JSON.parse(localStorage.getItem('user_info') || '{}').avatar ? (
                <img src={JSON.parse(localStorage.getItem('user_info') || '{}').avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                (JSON.parse(localStorage.getItem('user_info') || '{}').name?.[0] || 'A').toUpperCase()
              )}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <section className="flex-1 overflow-y-auto p-10 bg-[#0f0f0f]">
          <Outlet />
        </section>
      </main>
    </div>
  );
};
