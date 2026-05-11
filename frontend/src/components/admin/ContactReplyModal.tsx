import { useState } from 'react';
import { X, Send, User, Mail, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { useToastStore } from '../common/Toast';

interface ContactReplyModalProps {
  contact: any;
  onClose: () => void;
}

export const ContactReplyModal = ({ contact, onClose }: ContactReplyModalProps) => {
  const { replyToContact } = useStore();
  const { addToast } = useToastStore();
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSending(true);
    try {
      await replyToContact(contact.id, message);
      addToast('Đã gửi phản hồi thành công!', 'success');
      onClose();
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Lỗi khi gửi phản hồi. Vui lòng thử lại.';
      addToast(errorMessage, 'error');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-luxury-black border border-white/10 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
          <div>
            <h2 className="text-xl font-serif text-white">Phản hồi khách hàng</h2>
            <p className="text-xs text-white/40 mt-1">Gửi phản hồi trực tiếp vào phần thông báo của khách hàng</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-full text-white/40 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Customer Info Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-luxury-gold">
                <User size={14} />
                <span className="text-xs font-bold uppercase tracking-wider">Khách hàng</span>
              </div>
              <p className="text-white font-medium">{contact.name}</p>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Mail size={14} />
                {contact.email}
              </div>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-luxury-gold">
                <MessageSquare size={14} />
                <span className="text-xs font-bold uppercase tracking-wider">Yêu cầu gốc</span>
              </div>
              <p className="text-white/60 text-sm line-clamp-2 italic">"{contact.message}"</p>
            </div>
          </div>

          {/* Reply Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-white/40 ml-1">Nội dung phản hồi</label>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Nhập nội dung tư vấn, báo giá hoặc thông tin phản hồi..."
                className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-luxury-gold/50 transition-colors resize-none text-sm leading-relaxed"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-xl text-sm font-bold text-white/60 hover:text-white hover:bg-white/5 transition-all"
              >
                Hủy bỏ
              </button>
              <button
                type="submit"
                disabled={isSending || !message.trim()}
                className="flex items-center gap-2 px-8 py-3 bg-luxury-gold hover:bg-luxury-gold/90 text-luxury-black rounded-xl text-sm font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-luxury-gold/20"
              >
                {isSending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-luxury-black/30 border-t-luxury-black rounded-full animate-spin" />
                    ĐANG GỬI...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    GỬI PHẢN HỒI
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="px-6 py-4 bg-white/[0.01] border-t border-white/5 text-[10px] text-white/20 text-center uppercase tracking-[0.2em]">
          Phản hồi sẽ hiển thị trực tiếp trong phần thông báo của khách hàng
        </div>
      </motion.div>
    </div>
  );
};
