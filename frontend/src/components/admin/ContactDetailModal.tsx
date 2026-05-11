import { X, Mail, Phone, Calendar, MessageSquare, User, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ContactDetailModalProps {
  contact: any | null;
  onClose: () => void;
}

export const ContactDetailModal = ({ contact, onClose }: ContactDetailModalProps) => {
  if (!contact) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-luxury-black/90 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-luxury-charcoal rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/[0.02]">
            <div>
              <h2 className="text-xl font-serif text-white mb-1">Chi Tiết Yêu Cầu</h2>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">ID: {contact.id}</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-8 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-luxury-gold/10 flex items-center justify-center border border-luxury-gold/20">
                <User size={32} className="text-luxury-gold" />
              </div>
              <div>
                <h3 className="text-2xl font-serif text-white">{contact.name}</h3>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  contact.status === 'New' ? 'bg-luxury-gold text-luxury-black' : 'bg-white/10 text-white/40'
                }`}>
                  {contact.status === 'New' ? 'Yêu cầu mới' : 'Đã phản hồi'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/40 uppercase tracking-widest flex items-center gap-2">
                  <Mail size={10} /> Email
                </div>
                <div className="text-white font-medium">{contact.email}</div>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/40 uppercase tracking-widest flex items-center gap-2">
                  <Phone size={10} /> Số điện thoại
                </div>
                <div className="text-white font-medium">{contact.phone}</div>
              </div>
            </div>

            {contact.propertyTitle && (
              <div className="p-4 bg-luxury-gold/5 rounded-xl border border-luxury-gold/10 space-y-1">
                <div className="text-[10px] text-luxury-gold uppercase tracking-widest flex items-center gap-2">
                  <MessageSquare size={10} /> Dự án quan tâm
                </div>
                <div className="text-white font-medium">{contact.propertyTitle}</div>
              </div>
            )}

            <div className="space-y-3">
              <div className="text-[10px] text-white/40 uppercase tracking-widest">Nội dung tin nhắn</div>
              <div className="p-6 bg-luxury-black/40 rounded-2xl border border-white/5 text-white/80 leading-relaxed italic">
                "{contact.message}"
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-white/20">
              <Calendar size={14} /> Gửi ngày: {new Date(contact.createdAt).toLocaleString('vi-VN')}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-white/5 bg-white/[0.02] flex justify-end gap-3">
            <button 
              onClick={onClose}
              className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-bold transition-all"
            >
              Đóng
            </button>
          </div>
        </motion.div>
      </div>
  );
};
