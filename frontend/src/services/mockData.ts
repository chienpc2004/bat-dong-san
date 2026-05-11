import type { Property } from '../types';

export const mockProperties: Property[] = [
  // HÀ NỘI
  {
    id: 'hn-1',
    title: 'Căn Hộ Penthouse Toàn Cảnh Hồ Tây',
    price: 3500000,
    currency: 'USD',
    location: {
      address: 'Đường Xuân Diệu',
      city: 'Hà Nội',
      country: 'Vietnam',
      lat: 21.06,
      lng: 105.82
    },
    specs: {
      bedrooms: 4,
      bathrooms: 3,
      area: 450
    },
    features: [
      { icon: 'eye', label: 'View hồ', value: 'Trực diện' },
      { icon: 'maximize', label: 'Trần cao', value: '4.5m' },
      { icon: 'shield', label: 'An ninh', value: '24/7' }
    ],
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Căn Penthouse độc bản tại trung tâm Quảng An với tầm nhìn không giới hạn ra Hồ Tây. Thiết kế theo phong cách hiện đại với nội thất nhập khẩu từ Ý.',
    agent: {
      name: 'Trần Long',
      phone: '+84 988 777 666',
      email: 'long.tran@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: 'hn-2',
    title: 'Biệt Thự Đơn Lập Vinhomes Riverside',
    price: 4200000,
    currency: 'USD',
    location: {
      address: 'Khu Bằng Lăng',
      city: 'Hà Nội',
      country: 'Vietnam',
      lat: 21.04,
      lng: 105.91
    },
    specs: {
      bedrooms: 5,
      bathrooms: 4,
      area: 600
    },
    features: [
      { icon: 'waves', label: 'Sông hồ', value: 'Sau nhà' },
      { icon: 'tree', label: 'Sân vườn', value: '300m²' },
      { icon: 'car', label: 'Gara', value: '2 Ô tô' }
    ],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Biệt thự ven sông tại khu Bằng Lăng đẳng cấp nhất Vinhomes Riverside. Không gian sống yên bình, biệt lập với kênh đào uốn lượn sau nhà.',
    agent: {
      name: 'Nguyễn Mạnh',
      phone: '+84 912 000 111',
      email: 'manh.nguyen@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: 'hn-3',
    title: 'Căn Hộ Hàng Hiệu Ritz-Carlton Hàng Bài',
    price: 5500000,
    currency: 'USD',
    location: {
      address: 'Hàng Bài',
      city: 'Hà Nội',
      country: 'Vietnam',
      lat: 21.02,
      lng: 105.85
    },
    specs: {
      bedrooms: 3,
      bathrooms: 3,
      area: 280
    },
    features: [
      { icon: 'star', label: 'Thương hiệu', value: 'Ritz-Carlton' },
      { icon: 'navigation', label: 'Vị trí', value: 'Cạnh Hồ Gươm' },
      { icon: 'award', label: 'Dịch vụ', value: 'Huyền thoại' }
    ],
    images: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Dòng bất động sản hàng hiệu Ritz-Carlton đầu tiên tại Việt Nam. Vị trí kim cương cách Hồ Gươm chỉ vài bước chân.',
    agent: {
      name: 'Lê Vy',
      phone: '+84 933 555 666',
      email: 'vy.le@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },

  // TP. HỒ CHÍ MINH
  {
    id: 'hcm-1',
    title: 'Dinh Thự The Rivus Elie Saab',
    price: 15000000,
    currency: 'USD',
    location: {
      address: 'Grand Park',
      city: 'TP. Hồ Chí Minh',
      country: 'Vietnam',
      lat: 10.84,
      lng: 106.84
    },
    specs: {
      bedrooms: 6,
      bathrooms: 4,
      area: 1200
    },
    features: [
      { icon: 'star', label: 'Thương hiệu', value: 'Elie Saab' },
      { icon: 'waves', label: 'Bến du thuyền', value: 'Định danh' },
      { icon: 'heart', label: 'Hồ bơi', value: 'Nước mặn' }
    ],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Khu dinh thự nổi Haute Couture đầu tiên tại Châu Á. Mỗi căn dinh thự là một tác phẩm nghệ thuật được Elie Saab thiết kế riêng.',
    agent: {
      name: 'Nguyễn Thu',
      phone: '+84 912 345 678',
      email: 'thu.nguyen@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: 'hcm-2',
    title: 'Căn Hộ Penthouse Empire City Thủ Thiêm',
    price: 8200000,
    currency: 'USD',
    location: {
      address: 'Thủ Thiêm',
      city: 'TP. Hồ Chí Minh',
      country: 'Vietnam',
      lat: 10.77,
      lng: 106.71
    },
    specs: {
      bedrooms: 4,
      bathrooms: 3,
      area: 420
    },
    features: [
      { icon: 'eye', label: 'View sông', value: 'Trực diện Q1' },
      { icon: 'droplet', label: 'Hồ bơi', value: 'Riêng' },
      { icon: 'maximize', label: 'Ban công', value: '20m chiều dài' }
    ],
    images: [
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Căn Penthouse đắt giá nhất Thủ Thiêm với tầm nhìn triệu đô trực diện sang Quận 1. Thiết kế tối giản, sang trọng bậc nhất.',
    agent: {
      name: 'Lê Minh',
      phone: '+84 901 234 567',
      email: 'min.le@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: 'hcm-3',
    title: 'Căn Hộ Hàng Hiệu Grand Marina Saigon',
    price: 2800000,
    currency: 'USD',
    location: {
      address: 'Số 2 Tôn Đức Thắng',
      city: 'TP. Hồ Chí Minh',
      country: 'Vietnam',
      lat: 10.78,
      lng: 106.70
    },
    specs: {
      bedrooms: 3,
      bathrooms: 2,
      area: 165
    },
    features: [
      { icon: 'star', label: 'Thương hiệu', value: 'Marriott' },
      { icon: 'waves', label: 'Bến tàu', value: 'Bạch Đằng' },
      { icon: 'navigation', label: 'Trung tâm', value: 'Quận 1' }
    ],
    images: [
      'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1541123356219-284ebe98ae3b?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Dự án Branded Residences lớn nhất thế giới của Marriott International. Sống giữa biểu tượng mới của TP. Hồ Chí Minh.',
    agent: {
      name: 'Lê Minh',
      phone: '+84 901 234 567',
      email: 'min.le@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },
  {
    id: 'hcm-4',
    title: 'Biệt Thự Trên Không Serenity Sky Villas',
    price: 1800000,
    currency: 'USD',
    location: {
      address: 'Điện Biên Phủ',
      city: 'TP. Hồ Chí Minh',
      country: 'Vietnam',
      lat: 10.78,
      lng: 106.69
    },
    specs: {
      bedrooms: 3,
      bathrooms: 3,
      area: 210
    },
    features: [
      { icon: 'tree', label: 'Vườn treo', value: 'Từng căn' },
      { icon: 'droplet', label: 'Hồ bơi', value: 'Riêng' },
      { icon: 'star', label: 'Tầng', value: 'Quận 3' }
    ],
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Định nghĩa lại phong cách sống Sky Villa tại trung tâm Quận 3 cổ kính. Mỗi căn hộ là một biệt thự giữa tầng không với hồ bơi và sân vườn riêng.',
    agent: {
      name: 'Lê Minh',
      phone: '+84 901 234 567',
      email: 'min.le@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: false,
    status: 'Available'
  },

  // ĐÀ NẴNG
  {
    id: 'dn-1',
    title: 'Biệt Thự Ghềnh Đá InterContinental Đà Nẵng',
    price: 5800000,
    currency: 'USD',
    location: {
      address: 'Bán đảo Sơn Trà',
      city: 'Đà Nẵng',
      country: 'Vietnam',
      lat: 16.12,
      lng: 108.30
    },
    specs: {
      bedrooms: 3,
      bathrooms: 2,
      area: 350
    },
    features: [
      { icon: 'waves', label: 'View biển', value: '180 độ' },
      { icon: 'shield', label: 'Riêng tư', value: 'Tuyệt đối' },
      { icon: 'star', label: 'Thiết kế', value: 'Bill Bensley' }
    ],
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Kiệt tác nghỉ dưỡng của kiến trúc sư Bill Bensley tại Đà Nẵng. Biệt thự sở hữu vị trí độc tôn trên vách đá với lối xuống bãi biển riêng.',
    agent: {
      name: 'Phan Anh',
      phone: '+84 905 888 999',
      email: 'anh.phan@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },

  // NHA TRANG
  {
    id: 'nt-1',
    title: 'Dinh Thự Đảo Gran Meliá Nha Trang',
    price: 4200000,
    currency: 'USD',
    location: {
      address: 'Bãi Tiên',
      city: 'Nha Trang',
      country: 'Vietnam',
      lat: 12.29,
      lng: 109.20
    },
    specs: {
      bedrooms: 4,
      bathrooms: 3,
      area: 500
    },
    features: [
      { icon: 'waves', label: 'Sát biển', value: 'Cách 10m' },
      { icon: 'droplet', label: 'Hồ bơi', value: 'Nước khoáng' },
      { icon: 'users', label: 'Phục vụ', value: 'RedLevel' }
    ],
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1613977257363-747ba276260a?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Dinh thự xa hoa bậc nhất vịnh Nha Trang với dịch vụ RedLevel cá nhân hóa từ tập đoàn Meliá.',
    agent: {
      name: 'Lê Thảo',
      phone: '+84 909 333 222',
      email: 'thao.le@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },

  // PHÚ QUỐC
  {
    id: 'pq-1',
    title: 'Biệt Thự Mặt Biển Park Hyatt Phú Quốc',
    price: 8500000,
    currency: 'USD',
    location: {
      address: 'Bãi Trường',
      city: 'Phú Quốc',
      country: 'Vietnam',
      lat: 10.15,
      lng: 103.96
    },
    specs: {
      bedrooms: 4,
      bathrooms: 3,
      area: 600
    },
    features: [
      { icon: 'star', label: 'Thương hiệu', value: 'Park Hyatt' },
      { icon: 'sun', label: 'Hoàng hôn', value: 'Trực diện' },
      { icon: 'tree', label: 'Cảnh quan', value: 'Ruộng bậc thang' }
    ],
    images: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Khu nghỉ dưỡng Park Hyatt đầu tiên tại Việt Nam. Biệt thự mang ngôn ngữ kiến trúc làng quê Việt tinh tế trong không gian xa xỉ.',
    agent: {
      name: 'Ngô Hải',
      phone: '+84 938 123 456',
      email: 'hai.ngo@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },

  // ĐÀ LẠT
  {
    id: 'dl-1',
    title: 'Biệt Thự Cổ Ana Mandara Villas Đà Lạt',
    price: 1800000,
    currency: 'USD',
    location: {
      address: 'Lê Hồng Phong',
      city: 'Đà Lạt',
      country: 'Vietnam',
      lat: 11.94,
      lng: 108.43
    },
    specs: {
      bedrooms: 5,
      bathrooms: 3,
      area: 450
    },
    features: [
      { icon: 'award', label: 'Lịch sử', value: 'Kiến trúc Pháp' },
      { icon: 'mountain', label: 'Tầm nhìn', value: 'Đồi thông' },
      { icon: 'flame', label: 'Lò sưởi', value: 'Củi thật' }
    ],
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Sở hữu một phần lịch sử Đà Lạt với căn biệt thự Pháp cổ được trùng tu hoàn hảo. Không gian sống tĩnh lặng giữa rừng thông.',
    agent: {
      name: 'Vũ Anh',
      phone: '+84 977 444 555',
      email: 'anh.vu@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: false,
    status: 'Available'
  },

  // HỘI AN
  {
    id: 'ha-1',
    title: 'Biệt Thự Mặt Biển The Nam Hải',
    price: 6200000,
    currency: 'USD',
    location: {
      address: 'Biển Hà My',
      city: 'Hội An',
      country: 'Vietnam',
      lat: 15.91,
      lng: 108.34
    },
    specs: {
      bedrooms: 3,
      bathrooms: 2,
      area: 520
    },
    features: [
      { icon: 'star', label: 'Vận hành', value: 'Four Seasons' },
      { icon: 'droplet', label: 'Hồ bơi', value: 'Riêng' },
      { icon: 'palette', label: 'Phong thủy', value: 'Tuyệt mỹ' }
    ],
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Sống tại khu nghỉ dưỡng hàng đầu thế giới được vận hành bởi Four Seasons. Sự kết hợp hoàn mỹ giữa văn hóa Hội An và sự xa xỉ toàn cầu.',
    agent: {
      name: 'Ngô Hải',
      phone: '+84 938 123 456',
      email: 'hai.ngo@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },

  // HẢI PHÒNG
  {
    id: 'hp-1',
    title: 'Dinh Thự Paris Vinhomes Imperia Hải Phòng',
    price: 1500000,
    currency: 'USD',
    location: {
      address: 'Quận Hồng Bàng',
      city: 'Hải Phòng',
      country: 'Vietnam',
      lat: 20.87,
      lng: 106.67
    },
    specs: {
      bedrooms: 5,
      bathrooms: 3,
      area: 420
    },
    features: [
      { icon: 'layers', label: 'Kiến trúc', value: 'Tân cổ điển' },
      { icon: 'waves', label: 'Sông hồ', value: 'Kênh đào' },
      { icon: 'shield', label: 'An ninh', value: '24/7' }
    ],
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Dinh thự mang phong cách Paris hoa lệ tại trung tâm Hải Phòng. Không gian sống thượng lưu dành cho cộng đồng cư dân tinh hoa Đất Cảng.',
    agent: {
      name: 'Trần Long',
      phone: '+84 988 777 666',
      email: 'long.tran@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: false,
    status: 'Available'
  },

  // HẠ LONG
  {
    id: 'hl-1',
    title: 'Biệt Thự Mặt Biển Sun Premier Village Hạ Long',
    price: 3200000,
    currency: 'USD',
    location: {
      address: 'Bãi Cháy',
      city: 'Hạ Long',
      country: 'Vietnam',
      lat: 20.95,
      lng: 107.03
    },
    specs: {
      bedrooms: 5,
      bathrooms: 3,
      area: 480
    },
    features: [
      { icon: 'eye', label: 'Tầm nhìn', value: 'Vịnh Hạ Long' },
      { icon: 'waves', label: 'Bãi tắm', value: 'Riêng' },
      { icon: 'star', label: 'Tiện ích', value: 'Vượt trội' }
    ],
    images: [
      'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Thức dậy cùng di sản thiên nhiên thế giới. Biệt thự sát biển với thiết kế mở tối đa để ôm trọn vẻ đẹp kỳ vĩ của vịnh Hạ Long.',
    agent: {
      name: 'Nguyễn Mạnh',
      phone: '+84 912 000 111',
      email: 'manh.nguyen@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },

  // HUẾ
  {
    id: 'hue-1',
    title: 'Biệt Thự Trên Đồi Banyan Tree Lăng Cô',
    price: 2400000,
    currency: 'USD',
    location: {
      address: 'Vịnh Lăng Cô',
      city: 'Huế',
      country: 'Vietnam',
      lat: 16.27,
      lng: 108.01
    },
    specs: {
      bedrooms: 3,
      bathrooms: 2,
      area: 320
    },
    features: [
      { icon: 'mountain', label: 'Độ cao', value: '50m trên biển' },
      { icon: 'droplet', label: 'Hồ bơi', value: 'Vô cực' },
      { icon: 'star', label: 'Thương hiệu', value: 'Banyan Tree' }
    ],
    images: [
      'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Biệt thự trên đồi với tầm nhìn tuyệt mỹ ra vịnh Lăng Cô - một trong những vịnh biển đẹp nhất thế giới.',
    agent: {
      name: 'Vũ Anh',
      phone: '+84 977 444 555',
      email: 'anh.vu@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: true,
    status: 'Available'
  },

  // CẦN THƠ
  {
    id: 'ct-1',
    title: 'Biệt Thự Sân Vườn Azerai Cần Thơ',
    price: 1200000,
    currency: 'USD',
    location: {
      address: 'Cồn Ấu',
      city: 'Cần Thơ',
      country: 'Vietnam',
      lat: 10.02,
      lng: 105.79
    },
    specs: {
      bedrooms: 4,
      bathrooms: 2,
      area: 400
    },
    features: [
      { icon: 'tree', label: 'Sân vườn', value: 'Cổ thụ' },
      { icon: 'waves', label: 'Sông nước', value: 'Sông Hậu' },
      { icon: 'shield', label: 'Riêng tư', value: 'Tuyệt đối' }
    ],
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Biệt thự ẩn mình trên Cồn Ấu tách biệt với ồn ào thành thị. Kiến trúc tối giản, tinh tế mang đậm hơi thở phù sa sông Hậu.',
    agent: {
      name: 'Phan Anh',
      phone: '+84 905 888 999',
      email: 'anh.phan@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: false,
    status: 'Available'
  },

  // VŨNG TÀU
  {
    id: 'vt-1',
    title: 'Biệt Thự Trước Biển The Maris Vũng Tàu',
    price: 1900000,
    currency: 'USD',
    location: {
      address: 'Đường 3/2',
      city: 'Vũng Tàu',
      country: 'Vietnam',
      lat: 10.36,
      lng: 107.13
    },
    specs: {
      bedrooms: 4,
      bathrooms: 3,
      area: 380
    },
    features: [
      { icon: 'waves', label: 'Mặt biển', value: 'Trực diện' },
      { icon: 'star', label: 'Tiện ích', value: 'Chuẩn 5 sao' },
      { icon: 'navigation', label: 'Khoảng cách', value: '2h từ TP.HCM' }
    ],
    images: [
      'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&q=80&w=2000',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=2000',
    ],
    description: 'Biệt thự biển đẳng cấp nhất Vũng Tàu, nơi bạn có thể nghe tiếng sóng vỗ ngay bên thềm nhà. Vị trí lý tưởng cho ngôi nhà thứ hai.',
    agent: {
      name: 'Lê Thảo',
      phone: '+84 909 333 222',
      email: 'thao.le@homeos.vn',
      avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=1000'
    },
    isFeatured: false,
    status: 'Available'
  }
];

export const api = {
  getProperties: async (): Promise<Property[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(mockProperties), 800));
  },
  getPropertyById: async (id: string): Promise<Property | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProperties.find(p => p.id === id));
      }, 500);
    });
  }
};
