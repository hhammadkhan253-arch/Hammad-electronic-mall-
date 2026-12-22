export type PageId = 'home' | 'products' | 'categories' | 'about' | 'contact';

export const STORE_CONFIG = {
  brandName: 'Hammad Riaz Electronics',
  logoText: 'HAMMAD RIAZ',
  tagline: 'Modern Electronics | Smart Technology',
  welcomeBanner: 'Welcome to Hammad Riaz Electronics.',
  whatsappNumber: '923001234567', // Configurable placeholder — replace with confirmed live number
  displayPhone: '+92 300 1234567',
  email: 'hammad@gmail.com',
  location: 'Rohillan',
  websiteLabel: 'Hammad Riaz Electronics',
  currencyPrefix: 'Rs.',
  currencyCode: 'PKR',
} as const;

export const STORE_IMAGES = {
  heroSmartwatch: '/src/assets/images/hero_smartwatch_1797944431387.jpg',
  heroSmartphone: '/src/assets/images/hero_smartphone_1797944432168.jpg',
  catLaptop: '/src/assets/images/cat_laptop_1797944433921.jpg',
  catEarbuds: '/src/assets/images/cat_earbuds_1797944431945.jpg',
  catLedTv: '/src/assets/images/cat_led_tv_1797944433028.jpg',
  aboutShowcase: '/src/assets/images/about_electronics_showcase_1797944435687.jpg',
} as const;

export interface ExternalCategoryLink {
  id: string;
  title: string;
  description: string;
  url: string;
}

/**
 * Additional external category links shown strictly inside the Products section.
 * Not included in the main homepage or primary eight categories.
 */
export const EXTERNAL_CATEGORY_LINKS: ExternalCategoryLink[] = [
  {
    id: 'ext-ac-curtains',
    title: 'Air Conditioners & Air Curtains',
    description: 'Browse cooling solutions and commercial air curtains on partner catalog.',
    url: 'https://hadielectronics.com.pk/product-category/air-conditioners-air-curtains/',
  },
  {
    id: 'ext-sound-systems',
    title: 'Sound Systems',
    description: 'Explore high-output home theater and external sound system collections.',
    url: 'https://hadielectronics.com.pk/product-category/sound-systems/',
  },
  {
    id: 'ext-ac',
    title: 'Air Conditioner',
    description: 'View inverter and split air conditioner models via external partner catalog.',
    url: 'https://hadielectronics.com.pk/product-category/air-conditioner/',
  },
  {
    id: 'ext-tv-audio',
    title: 'TV & Audio',
    description: 'Compare additional television and home audio listings externally.',
    url: 'https://hadielectronics.com.pk/product-category/tv-audio/',
  },
];

export function formatPKR(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = STORE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductOrderMessage(
  productName: string,
  categoryName: string,
  price: number,
  quantity = 1
): string {
  const total = price * quantity;
  if (quantity > 1) {
    return `Hello ${STORE_CONFIG.brandName}, I would like to order:\n\nProduct: ${productName}\nCategory: ${categoryName}\nQuantity: ${quantity}\nUnit Price: ${formatPKR(price)}\nEstimated Total: ${formatPKR(total)}\n\nPlease confirm availability and delivery details.`;
  }
  return `Hello ${STORE_CONFIG.brandName}, I would like to order:\n\nProduct: ${productName}\nCategory: ${categoryName}\nListed Price: ${formatPKR(price)}\n\nPlease share availability and order details.`;
}
