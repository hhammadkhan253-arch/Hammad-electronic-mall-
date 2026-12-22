import React from 'react';
import {
  ArrowRight,
  Watch,
  Smartphone,
  Headphones,
  Monitor,
  MessageCircle,
} from 'lucide-react';
import {
  CATEGORIES,
  FEATURED_PRODUCTS,
  getCategoryCount,
  type CategoryId,
  type Product,
} from '../data/products';
import { buildWhatsAppUrl, STORE_CONFIG, STORE_IMAGES, type PageId } from '../data/storeConfig';
import { ProductArtwork } from './ProductArtwork';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

interface HomePageProps {
  onNavigate: (page: PageId, category?: CategoryId | 'all') => void;
  onQuickView: (product: Product) => void;
  getPrice: (product: Product) => number;
}

const BENEFITS: {
  id: string;
  title: string;
  description: string;
  category: CategoryId;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'ben-watches',
    title: 'Smart Watches',
    description: 'Modern wearable technology.',
    category: 'watches',
    icon: Watch,
  },
  {
    id: 'ben-mobiles',
    title: 'Mobile Phones',
    description: 'Explore latest smartphones.',
    category: 'mobiles',
    icon: Smartphone,
  },
  {
    id: 'ben-audio',
    title: 'Audio Products',
    description: 'Enjoy wireless sound.',
    category: 'earbuds',
    icon: Headphones,
  },
  {
    id: 'ben-computers',
    title: 'Computers',
    description: 'Technology for your work.',
    category: 'computers',
    icon: Monitor,
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onQuickView,
  getPrice,
}) => {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${STORE_CONFIG.brandName}, I would like to explore your latest electronics collection.`
  );

  return (
    <div className="animate-page-enter">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#071226] text-white">
        {/* Soft ambient radial light — subtle, non-neon */}
        <div
          className="pointer-events-none absolute -top-32 right-[-10%] w-[620px] h-[620px] rounded-full bg-[#06B6D4]/16 blur-[120px] animate-subtle-glow"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 left-[-8%] w-[520px] h-[520px] rounded-full bg-[#1E40AF]/22 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6 animate-hero-up">
              <p className="text-sm font-medium text-[#22D3EE] tracking-wide">
                {STORE_CONFIG.brandName} · {STORE_CONFIG.location}
              </p>

              <h1
                className="font-display font-bold text-white leading-[1.1] tracking-tight"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.65rem)', textWrap: 'balance' }}
              >
                Upgrade Your Life With Smart Technology
              </h1>

              <p className="text-base sm:text-lg text-[#CBE6FA] leading-relaxed max-w-xl">
                Discover modern smartphones, digital watches, laptops, earbuds, LED TVs
                and other exciting electronics. Explore technology for your everyday life
                with Hammad Riaz Electronics.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('products', 'all')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#22D3EE] text-[#050D1C] font-semibold text-sm hover:bg-[#06B6D4] hover:text-white transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#06B6D4]/20 whitespace-nowrap"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border border-white/25 text-white font-semibold text-sm hover:bg-white/10 hover:border-white/50 transition-all duration-200 whitespace-nowrap"
                >
                  <span>Contact Us</span>
                </button>
              </div>
            </div>

            {/* Right Floating Flagship Smartphone & Smartwatch Showcase */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[340px] sm:min-h-[430px] lg:min-h-[470px]">
              {/* Secondary soft orbital ring */}
              <div
                className="pointer-events-none absolute w-[290px] h-[290px] sm:w-[390px] sm:h-[390px] rounded-full border border-white/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute w-[220px] h-[220px] sm:w-[300px] sm:h-[300px] rounded-full border border-[#22D3EE]/20"
                aria-hidden="true"
              />

              {/* Floating Smartphone */}
              <div className="relative z-10 w-[56%] sm:w-[54%] max-w-[290px] -translate-x-8 sm:-translate-x-12 animate-float-slow">
                <div className="rounded-2xl overflow-hidden shadow-[0_32px_70px_-16px_rgba(0,0,0,0.75)] ring-1 ring-white/15 bg-[#071226]">
                  <img
                    src={STORE_IMAGES.heroSmartphone}
                    alt="Flagship Titanium Smartphone"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto aspect-[3/4] object-cover block"
                  />
                </div>
              </div>

              {/* Floating Smartwatch */}
              <div className="absolute right-2 sm:right-6 bottom-2 sm:bottom-6 z-20 w-[48%] sm:w-[46%] max-w-[240px] animate-float-delayed">
                <div className="rounded-2xl overflow-hidden shadow-[0_28px_60px_-12px_rgba(6,182,212,0.3)] ring-1 ring-[#22D3EE]/30 bg-[#071226]">
                  <img
                    src={STORE_IMAGES.heroSmartwatch}
                    alt="Titanium Digital Smartwatch"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto aspect-square object-cover block"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} variant="up" delay={idx * 70}>
                <button
                  type="button"
                  onClick={() => onNavigate('products', item.category)}
                  className="group w-full h-full text-left bg-white rounded-xl p-6 border border-[#DCE8F5] hover:border-[#06B6D4]/50 hover:-translate-y-1 hover:shadow-[0_14px_30px_-12px_rgba(7,18,38,0.12)] transition-all duration-300 flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#E8F4FC] text-[#0891B2] group-hover:bg-[#0B1D3A] group-hover:text-[#22D3EE] transition-colors flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#0B1D3A] mb-1 group-hover:text-[#0891B2] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#516782] leading-snug">
                      {item.description}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <Reveal variant="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#0891B2] mb-1.5">
                Browse Departments
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071226] tracking-tight">
                Shop by Category
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('categories')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1D3A] hover:text-[#0891B2] transition-colors self-start sm:self-auto"
            >
              <span>View all categories</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.id} variant="up" delay={(idx % 4) * 60}>
              <article className="group flex flex-col h-full bg-white rounded-xl border border-[#DCE8F5] overflow-hidden hover:-translate-y-1 hover:border-[#06B6D4]/50 hover:shadow-[0_18px_36px_-14px_rgba(7,18,38,0.14)] transition-all duration-300">
                <button
                  type="button"
                  onClick={() => onNavigate('products', cat.id)}
                  className="aspect-[4/3] w-full overflow-hidden block text-left"
                  aria-label={`Explore ${cat.name}`}
                >
                  <ProductArtwork
                    category={cat.id}
                    artwork={{
                      variant: cat.artworkVariant,
                      primary: cat.themePrimary,
                      secondary: cat.themeSecondary,
                      accent: cat.themeAccent,
                      screen: '#071226',
                      backdrop: idx % 2 === 0 ? 'ice' : 'sky',
                      detailLabel: cat.filterLabel.toUpperCase(),
                    }}
                    name={cat.name}
                    imageUrl={cat.imageUrl}
                  />
                </button>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display text-lg font-semibold text-[#0B1D3A] mb-1.5">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-[#516782] leading-relaxed mb-4 line-clamp-2">
                    {cat.shortDescription}
                  </p>
                  <div className="mt-auto pt-3 border-t border-[#E8F1FA] flex items-center justify-between gap-2">
                    <span className="text-xs text-[#627B98] tabular-nums">
                      {getCategoryCount(cat.id)} items
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('products', cat.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0891B2] hover:text-[#0B1D3A] transition-colors whitespace-nowrap"
                    >
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-[#EAF3FC] border-y border-[#D7E6F5] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-sm font-semibold text-[#0891B2] mb-1.5">
                  Selected Highlights
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071226] tracking-tight">
                  Featured Products
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('products', 'all')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1D3A] hover:text-[#0891B2] transition-colors self-start sm:self-auto"
              >
                <span>Browse all 80 products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PRODUCTS.map((product, idx) => (
              <Reveal key={product.id} variant="up" delay={(idx % 4) * 60}>
                <ProductCard
                  product={product}
                  price={getPrice(product)}
                  onQuickView={onQuickView}
                  useRealImageIfFeatured
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROMOTIONAL BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal variant="zoom">
          <div className="relative overflow-hidden rounded-2xl bg-[#071226] text-white px-6 sm:px-12 lg:px-16 py-12 sm:py-16">
            <div
              className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#06B6D4]/20 blur-[90px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-20 -bottom-24 w-80 h-80 rounded-full bg-[#1D4ED8]/20 blur-[90px]"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#22D3EE] mb-2">
                  Direct WhatsApp Ordering
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  Upgrade Your Technology Today!
                </h2>
                <p className="text-base text-[#CBE6FA] leading-relaxed">
                  Explore 80 electronics across eight dedicated categories, check current
                  PKR reference pricing, and message our team in {STORE_CONFIG.location}{' '}
                  for instant order assistance.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('products', 'all')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#22D3EE] text-[#050D1C] text-sm font-semibold hover:bg-[#06B6D4] hover:text-white transition-all duration-200 whitespace-nowrap"
                >
                  <span>Shop All Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
