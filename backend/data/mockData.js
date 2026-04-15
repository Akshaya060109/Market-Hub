/**
 * Mock data for MarketHub - Products, Prices, PriceHistory, Reviews
 * Product IDs are 24-char hex strings (valid MongoDB ObjectId format)
 */

const products = [
  // ── TELEVISIONS ──────────────────────────────────────
  {
    _id: '660100000000000000000001',
    name: 'Samsung 32 Inch Smart TV',
    brand: 'Samsung',
    category: 'Television',
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400',
    description: 'A stunning 32-inch Full HD Smart TV with built-in Wi-Fi and multiple streaming apps including Netflix, Prime Video, and YouTube.',
    specifications: { 'Screen Size': '32 inches', 'Resolution': '1920 x 1080 (Full HD)', 'Smart TV': 'Yes', 'Refresh Rate': '60Hz', 'HDMI Ports': '2', 'USB Ports': '1', 'OS': 'Tizen' },
    tags: ['television', 'smart tv', 'samsung', '32 inch', 'full hd', 'LED'],
  },
  {
    _id: '660100000000000000000004',
    name: 'LG 43 Inch 4K UHD TV',
    brand: 'LG',
    category: 'Television',
    image: 'https://images.unsplash.com/photo-1571415060716-baff5f717c37?w=400',
    description: 'LG 43-inch 4K UHD Smart TV with Dolby Vision, HDR10 Pro support, and the award-winning webOS interface.',
    specifications: { 'Screen Size': '43 inches', 'Resolution': '3840 x 2160 (4K)', 'Smart TV': 'Yes', 'Refresh Rate': '60Hz', 'HDMI Ports': '3', 'USB Ports': '2', 'OS': 'webOS' },
    tags: ['television', 'lg', '4k', '43 inch', 'uhd', 'dolby vision'],
  },

  // ── SMARTPHONES ───────────────────────────────────────
  {
    _id: '660100000000000000000003',
    name: 'Apple iPhone 15 Pro',
    brand: 'Apple',
    category: 'Smartphone',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400',
    description: 'Apple iPhone 15 Pro with A17 Pro chip, titanium design, and 48MP camera system. The most powerful iPhone ever made.',
    specifications: { 'Display': '6.1 inch Super Retina XDR', 'Processor': 'A17 Pro', 'RAM': '8GB', 'Storage': '128GB', 'Camera': '48MP Main + 12MP Ultra Wide', 'Battery': '3274 mAh', 'OS': 'iOS 17' },
    tags: ['iphone', 'apple', 'smartphone', '5g', 'pro', '15'],
  },
  {
    _id: '660100000000000000000006',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'Smartphone',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400',
    description: 'Samsung Galaxy S24 Ultra with 200MP camera, built-in S Pen, and Galaxy AI-powered features for unmatched productivity.',
    specifications: { 'Display': '6.8 inch Dynamic AMOLED 2X', 'Processor': 'Snapdragon 8 Gen 3', 'RAM': '12GB', 'Storage': '256GB', 'Camera': '200MP Main', 'Battery': '5000 mAh', 'OS': 'Android 14' },
    tags: ['samsung', 'galaxy', 's24', 'ultra', 'smartphone', '5g', 's-pen'],
  },
  {
    _id: '660100000000000000000007',
    name: 'OnePlus 12',
    brand: 'OnePlus',
    category: 'Smartphone',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
    description: 'OnePlus 12 with Snapdragon 8 Gen 3, Hasselblad-tuned cameras, and 100W SUPERVOOC charging. Speed at its finest.',
    specifications: { 'Display': '6.82 inch LTPO AMOLED', 'Processor': 'Snapdragon 8 Gen 3', 'RAM': '12GB', 'Storage': '256GB', 'Camera': '50MP + 64MP + 48MP', 'Battery': '5400 mAh', 'OS': 'OxygenOS 14' },
    tags: ['oneplus', 'smartphone', '5g', 'snapdragon', 'hasselblad', '12'],
  },

  // ── LAPTOPS ───────────────────────────────────────────
  {
    _id: '660100000000000000000005',
    name: 'Dell XPS 15 Laptop',
    brand: 'Dell',
    category: 'Laptop',
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400',
    description: 'Dell XPS 15 with Intel Core i7, 16GB RAM, and a stunning 15.6" OLED display. The ultimate laptop for creators.',
    specifications: { 'Processor': 'Intel Core i7-13700H', 'RAM': '16GB DDR5', 'Storage': '512GB NVMe SSD', 'Display': '15.6 inch OLED', 'GPU': 'NVIDIA RTX 4060', 'Battery': '86Whr', 'OS': 'Windows 11' },
    tags: ['laptop', 'dell', 'xps', 'i7', 'oled', 'gaming'],
  },
  {
    _id: '660100000000000000000008',
    name: 'Apple MacBook Air M3',
    brand: 'Apple',
    category: 'Laptop',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    description: 'MacBook Air with M3 chip — incredibly thin, impossibly fast. Up to 18 hours battery life with completely silent operation.',
    specifications: { 'Processor': 'Apple M3', 'RAM': '8GB Unified', 'Storage': '256GB SSD', 'Display': '13.6 inch Liquid Retina', 'GPU': '10-core GPU', 'Battery': '52.6Whr (18hrs)', 'OS': 'macOS Sonoma' },
    tags: ['macbook', 'apple', 'laptop', 'm3', 'air', 'ultrabook'],
  },

  // ── HEADPHONES ────────────────────────────────────────
  {
    _id: '660100000000000000000002',
    name: 'Sony WH-1000XM5 Headphones',
    brand: 'Sony',
    category: 'Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    description: 'Industry-leading noise canceling wireless headphones with 30-hour battery life and crystal-clear hands-free calling.',
    specifications: { 'Type': 'Over-ear', 'Connectivity': 'Bluetooth 5.2', 'Battery Life': '30 hours', 'Noise Cancellation': 'Yes', 'Weight': '250g', 'Driver Size': '30mm' },
    tags: ['headphones', 'sony', 'noise cancelling', 'wireless', 'bluetooth'],
  },
  {
    _id: '660100000000000000000009',
    name: 'Bose QuietComfort 45',
    brand: 'Bose',
    category: 'Headphones',
    image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=400',
    description: 'Bose QuietComfort 45 with legendary comfort, world-class noise cancellation, and up to 24 hours battery life.',
    specifications: { 'Type': 'Over-ear', 'Connectivity': 'Bluetooth 5.1', 'Battery Life': '24 hours', 'Noise Cancellation': 'Yes (Hybrid)', 'Weight': '238g', 'Driver Size': '40mm' },
    tags: ['headphones', 'bose', 'noise cancelling', 'wireless', 'quietcomfort'],
  },

  // ── CAMERAS ───────────────────────────────────────────
  {
    _id: '66010000000000000000000a',
    name: 'Sony Alpha A7 IV Mirrorless',
    brand: 'Sony',
    category: 'Camera',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400',
    description: 'Sony A7 IV full-frame mirrorless camera with 33MP BSI-CMOS sensor, 4K 60fps video, and real-time eye AF tracking.',
    specifications: { 'Sensor': '33MP Full-frame BSI-CMOS', 'ISO Range': '50-204800', 'Video': '4K 60fps', 'AF Points': '759-point phase-detect', 'Battery Life': '580 shots', 'Weight': '658g', 'Connectivity': 'Wi-Fi, Bluetooth, USB-C' },
    tags: ['camera', 'sony', 'mirrorless', 'full frame', 'a7iv', 'photography'],
  },
];

