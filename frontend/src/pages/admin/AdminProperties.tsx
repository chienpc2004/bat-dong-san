import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Eye,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { PropertyForm } from '../../components/admin/PropertyForm';
import { PropertyDetailModal } from '../../components/admin/PropertyDetailModal';
import { AnimatePresence } from 'framer-motion';
import type { Property } from '../../types';

export const AdminProperties = () => {
  const navigate = useNavigate();
  const { properties, deleteProperty, addProperty, updateProperty } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | undefined>(undefined);
  const [viewingProperty, setViewingProperty] = useState<Property | null>(null);

  const handleAdd = () => {
    setEditingProperty(undefined);
    setIsFormOpen(true);
  };

  const handleView = (property: Property) => {
    setViewingProperty(property);
    setIsDetailOpen(true);
  };

  const handleEdit = (property: Property) => {
    setEditingProperty(property);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bất động sản này?')) {
      try {
        await deleteProperty(id);
        alert('Đã xóa thành công.');
      } catch (error) {
        alert('Lỗi khi xóa bất động sản.');
      }
    }
  };

  const handleSubmit = async (data: any) => {
    try {
      if (editingProperty) {
        await updateProperty(editingProperty.id, data);
      } else {
        await addProperty(data);
      }
      setIsFormOpen(false);
    } catch (error) {
      alert('Có lỗi xảy ra khi lưu dữ liệu.');
    }
  };

  const filteredProperties = properties.filter(p => 
    (p.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.location?.city || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif text-white mb-2">Quản lý Bất động sản</h1>
          <p className="text-white/40 font-light">Danh sách các dự án và căn hộ đang được niêm yết trên hệ thống.</p>
        </div>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 px-6 py-3 bg-luxury-gold text-luxury-black rounded-xl text-sm font-bold shadow-[0_10px_20px_rgba(212,175,55,0.2)] hover:scale-105 transition-transform"
        >
          <Plus size={18} />
          THÊM DỰ ÁN MỚI
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-luxury-charcoal p-4 rounded-2xl border border-white/5 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text" 
            placeholder="Tìm kiếm theo tên dự án, khu vực..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-luxury-gold/50 transition-colors text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs tracking-wider uppercase focus:outline-none flex-1 md:flex-none text-white">
            <option>Tất cả trạng thái</option>
            <option>Đang mở bán</option>
            <option>Đã bán</option>
          </select>
          <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-white/40 hover:text-white transition-colors">
            <ArrowUpDown size={18} />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-luxury-charcoal rounded-3xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5">
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-white/40">Bất động sản</th>
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-white/40">Khu vực</th>
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-white/40">Giá trị</th>
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-white/40">Trạng thái</th>
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-white/40 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredProperties.map((prop) => (
                <tr key={prop.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-luxury-black shrink-0 border border-white/10">
                        <img src={prop.images?.[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white group-hover:text-luxury-gold transition-colors">{prop.title}</div>
                        <div className="text-[10px] text-white/20 uppercase tracking-tighter">{prop.specs?.area || 0} m² • {prop.specs?.bedrooms || 0} PN • {prop.specs?.bathrooms || 0} WC</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-white/60">{prop.location.city}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-serif text-luxury-gold">${prop.price.toLocaleString()}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      prop.status === 'Available' ? 'bg-green-500/10 text-green-500' : 'bg-white/10 text-white/40'
                    }`}>
                      {prop.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleView(prop)}
                        className="p-2 text-white/20 hover:text-white transition-colors"
                      >
                        <Eye size={18} />
                      </button>
                      <button 
                        onClick={() => handleEdit(prop)}
                        className="p-2 text-white/20 hover:text-luxury-gold transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(prop.id)}
                        className="p-2 text-white/20 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-6 border-t border-white/5 flex justify-between items-center">
          <p className="text-xs text-white/20">Hiển thị {filteredProperties.length} dự án</p>
          <div className="flex gap-2">
            <button className="p-2 bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors disabled:opacity-20" disabled>
              <ChevronLeft size={16} />
            </button>
            <button className="p-2 bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {isFormOpen && (
        <PropertyForm 
          initialData={editingProperty}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleSubmit}
        />
      )}

      <AnimatePresence>
        {isDetailOpen && (
          <PropertyDetailModal 
            property={viewingProperty}
            onClose={() => setIsDetailOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
