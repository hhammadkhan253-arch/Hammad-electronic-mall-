import { STORE_IMAGES } from './storeConfig';

export type CategoryId =
  | 'watches'
  | 'mobiles'
  | 'laptops'
  | 'earbuds'
  | 'tvs'
  | 'chargers'
  | 'speakers'
  | 'computers';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  filterLabel: string;
  shortDescription: string;
  imageUrl?: string;
  themePrimary: string;
  themeSecondary: string;
  themeAccent: string;
  artworkVariant: number;
}

export interface ProductArtworkSpec {
  variant: number; // 0..9 distinct hardware silhouette/style within each category
  primary: string;
  secondary: string;
  accent: string;
  screen: string;
  backdrop: 'ice' | 'slate' | 'mist' | 'sky';
  detailLabel: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  categoryName: string;
  price: number; // Editable PKR price
  specs: string;
  featured?: boolean;
  featuredImageUrl?: string;
  artwork: ProductArtworkSpec;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'watches',
    name: 'Digital Watches',
    filterLabel: 'Watches',
    shortDescription: 'AMOLED fitness trackers, rugged titanium smartwatches, and everyday digital timepieces.',
    imageUrl: STORE_IMAGES.heroSmartwatch,
    themePrimary: '#0B1D3A',
    themeSecondary: '#334155',
    themeAccent: '#06B6D4',
    artworkVariant: 0,
  },
  {
    id: 'mobiles',
    name: 'Mobile Phones',
    filterLabel: 'Mobile Phones',
    shortDescription: 'Flagship 5G smartphones, pro camera devices, and long-battery everyday handsets.',
    imageUrl: STORE_IMAGES.heroSmartphone,
    themePrimary: '#0F172A',
    themeSecondary: '#475569',
    themeAccent: '#22D3EE',
    artworkVariant: 0,
  },
  {
    id: 'laptops',
    name: 'Laptops',
    filterLabel: 'Laptops',
    shortDescription: 'Slim aluminum ultrabooks, creator workstations, and fast student laptops.',
    imageUrl: STORE_IMAGES.catLaptop,
    themePrimary: '#1E293B',
    themeSecondary: '#64748B',
    themeAccent: '#06B6D4',
    artworkVariant: 0,
  },
  {
    id: 'earbuds',
    name: 'AirPods & Earbuds',
    filterLabel: 'AirPods',
    shortDescription: 'True wireless noise-canceling earbuds, low-latency gaming buds, and pocket charging cases.',
    imageUrl: STORE_IMAGES.catEarbuds,
    themePrimary: '#E2E8F0',
    themeSecondary: '#94A3B8',
    themeAccent: '#0891B2',
    artworkVariant: 0,
  },
  {
    id: 'tvs',
    name: 'LED TVs',
    filterLabel: 'LED TVs',
    shortDescription: 'Bezel-less 4K UHD smart LED displays, QLED panels, and HDR home cinema screens.',
    imageUrl: STORE_IMAGES.catLedTv,
    themePrimary: '#071226',
    themeSecondary: '#1E3A8A',
    themeAccent: '#22D3EE',
    artworkVariant: 0,
  },
  {
    id: 'chargers',
    name: 'Chargers & Accessories',
    filterLabel: 'Chargers',
    shortDescription: 'GaN fast adapters, magnetic wireless pads, braided cables, and high-capacity power banks.',
    themePrimary: '#0B1D3A',
    themeSecondary: '#1E293B',
    themeAccent: '#06B6D4',
    artworkVariant: 0,
  },
  {
    id: 'speakers',
    name: 'Speakers',
    filterLabel: 'Speakers',
    shortDescription: 'Portable Bluetooth speakers, sleek soundbars, studio monitors, and deep-bass party audio.',
    themePrimary: '#0F172A',
    themeSecondary: '#334155',
    themeAccent: '#0EA5E9',
    artworkVariant: 0,
  },
  {
    id: 'computers',
    name: 'PC & Computers',
    filterLabel: 'Computers',
    shortDescription: 'Desktop workstations, compact mini PCs, all-in-one monitors, and custom performance builds.',
    themePrimary: '#071226',
    themeSecondary: '#334155',
    themeAccent: '#06B6D4',
    artworkVariant: 0,
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>
);