/** Generate realistic price history for the past 6 months (weekly data points) */
const generatePriceHistory = (productId, platform, basePrice) => {
  const history = [];
  const now = new Date();
  for (let i = 180; i >= 0; i -= 7) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const fluctuation = (Math.random() - 0.4) * basePrice * 0.08; // ±8%
    const price = Math.round((basePrice + fluctuation) / 10) * 10;
    history.push({ productId, platform, price, date: new Date(date) });
  }
  return history;
};

const prices = [
  // Samsung 32 Inch TV
  { productId: '660100000000000000000001', platform: 'Amazon',           price: 18999, originalPrice: 24999, discount: 24, url: '#', inStock: true,  deliveryDays: 2, rating: 4.3, reviewCount: 12450 },
  { productId: '660100000000000000000001', platform: 'Flipkart',         price: 17999, originalPrice: 23999, discount: 25, url: '#', inStock: true,  deliveryDays: 3, rating: 4.2, reviewCount: 9870  },
  { productId: '660100000000000000000001', platform: 'Croma',            price: 19990, originalPrice: 24990, discount: 20, url: '#', inStock: true,  deliveryDays: 5, rating: 4.1, reviewCount: 3200  },
  { productId: '660100000000000000000001', platform: 'Reliance Digital', price: 20499, originalPrice: 24999, discount: 18, url: '#', inStock: false, deliveryDays: 4, rating: 4.0, reviewCount: 1800  },
  // Sony WH-1000XM5
  { productId: '660100000000000000000002', platform: 'Amazon',           price: 24990, originalPrice: 34990, discount: 29, url: '#', inStock: true,  deliveryDays: 1, rating: 4.6, reviewCount: 34200 },
  { productId: '660100000000000000000002', platform: 'Flipkart',         price: 25999, originalPrice: 34990, discount: 26, url: '#', inStock: true,  deliveryDays: 2, rating: 4.5, reviewCount: 21000 },
  { productId: '660100000000000000000002', platform: 'Croma',            price: 26990, originalPrice: 34990, discount: 23, url: '#', inStock: true,  deliveryDays: 6, rating: 4.4, reviewCount: 5600  },
  { productId: '660100000000000000000002', platform: 'Vijay Sales',      price: 27490, originalPrice: 34990, discount: 21, url: '#', inStock: true,  deliveryDays: 4, rating: 4.3, reviewCount: 2100  },
  // Apple iPhone 15 Pro
  { productId: '660100000000000000000003', platform: 'Amazon',           price: 119900, originalPrice: 134900, discount: 11, url: '#', inStock: true,  deliveryDays: 1, rating: 4.7, reviewCount: 56000 },
  { productId: '660100000000000000000003', platform: 'Flipkart',         price: 117999, originalPrice: 134900, discount: 13, url: '#', inStock: true,  deliveryDays: 2, rating: 4.6, reviewCount: 41000 },
  { productId: '660100000000000000000003', platform: 'Apple Store',      price: 134900, originalPrice: 134900, discount:  0, url: '#', inStock: true,  deliveryDays: 3, rating: 4.8, reviewCount: 89000 },
  { productId: '660100000000000000000003', platform: 'Croma',            price: 121990, originalPrice: 134900, discount: 10, url: '#', inStock: false, deliveryDays: 5, rating: 4.5, reviewCount: 12000 },
  // LG 43 4K TV
  { productId: '660100000000000000000004', platform: 'Amazon',           price: 32999, originalPrice: 44990, discount: 27, url: '#', inStock: true,  deliveryDays: 3, rating: 4.4, reviewCount: 8700 },
  { productId: '660100000000000000000004', platform: 'Flipkart',         price: 31490, originalPrice: 44990, discount: 30, url: '#', inStock: true,  deliveryDays: 4, rating: 4.3, reviewCount: 6200 },
  { productId: '660100000000000000000004', platform: 'Croma',            price: 34990, originalPrice: 44990, discount: 22, url: '#', inStock: true,  deliveryDays: 5, rating: 4.2, reviewCount: 2900 },
  { productId: '660100000000000000000004', platform: 'Reliance Digital', price: 33490, originalPrice: 44990, discount: 26, url: '#', inStock: true,  deliveryDays: 4, rating: 4.1, reviewCount: 1500 },
  // Dell XPS 15
  { productId: '660100000000000000000005', platform: 'Amazon',           price: 139990, originalPrice: 164990, discount: 15, url: '#', inStock: true,  deliveryDays: 2, rating: 4.5, reviewCount: 4500  },
  { productId: '660100000000000000000005', platform: 'Flipkart',         price: 135999, originalPrice: 164990, discount: 18, url: '#', inStock: true,  deliveryDays: 3, rating: 4.4, reviewCount: 3100  },
  { productId: '660100000000000000000005', platform: 'Dell Store',       price: 164990, originalPrice: 164990, discount:  0, url: '#', inStock: true,  deliveryDays: 5, rating: 4.6, reviewCount: 11000 },
  { productId: '660100000000000000000005', platform: 'Croma',            price: 142990, originalPrice: 164990, discount: 13, url: '#', inStock: false, deliveryDays: 7, rating: 4.3, reviewCount: 1200  },
  // Samsung Galaxy S24 Ultra
  { productId: '660100000000000000000006', platform: 'Amazon',           price: 109999, originalPrice: 124999, discount: 12, url: '#', inStock: true, deliveryDays: 1, rating: 4.6, reviewCount: 29000 },
  { productId: '660100000000000000000006', platform: 'Flipkart',         price: 107999, originalPrice: 124999, discount: 14, url: '#', inStock: true, deliveryDays: 2, rating: 4.5, reviewCount: 22000 },
  { productId: '660100000000000000000006', platform: 'Samsung Store',    price: 124999, originalPrice: 124999, discount:  0, url: '#', inStock: true, deliveryDays: 3, rating: 4.7, reviewCount: 45000 },
  { productId: '660100000000000000000006', platform: 'Croma',            price: 112990, originalPrice: 124999, discount: 10, url: '#', inStock: true, deliveryDays: 5, rating: 4.4, reviewCount: 8900  },
  // OnePlus 12
  { productId: '660100000000000000000007', platform: 'Amazon',           price: 64999, originalPrice: 69999, discount:  7, url: '#', inStock: true,  deliveryDays: 1, rating: 4.4, reviewCount: 18200 },
  { productId: '660100000000000000000007', platform: 'Flipkart',         price: 62999, originalPrice: 69999, discount: 10, url: '#', inStock: true,  deliveryDays: 2, rating: 4.3, reviewCount: 24500 },
  { productId: '660100000000000000000007', platform: 'OnePlus Store',    price: 69999, originalPrice: 69999, discount:  0, url: '#', inStock: true,  deliveryDays: 4, rating: 4.5, reviewCount: 9800  },
  { productId: '660100000000000000000007', platform: 'Croma',            price: 65999, originalPrice: 69999, discount:  6, url: '#', inStock: false, deliveryDays: 6, rating: 4.2, reviewCount: 3200  },
  // Apple MacBook Air M3
  { productId: '660100000000000000000008', platform: 'Amazon',           price: 114900, originalPrice: 119900, discount:  4, url: '#', inStock: true,  deliveryDays: 2, rating: 4.8, reviewCount: 21000 },
  { productId: '660100000000000000000008', platform: 'Flipkart',         price: 112999, originalPrice: 119900, discount:  6, url: '#', inStock: true,  deliveryDays: 3, rating: 4.7, reviewCount: 14500 },
  { productId: '660100000000000000000008', platform: 'Apple Store',      price: 119900, originalPrice: 119900, discount:  0, url: '#', inStock: true,  deliveryDays: 4, rating: 4.9, reviewCount: 56000 },
  { productId: '660100000000000000000008', platform: 'Vijay Sales',      price: 116990, originalPrice: 119900, discount:  2, url: '#', inStock: true,  deliveryDays: 5, rating: 4.6, reviewCount: 4200  },
  // Bose QuietComfort 45
  { productId: '660100000000000000000009', platform: 'Amazon',           price: 24990, originalPrice: 35900, discount: 30, url: '#', inStock: true,  deliveryDays: 1, rating: 4.5, reviewCount: 28700 },
  { productId: '660100000000000000000009', platform: 'Flipkart',         price: 25900, originalPrice: 35900, discount: 28, url: '#', inStock: true,  deliveryDays: 2, rating: 4.4, reviewCount: 16200 },
  { productId: '660100000000000000000009', platform: 'Croma',            price: 27990, originalPrice: 35900, discount: 22, url: '#', inStock: true,  deliveryDays: 5, rating: 4.3, reviewCount: 6500  },
  { productId: '660100000000000000000009', platform: 'Vijay Sales',      price: 26490, originalPrice: 35900, discount: 26, url: '#', inStock: false, deliveryDays: 4, rating: 4.2, reviewCount: 2800  },
  // Sony Alpha A7 IV
  { productId: '66010000000000000000000a', platform: 'Amazon',           price: 229990, originalPrice: 274990, discount: 16, url: '#', inStock: true,  deliveryDays: 2, rating: 4.7, reviewCount: 5600 },
  { productId: '66010000000000000000000a', platform: 'Flipkart',         price: 224999, originalPrice: 274990, discount: 18, url: '#', inStock: true,  deliveryDays: 3, rating: 4.6, reviewCount: 3200 },
  { productId: '66010000000000000000000a', platform: 'Croma',            price: 239990, originalPrice: 274990, discount: 13, url: '#', inStock: true,  deliveryDays: 6, rating: 4.5, reviewCount: 2100 },
  { productId: '66010000000000000000000a', platform: 'Vijay Sales',      price: 234990, originalPrice: 274990, discount: 15, url: '#', inStock: false, deliveryDays: 5, rating: 4.4, reviewCount: 890  },
];

