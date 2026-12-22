import React from 'react';
import {
  ArrowRight,
  Cpu,
  Layers,
  MousePointerClick,
  MessageCircle,
  Target,
  Eye,
} from 'lucide-react';
import { CATEGORIES, type CategoryId } from '../data/products';
import { STORE_CONFIG, STORE_IMAGES, type PageId } from '../data/storeConfig';
import { Reveal } from './Reveal';

interface AboutPageProps {
  onNavigate: (page: PageId, category?: CategoryId | 'all') => void;
}

const WHY_CHOOSE_US = [
  {
    id: 'why-modern',
    title: 'Modern Products',
    description:
      'Selected smart gadgets, displays, wearables, and accessories built for contemporary everyday use.',
    icon: Cpu,
  },
  {
    id: 'why-collection',
    title: 'Wide Collection',
    description:
      'Eighty distinct items organized across eight clear electronics categories for quick comparison.',
    icon: Layers,
  },
  {
    id: 'why-easy',
    title: 'Easy Experience',
    description:
      'Fast search, instant category filters, transparent PKR pricing, and clean mobile navigation.',
    icon: MousePointerClick,
  },
  {
    id: 'why-support',
    title: 'Contact Support',
    description:
      'Direct WhatsApp ordering and inquiry assistance from our store team in Rohillan.',
    icon: MessageCircle,
  },
];

const COLLECTIONS = [
  'Digital Watches',
  'Smartphones',
  'Laptops',
  'Earbuds',
  'LED TVs',
  'Speakers',
  'Computers',
  'Electronic Accessories',
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="animate-page-enter">
      {/* Hero Section */}
      <section className="bg-[#071226] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 animate-hero-up">
              <p className="text-sm font-medium text-[#22D3EE]">
                {STORE_CONFIG.brandName} · {STORE_CONFIG.location}
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                About Our Store
              </h1>
              <p className="text-base sm:text-lg text-[#CBE6FA] leading-relaxed max-w-xl">
                Welcome to Hammad Riaz Electronics. Explore modern technology, stylish
                gadgets, smartphones, digital watches and electronic accessories in one
                place.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('products', 'all')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#22D3EE] text-[#050D1C] text-sm font-semibold hover:bg-[#06B6D4] hover:text-white transition-all duration-200"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Reveal variant="right">
                <div className="rounded-2xl overflow-hidden shadow-[0_28px_60px_-16px_rgba(0,0,0,0.65)] ring-1 ring-white/15 bg-[#0B1D3A]">
                  <img
                    src={STORE_IMAGES.aboutShowcase}
                    alt="Modern electronics collection display at Hammad Riaz Electronics"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto aspect-[16/9] object-cover block"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal variant="left" className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0891B2] mb-2">Who We Are</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071226] tracking-tight mb-4">
              A Modern Destination for Everyday Technology
            </h2>
            <p className="text-base text-[#4A637D] leading-relaxed mb-4">
              {STORE_CONFIG.brandName} is an electronics website based in{' '}
              {STORE_CONFIG.location} showcasing modern gadgets and technology products
              through a clear, professional, and accessible catalog.
            </p>
            <p className="text-base text-[#4A637D] leading-relaxed">
              Whether you are upgrading a work laptop, searching for a flagship
              smartphone, picking out wireless earbuds, or exploring smart displays, every
              product is organized with straightforward PKR pricing and direct WhatsApp
              ordering.
            </p>
          </Reveal>

          <Reveal variant="right" className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#DCE8F5] p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-[#0B1D3A] mb-5">
                Our Product Collections
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {COLLECTIONS.map((label, idx) => {
                  const matchedCat = CATEGORIES[idx];
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() =>
                        onNavigate('products', matchedCat ? matchedCat.id : 'all')
                      }
                      className="group flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#F4F8FC] hover:bg-[#E4F1FC] border border-transparent hover:border-[#06B6D4]/40 text-left transition-all"
                    >
                      <span className="text-sm font-medium text-[#0B1D3A]">
                        {label}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#0891B2] transition-transform group-hover:translate-x-0.5 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#EAF3FC] border-y border-[#D7E6F5] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Reveal variant="up">
              <div className="h-full bg-white rounded-2xl border border-[#DCE8F5] p-8">
                <div className="w-12 h-12 rounded-xl bg-[#E8F4FC] text-[#0891B2] flex items-center justify-center mb-5">
                  <Target className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#071226] mb-3">
                  Our Mission
                </h2>
                <p className="text-base text-[#4A637D] leading-relaxed">
                  To present electronics and modern technology products through a
                  professional, user-friendly and attractive online shopping experience.
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={100}>
              <div className="h-full bg-white rounded-2xl border border-[#DCE8F5] p-8">
                <div className="w-12 h-12 rounded-xl bg-[#E8F4FC] text-[#0891B2] flex items-center justify-center mb-5">
                  <Eye className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#071226] mb-3">
                  Our Vision
                </h2>
                <p className="text-base text-[#4A637D] leading-relaxed">
                  To build a trusted and easy-to-use electronics platform where customers
                  can discover new technology and explore products with confidence.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal variant="up">
          <div className="mb-10 max-w-xl">
            <p className="text-sm font-semibold text-[#0891B2] mb-1.5">
              Store Highlights
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071226] tracking-tight">
              Why Choose Us?
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} variant="up" delay={idx * 70}>
                <div className="h-full bg-white rounded-xl border border-[#DCE8F5] p-6 hover:-translate-y-1 hover:border-[#06B6D4]/50 hover:shadow-[0_14px_30px_-12px_rgba(7,18,38,0.12)] transition-all duration-300">
                  <div className="w-11 h-11 rounded-lg bg-[#0B1D3A] text-[#22D3EE] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0B1D3A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#516782] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <Reveal variant="zoom">
          <div className="rounded-2xl bg-[#071226] text-white px-6 sm:px-12 py-12 sm:py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                Discover The World Of Technology
              </h2>
              <p className="text-sm sm:text-base text-[#CBE6FA]">
                Browse all eight categories and find the right electronics for your daily
                needs.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products', 'all')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#22D3EE] text-[#050D1C] text-sm font-semibold hover:bg-[#06B6D4] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
