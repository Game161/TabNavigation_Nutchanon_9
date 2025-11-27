export const products = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 39900,
    description: 'มาพร้อมชิป A17 Pro และกล้องที่ทรงพลังที่สุด พร้อมความสามารถในการถ่ายภาพระดับโปรที่ไม่เคยมีมาก่อน',
    image: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-15-pro-max.png',
    category: 'มือถือ',
    stock: 15,
    features: ['ชิป A17 Pro', 'กล้อง 48MP', 'ชาร์จไร้สายเร็ว', 'จอ ProMotion 120Hz']
  },
  {
    id: 2,
    name: 'MacBook Air M3',
    price: 42900,
    description: 'น้ำหนักเบา ประสิทธิภาพสูง ทำงานได้ทั้งวัน ไม่ต้องกังวลเรื่องแบตเตอรี่',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    category: 'คอมพิวเตอร์',
    stock: 8,
    features: ['ชิป M3', 'RAM 8GB', 'SSD 256GB', 'แบตเตอรี่ 18 ชม.']
  },
  {
    id: 3,
    name: 'AirPods Pro 2',
    price: 8990,
    description: 'การตัดเสียงรบกวนระดับพรีเมี่ยม เสียงคมชัด ใส่สบาย',
    image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400',
    category: 'หูฟัง',
    stock: 25,
    features: ['ANC', 'Transparency Mode', 'ชาร์จไร้สาย', 'กันน้ำ IPX4']
  },
  {
    id: 4,
    name: 'iPad Pro 12.9"',
    price: 45900,
    description: 'จอภาพ Liquid Retina XDR ชิป M2 แรงสุด เหมาะสำหรับงานสร้างสรรค์',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
    category: 'แท็บเล็ต',
    stock: 12,
    features: ['จอ 12.9"', 'ชิป M2', 'รองรับ Apple Pencil', '5G']
  },
  {
    id: 5,
    name: 'Apple Watch Series 9',
    price: 14900,
    description: 'ติดตามสุขภาพ ฟิตเนส และการแจ้งเตือนต่างๆ ได้อย่างครบครัน',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400',
    category: 'สมาร์ทวอทช์',
    stock: 20,
    features: ['GPS', 'วัดออกซิเจน', 'ECG', 'กันน้ำ 50m']
  },
  {
    id: 6,
    name: 'Magic Keyboard',
    price: 3590,
    description: 'คีย์บอร์ดไร้สาย ดีไซน์สวยงาม พิมพ์สบาย เชื่อมต่อได้หลายอุปกรณ์',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
    category: 'อุปกรณ์เสริม',
    stock: 30,
    features: ['Bluetooth', 'แบตเตอรี่ 1 เดือน', 'ชาร์จ USB-C', 'ปุ่มกดนุ่ม']
  },
  // --- สินค้าใหม่ 4 รายการ ---
  {
    id: 7,
    name: 'HomePod Mini',
    price: 3490,
    description: 'ลำโพงอัจฉริยะ ให้เสียงคุณภาพสูง พร้อมผู้ช่วย Siri ในตัว ควบคุมบ้านอัจฉริยะของคุณ',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7Qx-UcMD6evwp76wUV2ntilTzHL6X2XwTEw&s',
    category: 'ลำโพง',
    stock: 45,
    features: ['เสียง 360 องศา', 'Siri Voice Assistant', 'Intercom', 'ขนาดกะทัดรัด']
  },
  {
    id: 8,
    name: 'Apple TV 4K (3rd Gen)',
    price: 5290,
    description: 'สัมผัสประสบการณ์ความบันเทิงระดับ 4K HDR พร้อมรีโมท Siri ดีไซน์ใหม่',
    image: 'https://www.macworld.com/wp-content/uploads/2023/01/apple-tv-4k-2022-hero-1.jpeg?quality=50&strip=all',
    category: 'ความบันเทิง',
    stock: 18,
    features: ['ชิป A15 Bionic', '4K HDR', 'รองรับ Thread', 'Dolby Atmos']
  },
  {
    id: 9,
    name: 'Magic Mouse 2',
    price: 2690,
    description: 'ดีไซน์ที่สามารถชาร์จซ้ำได้ พื้นผิว Multi-Touch ช่วยให้คุณเลื่อนและปัดหน้าเว็บได้อย่างง่ายดาย',
    image: 'https://www.istudiobyspvi.com/cdn/shop/files/MMMQ3.png?v=1718101696&width=823',
    category: 'อุปกรณ์เสริม',
    stock: 50,
    features: ['Multi-Touch', 'ชาร์จซ้ำได้', 'ไร้สาย Bluetooth', 'น้ำหนักเบา']
  },
  {
    id: 10,
    name: 'Studio Display',
    price: 54900,
    description: 'จอภาพ Retina 5K ขนาด 27 นิ้ว พร้อมกล้องความละเอียด 12MP และระบบเสียง 6 ลำโพง',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5H0jh0dE69xHFyrDnq2eehKlkhITKiLsAUg&s',
    category: 'มอนิเตอร์',
    stock: 5,
    features: ['จอ 5K Retina', 'ขนาด 27 นิ้ว', 'กล้อง 12MP', 'ระบบเสียง 6 ลำโพง']
  }
];