const reviews = [
  { productId: '660100000000000000000001', platform: 'Amazon',   rating: 4.3, reviewCount: 12450, pros: ['Crisp picture quality', 'Easy setup', 'Good smart features', 'Value for money'],          cons: ['Average sound quality', 'Remote could be better', 'Limited apps'],                      summary: 'A solid budget smart TV with great picture quality for the price.'                       },
  { productId: '660100000000000000000001', platform: 'Flipkart', rating: 4.2, reviewCount: 9870,  pros: ['Good display', 'Responsive UI', 'Slim design'],                                           cons: ['Sound needs external speakers', 'Wi-Fi range could be better'],                         summary: 'Popular choice for those seeking a reliable everyday TV.'                                },
  { productId: '660100000000000000000002', platform: 'Amazon',   rating: 4.6, reviewCount: 34200, pros: ['Best-in-class ANC', 'Exceptional audio quality', 'Long battery life', 'Comfortable'],    cons: ['Premium price', 'Call quality could be better', 'No IP rating'],                        summary: 'The gold standard for noise-cancelling headphones. Worth every rupee.'                   },
  { productId: '660100000000000000000002', platform: 'Flipkart', rating: 4.5, reviewCount: 21000, pros: ['Great noise cancellation', 'Comfortable fit', 'Excellent music quality'],                 cons: ['Expensive', 'Case is bulky'],                                                             summary: 'Highly recommended for audiophiles and frequent travelers.'                              },
  { productId: '660100000000000000000003', platform: 'Amazon',   rating: 4.7, reviewCount: 56000, pros: ['Powerful A17 Pro chip', 'Excellent camera system', 'Premium build', 'USB-C', 'ProMotion'], cons: ['Very expensive', 'No charger in box', 'Heavy'],                                       summary: 'The best iPhone ever made, with outstanding performance and camera capabilities.'         },
  { productId: '660100000000000000000003', platform: 'Flipkart', rating: 4.6, reviewCount: 41000, pros: ['Titanium design', 'Amazing cameras', 'Fast performance'],                                 cons: ['High price', 'Battery life average'],                                                     summary: 'A premium smartphone experience, but comes at a premium price.'                          },
  { productId: '660100000000000000000004', platform: 'Amazon',   rating: 4.4, reviewCount: 8700,  pros: ['Excellent 4K picture', 'Great webOS interface', 'Dolby Vision support', 'HDMI ports'],   cons: ['Stand takes time to assemble', 'Sound is just average'],                                 summary: 'Great 4K TV with excellent picture quality and smart features.'                           },
  { productId: '660100000000000000000004', platform: 'Flipkart', rating: 4.3, reviewCount: 6200,  pros: ['4K HDR quality', 'webOS is smooth', 'Good value'],                                        cons: ['Remote app glitchy', 'Sound needs soundbar'],                                             summary: 'Solid 4K TV for home entertainment.'                                                     },
  { productId: '660100000000000000000005', platform: 'Amazon',   rating: 4.5, reviewCount: 4500,  pros: ['Stunning OLED display', 'Powerful performance', 'Premium build', 'Great keyboard'],       cons: ['Very expensive', 'Runs hot under load', 'Limited ports'],                                summary: 'A premium laptop for professionals who want the best display and performance.'             },
  { productId: '660100000000000000000005', platform: 'Flipkart', rating: 4.4, reviewCount: 3100,  pros: ['Beautiful display', 'Fast SSD', 'Slim design'],                                           cons: ['Price is high', 'Fan noise under load'],                                                 summary: 'Best-in-class laptop for creative professionals.'                                         },
  { productId: '660100000000000000000006', platform: 'Amazon',   rating: 4.6, reviewCount: 29000, pros: ['200MP camera', 'S Pen included', 'AI features', 'Long battery life', 'Bright display'],  cons: ['Very expensive', 'Heavy device', 'S Pen slot design'],                                   summary: 'The ultimate Android flagship. Unmatched camera and productivity features.'               },
  { productId: '660100000000000000000006', platform: 'Flipkart', rating: 4.5, reviewCount: 22000, pros: ['Best Android camera', 'S Pen productivity', 'Powerful chip'],                             cons: ['Premium pricing', 'Large form factor'],                                                  summary: 'Best Samsung phone to date, offering unrivaled versatility.'                             },
  { productId: '660100000000000000000007', platform: 'Amazon',   rating: 4.4, reviewCount: 18200, pros: ['Blazing fast performance', 'Hasselblad cameras', '100W fast charging', 'Smooth display'], cons: ['Limited software support history', 'Average standby battery'],                           summary: 'The best value Android flagship. Incredible speed at a reasonable price.'                 },
  { productId: '660100000000000000000007', platform: 'Flipkart', rating: 4.3, reviewCount: 24500, pros: ['Very fast processor', 'Great charging speed', 'Clean UI'],                                cons: ['Camera tuning takes getting used to', 'Plastic-feel back'],                              summary: 'Excellent value for money with top-tier performance.'                                     },
  { productId: '660100000000000000000008', platform: 'Amazon',   rating: 4.8, reviewCount: 21000, pros: ['Exceptional M3 performance', 'Silent operation', 'All-day battery', 'Lightweight'],       cons: ['Not upgradeable', 'Only 2 ports', 'Expensive accessories'],                              summary: 'The best laptop for most people. Incredible performance, battery, and design.'            },
  { productId: '660100000000000000000008', platform: 'Flipkart', rating: 4.7, reviewCount: 14500, pros: ['M3 chip is future-proof', 'Super light', 'Best-in-class trackpad'],                       cons: ['RAM not upgradeable', 'MagSafe adaptor sold separately'],                                summary: 'Perfect for students and professionals who value portability.'                            },
  { productId: '660100000000000000000009', platform: 'Amazon',   rating: 4.5, reviewCount: 28700, pros: ['Legendary comfort', 'Excellent ANC', 'Great mic quality', 'Lightweight'],                 cons: ['Audio profile too warm for some', 'No premium case', 'Not foldable'],                    summary: 'Best-in-class comfort and ANC. Perfect for long listening sessions.'                      },
  { productId: '660100000000000000000009', platform: 'Flipkart', rating: 4.4, reviewCount: 16200, pros: ['Very comfortable for hours', 'Good noise cancellation', 'Easy controls'],                  cons: ['Slightly bassy sound', 'Bulky carrying case'],                                           summary: 'Perfect travel companion for those who prioritize comfort.'                               },
  { productId: '66010000000000000000000a', platform: 'Amazon',   rating: 4.7, reviewCount: 5600,  pros: ['33MP full-frame sensor', '4K 60fps video', 'Real-time eye tracking', 'Excellent dynamic range', 'Dual card slots'], cons: ['Expensive', 'Complex menu system', 'Body-only pricing'], summary: 'The definitive all-rounder mirrorless camera. Hybrid photographers dream.'              },
  { productId: '66010000000000000000000a', platform: 'Flipkart', rating: 4.6, reviewCount: 3200,  pros: ['Outstanding image quality', 'Excellent video specs', 'Weather sealed'],                   cons: ['Heavy with lens', 'Complex for beginners'],                                              summary: 'A serious tool for serious photographers and videographers.'                              },
];

module.exports = { products, prices, reviews, generatePriceHistory };
