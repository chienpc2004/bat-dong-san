import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Users, 
  TrendingUp, 
  MessageSquare,
  ArrowUpRight,
  FileText
} from 'lucide-react';
import { useStore } from '../../store/useStore';

export const AdminDashboard = () => {
  const { properties, blogs, contacts, fetchContacts } = useStore();

  useEffect(() => {
    fetchContacts();
  }, []);

  const stats = [
    { label: 'Tổng Bất động sản', value: properties.length, icon: Home, color: 'text-blue-500' },
    { label: 'Tin tức & Bài viết', value: blogs.length, icon: FileText, color: 'text-luxury-gold' },
    { label: 'Khách hàng quan tâm', value: Array.from(new Set(contacts.map(c => c.email))).length, icon: Users, color: 'text-green-500' },
    { label: 'Liên hệ mới', value: contacts.filter(c => c.status === 'New').length, icon: MessageSquare, color: 'text-purple-500' },
  ];

  return (
    <div className="space-y-10">
      {/* Welcome Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif text-white mb-2">Chào buổi chiều, Admin</h1>
          <p className="text-white/40 font-light">Dưới đây là tóm tắt hoạt động của HomeOS trong ngày hôm nay.</p>
        </div>
        <div className="bg-luxury-charcoal px-6 py-3 rounded-2xl border border-white/5 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs font-bold tracking-widest text-white/60 uppercase">Hệ thống: Online</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-luxury-charcoal p-6 rounded-3xl border border-white/5 hover:border-luxury-gold/20 transition-all group cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <ArrowUpRight size={16} className="text-white/20 group-hover:text-luxury-gold transition-colors" />
            </div>
            <p className="text-white/40 text-xs tracking-widest uppercase mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold text-white tracking-tight">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-luxury-charcoal rounded-2xl border border-white/5 p-8">
          <h3 className="text-lg font-serif mb-6 flex items-center gap-2 text-white">
            Dự án mới cập nhật
          </h3>
          <div className="space-y-4">
            {properties.slice(0, 5).map((prop) => (
              <div key={prop.id} className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-luxury-black">
                  <img src={prop.images?.[0]} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-white">{prop.title}</h4>
                  <p className="text-xs text-white/40">{prop.location?.city} • ${prop.price.toLocaleString()}</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-wider">
                  {prop.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-luxury-gold rounded-2xl p-8 text-luxury-black">
            <h3 className="text-lg font-bold mb-4">Mẹo quản trị</h3>
            <p className="text-sm leading-relaxed mb-6 font-medium">
              Cập nhật hình ảnh chất lượng cao và đầy đủ tiện ích sẽ giúp tăng tỷ lệ khách hàng quan tâm lên đến 40%.
            </p>
            <button className="w-full py-3 bg-luxury-black text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-luxury-charcoal transition-colors">
              Xem hướng dẫn
            </button>
          </div>

          <div className="bg-luxury-charcoal rounded-2xl border border-white/5 p-8">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6">Lối tắt</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-sm flex items-center justify-between group">
                <span>Đăng tin mới</span>
                <TrendingUp size={16} className="text-luxury-gold opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-sm flex items-center justify-between group">
                <span>Cài đặt hệ thống</span>
                <TrendingUp size={16} className="text-luxury-gold opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
