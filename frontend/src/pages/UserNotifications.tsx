import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCircle2, AlertCircle, TrendingDown, Clock, Check } from 'lucide-react';
import { Button } from '../components/common/Button';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { Link } from 'react-router-dom';

export const UserNotifications = () => {
  const { notifications, fetchNotifications, markAsRead, markAllAsRead } = useStore();

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'PriceAlert': return <TrendingDown size={20} className="text-luxury-gold" />;
      case 'Success': return <CheckCircle2 size={20} className="text-green-500" />;
      case 'Moderation': return <AlertCircle size={20} className="text-blue-500" />;
      default: return <Bell size={20} className="text-white/40" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'PriceAlert': return 'Biến động giá';
      case 'Success': return 'Thành công';
      case 'Moderation': return 'Kiểm duyệt';
      default: return 'Thông báo';
    }
  };

  return (
    <div className="min-h-screen bg-luxury-black pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-brand font-bold text-white mb-2">Thông báo<span className="text-luxury-gold">.</span></h1>
            <p className="text-white/40">Cập nhật những tin tức mới nhất về dự án của bạn.</p>
          </div>
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            Đánh dấu đã đọc hết
          </Button>
        </div>

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {notifications.length > 0 ? (
              notifications.map((notif, i) => (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: i * 0.05 }}
                  className={`glass-panel p-6 relative group ${notif.isRead ? 'opacity-60' : 'border-l-2 border-l-luxury-gold'}`}
                >
                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                      {getIcon(notif.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/60">{getTypeLabel(notif.type)}</span>
                        <span className="text-[10px] text-white/20 flex items-center gap-1">
                          <Clock size={10} />
                          {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true, locale: vi })}
                        </span>
                      </div>
                      <h3 className="text-white font-bold mb-2">{notif.title}</h3>
                      <p className="text-white/40 text-sm mb-4 leading-relaxed">{notif.message}</p>
                      
                      {notif.link && (
                        <Link 
                          to={notif.link}
                          className="text-luxury-gold text-xs font-bold uppercase tracking-widest hover:underline inline-flex items-center gap-2"
                        >
                          Xem chi tiết <Check size={14} />
                        </Link>
                      )}
                    </div>
                    {!notif.isRead && (
                      <button
                        onClick={() => markAsRead(notif.id)}
                        className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white/5 rounded-full text-white/40 hover:text-white"
                        title="Đánh dấu đã đọc"
                      >
                        <Check size={18} />
                      </button>
                    )}
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-20 glass-panel border-dashed border-white/10">
                <Bell size={48} className="mx-auto text-white/10 mb-4" />
                <p className="text-white/20 uppercase tracking-[0.2em] font-bold text-sm">Bạn không có thông báo nào</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
