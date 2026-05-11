import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Bell } from 'lucide-react';
import { Button, cn } from '../common/Button';
import { useStore } from '../../store/useStore';
import { useToastStore } from '../common/Toast';
import { VerifiedBadge } from '../common/VerifiedBadge';
import { io } from 'socket.io-client';

export const Navbar = () => {
  const { settings, user, setUser, notifications, fetchNotifications, markAsRead, markAllAsRead } = useStore();
  const { addToast } = useToastStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchNotifications();
      
      // Real-time notifications via Socket
      const socket = io(import.meta.env.VITE_API_URL || 'http://localhost:3000');
      
      socket.emit('join_user', user.id);
      
      socket.on('new_notification', (notification) => {
        // Refresh notifications list in store
        fetchNotifications();
        
        // Show a nice toast
        addToast(notification.title, 'success');
        
        // Play a subtle sound if you like, but toast is enough for now
      });

      return () => {
        socket.disconnect();
      };
    }
  }, [user]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleNotificationClick = (n: any) => {
    markAsRead(n.id);
    if (n.link) {
      navigate(n.link);
      setIsNotificationsOpen(false);
    }
  };

  const handleMarkAllAsRead = (e: React.MouseEvent) => {
    e.stopPropagation();
    markAllAsRead();
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Trang Chủ', path: '/' },
    { name: 'Dự án', path: '/properties' },
    { name: 'Tin tức', path: '/blog' },
    { name: `Về ${settings.siteName}`, path: '/about' },
    { name: 'Liên hệ', path: '/contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-500',
        isScrolled ? 'py-4 glass-panel bg-luxury-black/80' : 'py-6 bg-transparent'
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="text-3xl font-brand font-bold text-white tracking-tighter relative z-50">
          {settings.siteName}<span className="text-luxury-gold">.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'text-sm tracking-widest uppercase transition-colors duration-300 relative group',
                location.pathname === link.path ? 'text-luxury-gold' : 'text-white/80 hover:text-white'
              )}
            >
              {link.name}
              <span className={cn(
                'absolute -bottom-1 left-0 w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full',
                location.pathname === link.path && 'w-full'
              )} />
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          {user ? (
            <>
              <Link to="/post-property">
                <Button variant="outline" size="sm">Đăng Tin</Button>
              </Link>
              
              {/* Notification Bell */}
              <div className="relative">
                <button 
                  onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                  className="p-2 text-white/60 hover:text-luxury-gold transition-colors relative"
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-luxury-gold rounded-full border border-luxury-black animate-pulse"></span>
                  )}
                </button>
                
                <AnimatePresence>
                  {isNotificationsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-4 w-80 glass-panel border border-white/10 shadow-2xl z-[100] overflow-hidden"
                    >
                      <div className="p-4 border-b border-white/5 bg-white/5 flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white">
                          Thông báo {unreadCount > 0 && `(${unreadCount})`}
                        </span>
                        <button 
                          onClick={handleMarkAllAsRead}
                          className="text-[10px] text-luxury-gold cursor-pointer hover:underline bg-transparent border-none"
                        >
                          Đánh dấu đã đọc
                        </button>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-8 text-center text-white/20 text-[10px] uppercase tracking-widest">
                            Không có thông báo nào
                          </div>
                        ) : (
                          notifications.map((n) => (
                            <div 
                              key={n.id}
                              onClick={() => handleNotificationClick(n)}
                              className={cn(
                                "p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group relative",
                                !n.isRead && "bg-white/[0.02]"
                              )}
                            >
                              {!n.isRead && (
                                <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-luxury-gold rounded-full" />
                              )}
                              <h4 className={cn(
                                "text-xs font-bold mb-1 group-hover:text-luxury-gold transition-colors",
                                n.isRead ? "text-white/60" : "text-white"
                              )}>
                                {n.title}
                              </h4>
                              <p className="text-[10px] text-white/40 leading-relaxed line-clamp-2">{n.message}</p>
                              <span className="text-[9px] text-white/20 mt-2 block">
                                {new Date(n.createdAt).toLocaleDateString('vi-VN')}
                              </span>
                            </div>
                          ))
                        )}
                      </div>
                      <div className="p-3 text-center bg-white/5 border-t border-white/5">
                        <button 
                          onClick={() => { navigate('/dashboard'); setIsNotificationsOpen(false); }}
                          className="text-[10px] text-white/40 hover:text-white cursor-pointer uppercase tracking-widest font-bold bg-transparent border-none"
                        >
                          Xem tất cả
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/dashboard" className="flex items-center gap-3 pl-4 border-l border-white/10 group">
                <img 
                  src={user.avatar || 'https://via.placeholder.com/40'} 
                  alt={user.name} 
                  className="w-8 h-8 rounded-full border border-luxury-gold/50 group-hover:border-luxury-gold transition-colors"
                />
                <span className="text-xs text-white/80 group-hover:text-white transition-colors hidden lg:block flex items-center gap-1.5">
                  {user.name}
                  {user.isVerified && <VerifiedBadge size={12} />}
                </span>
              </Link>
              <button 
                onClick={() => setUser(null)}
                className="text-[10px] uppercase tracking-widest text-white/40 hover:text-red-400 transition-colors ml-2"
              >
                Đăng xuất
              </button>
            </>
          ) : (
            <Link to="/login">
              <Button variant="outline" size="sm">Đăng Nhập</Button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white relative z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          'fixed inset-0 bg-luxury-black z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-in-out md:hidden',
          isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={cn(
              'text-2xl font-serif tracking-widest uppercase',
              location.pathname === link.path ? 'text-luxury-gold' : 'text-white'
            )}
          >
            {link.name}
          </Link>
        ))}
        <Button variant="outline" className="mt-8">Nhận Tư Vấn Ngay</Button>
      </div>
    </header>
  );
};