export const PRODUCTS: Product[] = [
  // =========================================================
  // 1. DIGITAL WATCHES (10 unique products)
  // =========================================================
  {
    id: 'w-01',
    name: 'Apex Titanium Ultra Watch',
    category: 'watches',
    categoryName: 'Digital Watches',
    price: 28500,
    specs: '49mm Titanium · AMOLED · 14-Day Battery',
    featured: true,
    featuredImageUrl: STORE_IMAGES.heroSmartwatch,
    artwork: { variant: 0, primary: '#1E293B', secondary: '#475569', accent: '#22D3EE', screen: '#071226', backdrop: 'ice', detailLabel: '10:09' },
  },
  {
    id: 'w-02',
    name: 'Pulse Fit Pro 2 Smartwatch',
    category: 'watches',
    categoryName: 'Digital Watches',
    price: 12900,
    specs: '1.78" Curved OLED · SpO2 & HR · IP68',
    artwork: { variant: 1, primary: '#0F172A', secondary: '#06B6D4', accent: '#38BDF8', screen: '#08182E', backdrop: 'sky', detailLabel: '08:42' },
  },
  {
    id: 'w-03',
    name: 'Chrono Classic Steel Edition',
    category: 'watches',
    categoryName: 'Digital Watches',
    price: 19500,
    specs: 'Stainless Case · Bluetooth Calling · Leather',
    artwork: { variant: 2, primary: '#334155', secondary: '#94A3B8', accent: '#0EA5E9', screen: '#0B1D3A', backdrop: 'mist', detailLabel: '14:25' },
  },
  {
    id: 'w-04',
    name: 'Horizon Lite Square Band',
    category: 'watches',
    categoryName: 'Digital Watches',
    price: 7800,
    specs: 'Ultra-Light · 120 Sports Modes · Fast Charge',
    artwork: { variant: 3, primary: '#E2E8F0', secondary: '#64748B', accent: '#0891B2', screen: '#0B172A', backdrop: 'slate', detailLabel: '09:15' },
  },
  {
    id: 'w-05',
    name: 'Summit Rugged GPS Watch',
    category: 'watches',
    categoryName: 'Digital Watches',
    price: 34000,
    specs: 'Dual-Band GPS · 5ATM Waterproof · Compass',
    artwork: { variant: 4, primary: '#111827', secondary: '#F97316', accent: '#FB923C', screen: '#030712', backdrop: 'ice', detailLabel: '06:30' },
  },
  {
    id: 'w-06',
    name: 'Lumina Rose Digital Watch',
    category: 'watches',
    categoryName: 'Digital Watches',
    price: 14500,
    specs: 'Always-On Display · Sleep Tracking · Slim',
    artwork: { variant: 5, primary: '#475569', secondary: '#E2E8F0', accent: '#06B6D4', screen: '#172554', backdrop: 'sky', detailLabel: '11:20' },
  },
  {
    id: 'w-07',
    name: 'Velo Active Runner 44mm',
    category: 'watches',
    categoryName: 'Digital Watches',
    price: 16200,
    specs: 'Sapphire Glass · Built-In Mic · NFC Ready',
    artwork: { variant: 6, primary: '#1E3A5F', secondary: '#38BDF8', accent: '#22D3EE', screen: '#051124', backdrop: 'mist', detailLabel: '07:55' },
  },
  {
    id: 'w-08',
    name: 'Metro Minimalist Digital S',
    category: 'watches',
    categoryName: 'Digital Watches',
    price: 6400,
    specs: 'Mesh Strap · Step Counter · Water Resistant',
    artwork: { variant: 7, primary: '#1E293B', secondary: '#CBD5E1', accent: '#38BDF8', screen: '#091526', backdrop: 'slate', detailLabel: '16:40' },
  },
  {
    id: 'w-09',
    name: 'Orbit Ceramic Edition 46mm',
    category: 'watches',
    categoryName: 'Digital Watches',
    price: 25900,
    specs: 'Ceramic Bezel · Wireless Charging · ECG',
    artwork: { variant: 8, primary: '#0F172A', secondary: '#0EA5E9', accent: '#67E8F9', screen: '#040C1B', backdrop: 'ice', detailLabel: '19:05' },
  },
  {
    id: 'w-10',
    name: 'Spark Junior Smart Tracker',
    category: 'watches',
    categoryName: 'Digital Watches',
    price: 5500,
    specs: 'Soft Silicone · Bright LCD · 10-Day Battery',
    artwork: { variant: 9, primary: '#0369A1', secondary: '#7DD3FC', accent: '#FFFFFF', screen: '#082F49', backdrop: 'sky', detailLabel: '12:00' },
  },

  // =========================================================
  // 2. MOBILE PHONES (10 unique products)
  // =========================================================
  {
    id: 'm-01',
    name: 'Nova Titanium 16 Pro 5G',
    category: 'mobiles',
    categoryName: 'Mobile Phones',
    price: 289000,
    specs: '256GB · Triple 48MP Camera · 6.7" OLED',
    featured: true,
    featuredImageUrl: STORE_IMAGES.heroSmartphone,
    artwork: { variant: 0, primary: '#334155', secondary: '#64748B', accent: '#22D3EE', screen: '#071226', backdrop: 'ice', detailLabel: 'PRO' },
  },
  {
    id: 'm-02',
    name: 'Vertex Galaxy Ultra 5G',
    category: 'mobiles',
    categoryName: 'Mobile Phones',
    price: 265000,
    specs: '512GB · 200MP Lens · 120Hz AMOLED',
    artwork: { variant: 1, primary: '#0F172A', secondary: '#1E293B', accent: '#38BDF8', screen: '#082F49', backdrop: 'sky', detailLabel: 'ULTRA' },
  },
  {
    id: 'm-03',
    name: 'Aether Note 14 Pro Max',
    category: 'mobiles',
    categoryName: 'Mobile Phones',
    price: 118000,
    specs: '256GB · 108MP Main · 120W Turbo Charge',
    artwork: { variant: 2, primary: '#1E3A5F', secondary: '#0EA5E9', accent: '#67E8F9', screen: '#05152C', backdrop: 'mist', detailLabel: '120W' },
  },
  {
    id: 'm-04',
    name: 'Pulse One 12R Flagship',
    category: 'mobiles',
    categoryName: 'Mobile Phones',
    price: 145000,
    specs: '256GB · 16GB RAM · LTPO Curved Screen',
    artwork: { variant: 3, primary: '#064E63', secondary: '#0891B2', accent: '#22D3EE', screen: '#042029', backdrop: 'slate', detailLabel: '5G' },
  },
  {
    id: 'm-05',
    name: 'Vanguard Edge 50 Neo',
    category: 'mobiles',
    categoryName: 'Mobile Phones',
    price: 89500,
    specs: '128GB · IP68 Rating · 50MP OIS Camera',
    artwork: { variant: 4, primary: '#1E293B', secondary: '#94A3B8', accent: '#38BDF8', screen: '#0B1D3A', backdrop: 'ice', detailLabel: 'EDGE' },
  },
  {
    id: 'm-06',
    name: 'Zenith Pixel Studio 9',
    category: 'mobiles',
    categoryName: 'Mobile Phones',
    price: 198000,
    specs: '256GB · AI Night Camera · Pure Android',
    artwork: { variant: 5, primary: '#334155', secondary: '#CBD5E1', accent: '#06B6D4', screen: '#091E3A', backdrop: 'sky', detailLabel: 'CAM' },
  },
  {
    id: 'm-07',
    name: 'Stride Lite 5G 128GB',
    category: 'mobiles',
    categoryName: 'Mobile Phones',
    price: 48500,
    specs: '128GB · 8GB RAM · 5000mAh All-Day Battery',
    artwork: { variant: 6, primary: '#0C4A6E', secondary: '#38BDF8', accent: '#E0F2FE', screen: '#082036', backdrop: 'mist', detailLabel: 'LITE' },
  },
  {
    id: 'm-08',
    name: 'Core Flip Compact 5G',
    category: 'mobiles',
    categoryName: 'Mobile Phones',
    price: 215000,
    specs: 'Foldable AMOLED · Dual Screen · 256GB',
    artwork: { variant: 7, primary: '#1E1B4B', secondary: '#4F46E5', accent: '#22D3EE', screen: '#0B1120', backdrop: 'slate', detailLabel: 'FLIP' },
  },
  {
    id: 'm-09',
    name: 'Tempo Prime A55 5G',
    category: 'mobiles',
    categoryName: 'Mobile Phones',
    price: 68900,
    specs: '256GB · Super AMOLED · Dual Stereo Audio',
    artwork: { variant: 8, primary: '#1E293B', secondary: '#0284C7', accent: '#7DD3FC', screen: '#07172C', backdrop: 'ice', detailLabel: 'AMOLED' },
  },
  {
    id: 'm-10',
    name: 'Breeze Everyday 64GB',
    category: 'mobiles',
    categoryName: 'Mobile Phones',
    price: 34500,
    specs: '64GB · 6.6" HD+ 90Hz · Side Fingerprint',
    artwork: { variant: 9, primary: '#475569', secondary: '#38BDF8', accent: '#E2E8F0', screen: '#0F172A', backdrop: 'sky', detailLabel: '90Hz' },
  },

  // =========================================================
  // 3. LAPTOPS (10 unique products)
  // =========================================================
  {
    id: 'l-01',
    name: 'AeroBook Pro 14 M-Series',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 345000,
    specs: '16GB RAM · 512GB SSD · Liquid Retina 14"',
    featured: true,
    featuredImageUrl: STORE_IMAGES.catLaptop,
    artwork: { variant: 0, primary: '#334155', secondary: '#94A3B8', accent: '#22D3EE', screen: '#071A36', backdrop: 'ice', detailLabel: '14"' },
  },
  {
    id: 'l-02',
    name: 'Zenith Ultrabook X1 Carbon',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 279000,
    specs: 'Core i7 · 16GB RAM · 1TB NVMe · Carbon',
    artwork: { variant: 1, primary: '#0F172A', secondary: '#334155', accent: '#06B6D4', screen: '#0A2540', backdrop: 'sky', detailLabel: 'X1' },
  },
  {
    id: 'l-03',
    name: 'Spectra Studio 16 Creator',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 398000,
    specs: 'RTX Graphics · 32GB RAM · 16" 4K OLED',
    artwork: { variant: 2, primary: '#1E293B', secondary: '#64748B', accent: '#38BDF8', screen: '#05152C', backdrop: 'mist', detailLabel: 'OLED' },
  },
  {
    id: 'l-04',
    name: 'Velocity Nitro Gaming 15',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 248000,
    specs: 'Ryzen 7 · RTX 4060 · 165Hz FHD Display',
    artwork: { variant: 3, primary: '#0B1120', secondary: '#0891B2', accent: '#22D3EE', screen: '#041224', backdrop: 'slate', detailLabel: '165Hz' },
  },
  {
    id: 'l-05',
    name: 'CloudAir Slim 13.3 Student',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 132000,
    specs: 'Core i5 · 8GB RAM · 512GB SSD · 1.2kg',
    artwork: { variant: 4, primary: '#CBD5E1', secondary: '#64748B', accent: '#0284C7', screen: '#0C2B54', backdrop: 'ice', detailLabel: 'AIR' },
  },
  {
    id: 'l-06',
    name: 'FlexBook 360 Touch 14',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 189000,
    specs: '2-in-1 Hinge · Stylus Ready · 16GB RAM',
    artwork: { variant: 5, primary: '#1E3A5F', secondary: '#94A3B8', accent: '#67E8F9', screen: '#091E3A', backdrop: 'sky', detailLabel: '360°' },
  },
  {
    id: 'l-07',
    name: 'ProBook Business 15 G10',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 165000,
    specs: 'Core i5 · 16GB RAM · Backlit Keyboard',
    artwork: { variant: 6, primary: '#475569', secondary: '#CBD5E1', accent: '#06B6D4', screen: '#0F1F38', backdrop: 'mist', detailLabel: 'BIZ' },
  },
  {
    id: 'l-08',
    name: 'Horizon VivoBook 15 OLED',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 158000,
    specs: 'Ryzen 5 · 512GB SSD · Vivid 15.6" Panel',
    artwork: { variant: 7, primary: '#0F172A', secondary: '#38BDF8', accent: '#E0F2FE', screen: '#082F49', backdrop: 'slate', detailLabel: '15.6"' },
  },
  {
    id: 'l-09',
    name: 'Precision Mobile CAD 17',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 425000,
    specs: 'Core i9 · 32GB RAM · 1TB SSD · Dual Fan',
    artwork: { variant: 8, primary: '#111827', secondary: '#475569', accent: '#0EA5E9', screen: '#061830', backdrop: 'ice', detailLabel: 'CAD' },
  },
  {
    id: 'l-10',
    name: 'Swift Go Essential 14',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 115000,
    specs: 'Core i3 13th Gen · 8GB RAM · 256GB SSD',
    artwork: { variant: 9, primary: '#64748B', secondary: '#E2E8F0', accent: '#0891B2', screen: '#0D2542', backdrop: 'sky', detailLabel: 'GO' },
  },

  // =========================================================
  // 4. AIRPODS & EARBUDS (10 unique products)
  // =========================================================
  {
    id: 'e-01',
    name: 'PurePods Pro 2 ANC',
    category: 'earbuds',
    categoryName: 'AirPods & Earbuds',
    price: 54500,
    specs: 'Active Noise Cancel · MagSafe Case · 30H',
    featured: true,
    featuredImageUrl: STORE_IMAGES.catEarbuds,
    artwork: { variant: 0, primary: '#F8FAFC', secondary: '#CBD5E1', accent: '#06B6D4', screen: '#0B1D3A', backdrop: 'ice', detailLabel: 'ANC' },
  },
  {
    id: 'e-02',
    name: 'SonicBuds Air 3 Spatial',
    category: 'earbuds',
    categoryName: 'AirPods & Earbuds',
    price: 38900,
    specs: 'Spatial Audio · Sweat Resistant · Bluetooth 5.3',
    artwork: { variant: 1, primary: '#0F172A', secondary: '#334155', accent: '#22D3EE', screen: '#071226', backdrop: 'sky', detailLabel: '3D' },
  },
  {
    id: 'e-03',
    name: 'EchoWave Studio Buds',
    category: 'earbuds',
    categoryName: 'AirPods & Earbuds',
    price: 16500,
    specs: 'Dual Drivers · Transparency Mode · USB-C',
    artwork: { variant: 2, primary: '#E2E8F0', secondary: '#94A3B8', accent: '#0284C7', screen: '#0B1D3A', backdrop: 'mist', detailLabel: 'HiFi' },
  },
  {
    id: 'e-04',
    name: 'Pulse Gaming Low-Latency',
    category: 'earbuds',
    categoryName: 'AirPods & Earbuds',
    price: 9800,
    specs: '38ms Game Mode · Quad Mic ENC · 28H',
    artwork: { variant: 3, primary: '#1E293B', secondary: '#06B6D4', accent: '#67E8F9', screen: '#040C1B', backdrop: 'slate', detailLabel: '38ms' },
  },
  {
    id: 'e-05',
    name: 'AeroFit Sport Hook Buds',
    category: 'earbuds',
    categoryName: 'AirPods & Earbuds',
    price: 12400,
    specs: 'Secure Ear Hook · IPX7 Waterproof · Bass+',
    artwork: { variant: 4, primary: '#0C4A6E', secondary: '#38BDF8', accent: '#FFFFFF', screen: '#082036', backdrop: 'ice', detailLabel: 'IPX7' },
  },
  {
    id: 'e-06',
    name: 'Clarity Mini Pocket Pods',
    category: 'earbuds',
    categoryName: 'AirPods & Earbuds',
    price: 6900,
    specs: 'Ultra Compact · Touch Control · 24H Battery',
    artwork: { variant: 5, primary: '#F1F5F9', secondary: '#94A3B8', accent: '#0EA5E9', screen: '#1E293B', backdrop: 'sky', detailLabel: 'MINI' },
  },
  {
    id: 'e-07',
    name: 'Obsidian Quiet ANC 4',
    category: 'earbuds',
    categoryName: 'AirPods & Earbuds',
    price: 29500,
    specs: '48dB Hybrid ANC · LDAC Audio · Multipoint',
    artwork: { variant: 6, primary: '#111827', secondary: '#475569', accent: '#22D3EE', screen: '#030712', backdrop: 'mist', detailLabel: 'LDAC' },
  },
  {
    id: 'e-08',
    name: 'Crystal Open-Ear Clips',
    category: 'earbuds',
    categoryName: 'AirPods & Earbuds',
    price: 14900,
    specs: 'Open-Ear Comfort · Clear Calls · Fast Charge',
    artwork: { variant: 7, primary: '#334155', secondary: '#CBD5E1', accent: '#38BDF8', screen: '#0B172A', backdrop: 'slate', detailLabel: 'OPEN' },
  },
  {
    id: 'e-09',
    name: 'Breeze Daily Wireless',
    category: 'earbuds',
    categoryName: 'AirPods & Earbuds',
    price: 4800,
    specs: '13mm Drivers · Auto Pair · Type-C Charge',
    artwork: { variant: 8, primary: '#E0F2FE', secondary: '#7DD3FC', accent: '#0369A1', screen: '#0C4A6E', backdrop: 'ice', detailLabel: 'BT5.3' },
  },
  {
    id: 'e-10',
    name: 'Nimbus Titanium Case Pro',
    category: 'earbuds',
    categoryName: 'AirPods & Earbuds',
    price: 22000,
    specs: 'Metal Charging Case · Dual-Device Switch',
    artwork: { variant: 9, primary: '#475569', secondary: '#1E293B', accent: '#06B6D4', screen: '#071226', backdrop: 'sky', detailLabel: 'PRO' },
  },

  // =========================================================
  // 5. LED TVs (10 unique products)
  // =========================================================
  {
    id: 't-01',
    name: 'VisionX 65" 4K QLED Smart TV',
    category: 'tvs',
    categoryName: 'LED TVs',
    price: 215000,
    specs: '65" 4K QLED · HDR10+ · Frameless Design',
    featured: true,
    featuredImageUrl: STORE_IMAGES.catLedTv,
    artwork: { variant: 0, primary: '#071226', secondary: '#1E3A8A', accent: '#22D3EE', screen: '#0B2447', backdrop: 'ice', detailLabel: '65" 4K' },
  },
  {
    id: 't-02',
    name: 'CineMax 55" Ultra HD LED',
    category: 'tvs',
    categoryName: 'LED TVs',
    price: 138000,
    specs: '55" 4K UHD · Google TV · Dolby Audio',
    artwork: { variant: 1, primary: '#0F172A', secondary: '#0284C7', accent: '#38BDF8', screen: '#082F49', backdrop: 'sky', detailLabel: '55" UHD' },
  },
  {
    id: 't-03',
    name: 'Lumina 50" Crystal 4K Smart',
    category: 'tvs',
    categoryName: 'LED TVs',
    price: 112000,
    specs: '50" 4K Panel · Voice Remote · 3x HDMI',
    artwork: { variant: 2, primary: '#1E293B', secondary: '#0891B2', accent: '#67E8F9', screen: '#071A36', backdrop: 'mist', detailLabel: '50" 4K' },
  },
  {
    id: 't-04',
    name: 'Apex 75" Theater Mini-LED',
    category: 'tvs',
    categoryName: 'LED TVs',
    price: 365000,
    specs: '75" Mini-LED · 120Hz · Dolby Vision Atmos',
    artwork: { variant: 3, primary: '#050D1C', secondary: '#1D4ED8', accent: '#22D3EE', screen: '#061830', backdrop: 'slate', detailLabel: '75" 120Hz' },
  },
  {
    id: 't-05',
    name: 'Horizon 43" Full HD Smart TV',
    category: 'tvs',
    categoryName: 'LED TVs',
    price: 72500,
    specs: '43" FHD · Built-in Wi-Fi · Netflix & YouTube',
    artwork: { variant: 4, primary: '#112A54', secondary: '#38BDF8', accent: '#E0F2FE', screen: '#0C2B54', backdrop: 'ice', detailLabel: '43" FHD' },
  },
  {
    id: 't-06',
    name: 'Aurora 32" HD Android LED',
    category: 'tvs',
    categoryName: 'LED TVs',
    price: 39500,
    specs: '32" HD Ready · Android OS · Slim Bezel',
    artwork: { variant: 5, primary: '#1E293B', secondary: '#475569', accent: '#06B6D4', screen: '#0B1D3A', backdrop: 'sky', detailLabel: '32" HD' },
  },
  {
    id: 't-07',
    name: 'Slate 55" OLED Gallery TV',
    category: 'tvs',
    categoryName: 'LED TVs',
    price: 295000,
    specs: '55" Self-Lit OLED · Wall-Flush · 120Hz',
    artwork: { variant: 6, primary: '#020617', secondary: '#0E7490', accent: '#22D3EE', screen: '#041224', backdrop: 'mist', detailLabel: '55" OLED' },
  },
  {
    id: 't-08',
    name: 'StreamPro 40" Borderless TV',
    category: 'tvs',
    categoryName: 'LED TVs',
    price: 59000,
    specs: '40" FHD · Dual-Band Wi-Fi · Chromecast',
    artwork: { variant: 7, primary: '#0F172A', secondary: '#3B82F6', accent: '#7DD3FC', screen: '#0A2540', backdrop: 'slate', detailLabel: '40" FHD' },
  },
  {
    id: 't-09',
    name: 'Prism 65" Game Mode 4K LED',
    category: 'tvs',
    categoryName: 'LED TVs',
    price: 184000,
    specs: '65" VRR 120Hz · ALLM · Optical Audio Out',
    artwork: { variant: 8, primary: '#1E1B4B', secondary: '#06B6D4', accent: '#38BDF8', screen: '#091526', backdrop: 'ice', detailLabel: '65" VRR' },
  },
  {
    id: 't-10',
    name: 'Nova 43" 4K UHD Bezel-Less',
    category: 'tvs',
    categoryName: 'LED TVs',
    price: 88000,
    specs: '43" 4K UHD · HDR10 · Metal Table Stand',
    artwork: { variant: 9, primary: '#0B1D3A', secondary: '#0284C7', accent: '#67E8F9', screen: '#082036', backdrop: 'sky', detailLabel: '43" 4K' },
  },

  // =========================================================
  // 6. CHARGERS & ACCESSORIES (10 unique products)
  // =========================================================
  {
    id: 'c-01',
    name: 'VoltGaN 65W Fast Charger',
    category: 'chargers',
    categoryName: 'Chargers & Accessories',
    price: 6800,
    specs: '3-Port USB-C/A · GaN Compact · Laptop Safe',
    featured: true,
    artwork: { variant: 0, primary: '#0F172A', secondary: '#334155', accent: '#22D3EE', screen: '#06B6D4', backdrop: 'ice', detailLabel: '65W' },
  },
  {
    id: 'c-02',
    name: 'HyperCharge 100W Desktop Hub',
    category: 'chargers',
    categoryName: 'Chargers & Accessories',
    price: 11500,
    specs: '4-Port PD 3.0 · Braided AC Lead · Smart IC',
    artwork: { variant: 1, primary: '#1E293B', secondary: '#64748B', accent: '#38BDF8', screen: '#0891B2', backdrop: 'sky', detailLabel: '100W' },
  },
  {
    id: 'c-03',
    name: 'MagDock 3-in-1 Wireless Stand',
    category: 'chargers',
    categoryName: 'Chargers & Accessories',
    price: 9200,
    specs: 'Phone + Watch + Buds · 15W Fast Coil',
    artwork: { variant: 2, primary: '#E2E8F0', secondary: '#94A3B8', accent: '#06B6D4', screen: '#0B1D3A', backdrop: 'mist', detailLabel: '3-in-1' },
  },
  {
    id: 'c-04',
    name: 'CoreCell 20,000mAh Power Bank',
    category: 'chargers',
    categoryName: 'Chargers & Accessories',
    price: 8900,
    specs: '22.5W Fast Output · LED Display · Dual USB',
    artwork: { variant: 3, primary: '#0B1D3A', secondary: '#1E3A5F', accent: '#22D3EE', screen: '#051124', backdrop: 'slate', detailLabel: '20K' },
  },
  {
    id: 'c-05',
    name: 'DuraWeave 240W USB-C Cable',
    category: 'chargers',
    categoryName: 'Chargers & Accessories',
    price: 2900,
    specs: '2m Nylon Braided · Alloy Tips · Fast Data',
    artwork: { variant: 4, primary: '#334155', secondary: '#06B6D4', accent: '#67E8F9', screen: '#0F172A', backdrop: 'ice', detailLabel: '240W' },
  },
  {
    id: 'c-06',
    name: 'Swift 30W Mini Wall Adapter',
    category: 'chargers',
    categoryName: 'Chargers & Accessories',
    price: 3400,
    specs: 'Pocket Size · PD 3.0 Phone Fast Charge',
    artwork: { variant: 5, primary: '#F8FAFC', secondary: '#CBD5E1', accent: '#0284C7', screen: '#0B1D3A', backdrop: 'sky', detailLabel: '30W' },
  },
  {
    id: 'c-07',
    name: 'DriveVolt 60W Car Charger',
    category: 'chargers',
    categoryName: 'Chargers & Accessories',
    price: 3200,
    specs: 'Dual Port · Metal Body · Ambient Ring',
    artwork: { variant: 6, primary: '#111827', secondary: '#475569', accent: '#38BDF8', screen: '#06B6D4', backdrop: 'mist', detailLabel: '60W' },
  },
  {
    id: 'c-08',
    name: 'SlimMag 10,000mAh Magnetic',
    category: 'chargers',
    categoryName: 'Chargers & Accessories',
    price: 7500,
    specs: 'Snap-On Wireless · Ultra Slim · USB-C In/Out',
    artwork: { variant: 7, primary: '#1E293B', secondary: '#94A3B8', accent: '#0EA5E9', screen: '#071226', backdrop: 'slate', detailLabel: '10K' },
  },
  {
    id: 'c-09',
    name: 'OmniHub 7-in-1 USB-C Dock',
    category: 'chargers',
    categoryName: 'Chargers & Accessories',
    price: 8400,
    specs: '4K HDMI · SD/TF Reader · 100W Pass-Through',
    artwork: { variant: 8, primary: '#475569', secondary: '#CBD5E1', accent: '#06B6D4', screen: '#0F172A', backdrop: 'ice', detailLabel: '7-in-1' },
  },
  {
    id: 'c-10',
    name: 'TravelMate Universal Plug',
    category: 'chargers',
    categoryName: 'Chargers & Accessories',
    price: 5200,
    specs: 'UK/EU/US Pins · Dual USB-C · Safety Fuse',
    artwork: { variant: 9, primary: '#0C4A6E', secondary: '#38BDF8', accent: '#E0F2FE', screen: '#082F49', backdrop: 'sky', detailLabel: 'GLOBAL' },
  },

  // =========================================================
  // 7. SPEAKERS (10 unique products)
  // =========================================================
  {
    id: 's-01',
    name: 'Aura 360 Cylindrical Speaker',
    category: 'speakers',
    categoryName: 'Speakers',
    price: 24500,
    specs: '40W Omnidirectional · Aluminum Mesh · 18H',
    featured: true,
    artwork: { variant: 0, primary: '#334155', secondary: '#94A3B8', accent: '#22D3EE', screen: '#0B1D3A', backdrop: 'ice', detailLabel: '40W' },
  },
  {
    id: 's-02',
    name: 'CinemaBar 2.1 Dolby Soundbar',
    category: 'speakers',
    categoryName: 'Speakers',
    price: 38000,
    specs: '120W Output · Wireless Subwoofer · HDMI ARC',
    artwork: { variant: 1, primary: '#0F172A', secondary: '#1E293B', accent: '#06B6D4', screen: '#071226', backdrop: 'sky', detailLabel: '120W' },
  },
  {
    id: 's-03',
    name: 'BeatBox Portable Boom 60W',
    category: 'speakers',
    categoryName: 'Speakers',
    price: 19500,
    specs: 'IPX6 Waterproof · Deep Bass · Carry Handle',
    artwork: { variant: 2, primary: '#0B1D3A', secondary: '#0284C7', accent: '#38BDF8', screen: '#05152C', backdrop: 'mist', detailLabel: '60W' },
  },
  {
    id: 's-04',
    name: 'StudioPair Nearfield Monitors',
    category: 'speakers',
    categoryName: 'Speakers',
    price: 32500,
    specs: 'Active Wood Cabinet · Optical & Aux · 80W',
    artwork: { variant: 3, primary: '#1E293B', secondary: '#475569', accent: '#0EA5E9', screen: '#0B1120', backdrop: 'slate', detailLabel: '80W' },
  },
  {
    id: 's-05',
    name: 'PocketGo Clip Bluetooth',
    category: 'speakers',
    categoryName: 'Speakers',
    price: 4900,
    specs: 'Compact Travel · Carabiner Clip · 10H Play',
    artwork: { variant: 4, primary: '#0369A1', secondary: '#38BDF8', accent: '#E0F2FE', screen: '#082F49', backdrop: 'ice', detailLabel: '10W' },
  },
  {
    id: 's-06',
    name: 'EchoSphere Smart Speaker',
    category: 'speakers',
    categoryName: 'Speakers',
    price: 15800,
    specs: 'Fabric Mesh · Stereo Pair · Rich Vocals',
    artwork: { variant: 5, primary: '#475569', secondary: '#CBD5E1', accent: '#06B6D4', screen: '#0F172A', backdrop: 'sky', detailLabel: '30W' },
  },
  {
    id: 's-07',
    name: 'PartyPulse Tower 200W',
    category: 'speakers',
    categoryName: 'Speakers',
    price: 54000,
    specs: 'Dual Woofer · Mic Input · Ambient Glow Ring',
    artwork: { variant: 6, primary: '#050D1C', secondary: '#1E3A8A', accent: '#22D3EE', screen: '#040C1B', backdrop: 'mist', detailLabel: '200W' },
  },
  {
    id: 's-08',
    name: 'DeskWave Compact USB Bar',
    category: 'speakers',
    categoryName: 'Speakers',
    price: 6200,
    specs: 'Under-Monitor Fit · Volume Knob · Plug & Play',
    artwork: { variant: 7, primary: '#1E293B', secondary: '#64748B', accent: '#38BDF8', screen: '#091526', backdrop: 'slate', detailLabel: '12W' },
  },
  {
    id: 's-09',
    name: 'Classic Vintage Wood Radio',
    category: 'speakers',
    categoryName: 'Speakers',
    price: 11200,
    specs: 'Bluetooth + FM · Rotary Dials · Warm Sound',
    artwork: { variant: 8, primary: '#334155', secondary: '#E2E8F0', accent: '#0891B2', screen: '#0F172A', backdrop: 'ice', detailLabel: 'FM' },
  },
  {
    id: 's-10',
    name: 'Ripple Outdoor Lantern Audio',
    category: 'speakers',
    categoryName: 'Speakers',
    price: 13500,
    specs: 'IP65 Weather Seal · Soft LED · 14H Battery',
    artwork: { variant: 9, primary: '#0C4A6E', secondary: '#7DD3FC', accent: '#FFFFFF', screen: '#082036', backdrop: 'sky', detailLabel: 'IP65' },
  },

  // =========================================================
  // 8. PC & COMPUTERS (10 unique products)
  // =========================================================
  {
    id: 'p-01',
    name: 'Vortex RTX Gaming Tower',
    category: 'computers',
    categoryName: 'PC & Computers',
    price: 315000,
    specs: 'Core i7 · RTX 4060 Ti · 32GB DDR5 · 1TB',
    featured: true,
    artwork: { variant: 0, primary: '#071226', secondary: '#1E293B', accent: '#22D3EE', screen: '#06B6D4', backdrop: 'ice', detailLabel: 'RTX' },
  },
  {
    id: 'p-02',
    name: 'StudioView 27" All-in-One',
    category: 'computers',
    categoryName: 'PC & Computers',
    price: 228000,
    specs: '27" QHD Display · Core i5 · 16GB · 512GB',
    artwork: { variant: 1, primary: '#CBD5E1', secondary: '#475569', accent: '#0284C7', screen: '#0B1D3A', backdrop: 'sky', detailLabel: '27" AiO' },
  },
  {
    id: 'p-03',
    name: 'CubeMini M-Pro Desktop PC',
    category: 'computers',
    categoryName: 'PC & Computers',
    price: 148000,
    specs: 'Ultra Compact · 16GB Unified · 512GB SSD',
    artwork: { variant: 2, primary: '#475569', secondary: '#94A3B8', accent: '#06B6D4', screen: '#0F172A', backdrop: 'mist', detailLabel: 'MINI' },
  },
  {
    id: 'p-04',
    name: 'WorkForce Core i5 Office PC',
    category: 'computers',
    categoryName: 'PC & Computers',
    price: 98500,
    specs: '12th Gen i5 · 16GB RAM · 512GB NVMe SSD',
    artwork: { variant: 3, primary: '#1E293B', secondary: '#334155', accent: '#38BDF8', screen: '#0A2540', backdrop: 'slate', detailLabel: 'PRO' },
  },
  {
    id: 'p-05',
    name: 'Apex Creator Dual-Screen Rig',
    category: 'computers',
    categoryName: 'PC & Computers',
    price: 410000,
    specs: 'Ryzen 9 · 64GB RAM · 2TB SSD · Liquid Cool',
    artwork: { variant: 4, primary: '#0B1120', secondary: '#0891B2', accent: '#67E8F9', screen: '#041224', backdrop: 'ice', detailLabel: 'R9' },
  },
  {
    id: 'p-06',
    name: 'VisionCurve 34" Monitor',
    category: 'computers',
    categoryName: 'PC & Computers',
    price: 96000,
    specs: '34" Ultrawide · 165Hz · 1ms · USB-C Hub',
    artwork: { variant: 5, primary: '#0F172A', secondary: '#1D4ED8', accent: '#22D3EE', screen: '#071A36', backdrop: 'sky', detailLabel: '34"' },
  },
  {
    id: 'p-07',
    name: 'StarterDesk Complete Bundle',
    category: 'computers',
    categoryName: 'PC & Computers',
    price: 124000,
    specs: 'Desktop + 22" Monitor + Keyboard & Mouse',
    artwork: { variant: 6, primary: '#1E3A5F', secondary: '#64748B', accent: '#38BDF8', screen: '#082036', backdrop: 'mist', detailLabel: 'SET' },
  },
  {
    id: 'p-08',
    name: 'Horizon Compact NUC PC',
    category: 'computers',
    categoryName: 'PC & Computers',
    price: 82000,
    specs: 'Core i5 · Dual HDMI 4K · VESA Mountable',
    artwork: { variant: 7, primary: '#0C4A6E', secondary: '#334155', accent: '#7DD3FC', screen: '#05152C', backdrop: 'slate', detailLabel: 'NUC' },
  },
  {
    id: 'p-09',
    name: 'Precision Graphics Tower',
    category: 'computers',
    categoryName: 'PC & Computers',
    price: 275000,
    specs: 'Core i7 · 32GB RAM · RTX 4060 · Mesh Airflow',
    artwork: { variant: 8, primary: '#111827', secondary: '#475569', accent: '#0EA5E9', screen: '#061830', backdrop: 'ice', detailLabel: 'i7' },
  },
  {
    id: 'p-10',
    name: 'ProType Wireless Desk Kit',
    category: 'computers',
    categoryName: 'PC & Computers',
    price: 14500,
    specs: 'Mechanical Keyboard · Ergonomic Mouse · USB-C',
    artwork: { variant: 9, primary: '#E2E8F0', secondary: '#64748B', accent: '#06B6D4', screen: '#0B1D3A', backdrop: 'sky', detailLabel: 'KIT' },
  },
];

export const FEATURED_PRODUCTS: Product[] = PRODUCTS.filter((p) => p.featured);

export function getCategoryCount(categoryId: CategoryId): number {
  return PRODUCTS.filter((p) => p.category === categoryId).length;
}
