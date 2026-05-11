import { useState, useEffect } from 'react';
import { 
  Search, 
  Mail, 
  Phone, 
  Calendar, 
  Trash2, 
  CheckCircle,
  Eye,
  MessageSquare,
  Filter
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { ContactDetailModal } from '../../components/admin/ContactDetailModal';
import { ContactReplyModal } from '../../components/admin/ContactReplyModal';
import { useToastStore } from '../../components/common/Toast';
import { AnimatePresence, motion } from 'framer-motion';

export const AdminContacts = () => {
  const { contacts, deleteContact, updateContactStatus, fetchContacts } = useStore();
  const { addToast } = useToastStore();
  
  useEffect(() => {
    fetchContacts();
  }, []);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'New' | 'Responded'>('All');
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isReplyOpen, setIsReplyOpen] = useState(false);
  const [viewingContact, setViewingContact] = useState<any>(null);

  const handleDelete = async (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa liên hệ này?')) {
      try {
        await deleteContact(id);
        addToast('Đã xóa liên hệ thành công.', 'success');
      } catch (error) {
        addToast('Lỗi khi xóa liên hệ.', 'error');
      }
    }
  };

  const handleStatusUpdate = async (id: string) => {
    try {
      await updateContactStatus(id, 'Responded');
      addToast('Đã cập nhật trạng thái liên hệ.', 'success');
    } catch (error) {
      addToast('Lỗi khi cập nhật trạng thái.', 'error');
    }
  };

  const filteredContacts = (contacts || []).filter(c => {
    const name = c.name || '';
    const email = c.email || '';
    const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  console.log('AdminContacts - Total contacts:', contacts?.length);
  console.log('AdminContacts - Filtered contacts:', filteredContacts.length);
  console.log('AdminContacts - Status filter:', statusFilter);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif text-white mb-2">Quản lý Liên hệ</h1>
        <p className="text-white/40 font-light">Theo dõi và phản hồi yêu cầu tư vấn từ khách hàng.</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-luxury-charcoal p-4 rounded-2xl border border-white/5 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text" 
            placeholder="Tìm theo tên, email, số điện thoại..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-luxury-gold/50 transition-colors text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={14} />
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs tracking-wider uppercase focus:outline-none text-white appearance-none cursor-pointer"
            >
              <option value="All">Tất cả</option>
              <option value="New">Mới</option>
              <option value="Responded">Đã phản hồi</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Messages */}
      <div className="grid grid-cols-1 gap-4">
        {filteredContacts.length === 0 ? (
          <div className="text-center py-20 bg-luxury-charcoal rounded-3xl border border-white/5">
            <MessageSquare size={48} className="mx-auto text-white/10 mb-4" />
            <p className="text-white/40">Không tìm thấy yêu cầu liên hệ nào.</p>
          </div>
        ) : (
          filteredContacts.map((contact) => (
            <div 
              key={contact.id}
              className={`p-6 rounded-2xl border transition-all duration-300 group ${
                contact.status === 'New' 
                  ? 'bg-luxury-gold/[0.03] border-luxury-gold/20' 
                  : 'bg-luxury-charcoal border-white/5 hover:border-white/10'
              }`}
            >
              <div className="flex flex-col lg:flex-row justify-between gap-6">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    {contact.status === 'New' && (
                      <span className="w-2 h-2 rounded-full bg-luxury-gold animate-pulse"></span>
                    )}
                    <h3 className="text-lg font-medium text-white">{contact.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      contact.status === 'New' ? 'bg-luxury-gold text-luxury-black' : 'bg-white/10 text-white/40'
                    }`}>
                      {contact.status === 'New' ? 'Mới' : 'Đã phản hồi'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-white/60">
                    <div className="flex items-center gap-2">
                      <Mail size={14} className="text-luxury-gold" />
                      {contact.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={14} className="text-luxury-gold" />
                      {contact.phone}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-luxury-gold" />
                      {new Date(contact.createdAt).toLocaleDateString('vi-VN')}
                    </div>
                  </div>

                  {contact.propertyTitle && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 text-xs text-white/80">
                      <MessageSquare size={12} className="text-luxury-gold" />
                      Quan tâm: <span className="font-medium text-luxury-gold ml-1">{contact.propertyTitle}</span>
                    </div>
                  )}

                  <p className="text-sm text-white/40 line-clamp-2 italic">
                    "{contact.message}"
                  </p>
                </div>

                <div className="flex lg:flex-col justify-end gap-2 border-t lg:border-t-0 pt-4 lg:pt-0 lg:border-l border-white/10 lg:pl-6">
                  <button 
                    onClick={() => {
                      setViewingContact(contact);
                      setIsDetailOpen(true);
                    }}
                    className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold transition-all text-white"
                  >
                    <Eye size={14} /> CHI TIẾT
                  </button>
                  {contact.status === 'New' && (
                    <>
                      <button 
                        onClick={() => {
                          setViewingContact(contact);
                          setIsReplyOpen(true);
                        }}
                        className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-luxury-gold text-luxury-black hover:bg-luxury-gold/90 rounded-xl text-xs font-bold transition-all shadow-lg shadow-luxury-gold/10"
                      >
                        <MessageSquare size={14} /> PHẢN HỒI
                      </button>
                      <button 
                        onClick={() => handleStatusUpdate(contact.id)}
                        className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white/60 rounded-xl text-xs font-bold transition-all"
                      >
                        <CheckCircle size={14} /> PHẢN HỒI XONG
                      </button>
                    </>
                  )}
                  <button 
                    onClick={() => handleDelete(contact.id)}
                    title="Xóa liên hệ"
                    className="p-2 text-white/10 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all mx-auto mt-auto"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <AnimatePresence>
        {isDetailOpen && (
          <ContactDetailModal 
            contact={viewingContact}
            onClose={() => setIsDetailOpen(false)}
          />
        )}
        {isReplyOpen && (
          <ContactReplyModal 
            contact={viewingContact}
            onClose={() => setIsReplyOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
