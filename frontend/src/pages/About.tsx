import { motion } from 'framer-motion';

export const About = () => {
  return (
    <div className="bg-luxury-black min-h-screen pt-32 pb-24 text-white">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <h3 className="text-luxury-gold text-sm tracking-[0.3em] uppercase mb-6">Di Sản Của Chúng Tôi</h3>
          <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Định Nghĩa Lại Phong Cách Sống</h1>
          <p className="text-white/60 text-lg font-light leading-relaxed">
            Được thành lập dựa trên các nguyên tắc về sự độc quyền, sự tinh tế và dịch vụ hoàn hảo, LUXE đã khẳng định vị thế là đơn vị môi giới bất động sản xa xỉ hàng đầu thế giới.
          </p>
        </motion.div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[500px]"
          >
            <img 
              src="/assets/images/luxury-interior-1.jpg" 
              alt="CEO" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center px-0 md:px-12"
          >
            <h2 className="text-3xl font-serif text-luxury-gold mb-6">Chuẩn Mực Của Sự Hoàn Hảo</h2>
            <p className="text-white/70 font-light leading-relaxed mb-6">
              Các chuyên viên của chúng tôi không chỉ là người môi giới; họ là những cố vấn đáng tin cậy cho nhóm khách hàng tinh hoa nhất thế giới. Với sự thấu hiểu thị trường sâu sắc và mạng lưới toàn cầu, chúng tôi kết nối những con người xuất chúng với những bất động sản phi thường.
            </p>
            <p className="text-white/70 font-light leading-relaxed">
              Mỗi tài sản trong danh mục của chúng tôi đều được tuyển chọn kỹ lưỡng, đảm bảo đáp ứng các tiêu chuẩn khắt khe nhất về thiết kế, vị trí và phong cách sống.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/10 py-16 text-center">
          <div>
            <h4 className="text-4xl font-serif text-luxury-gold mb-2">$5B+</h4>
            <p className="text-white/50 text-xs tracking-widest uppercase">Doanh Số</p>
          </div>
          <div>
            <h4 className="text-4xl font-serif text-luxury-gold mb-2">150+</h4>
            <p className="text-white/50 text-xs tracking-widest uppercase">Chuyên Viên</p>
          </div>
          <div>
            <h4 className="text-4xl font-serif text-luxury-gold mb-2">40</h4>
            <p className="text-white/50 text-xs tracking-widest uppercase">Quốc Gia</p>
          </div>
          <div>
            <h4 className="text-4xl font-serif text-luxury-gold mb-2">25</h4>
            <p className="text-white/50 text-xs tracking-widest uppercase">Năm Kinh Nghiệm</p>
          </div>
        </div>
      </div>
    </div>
  );
};
