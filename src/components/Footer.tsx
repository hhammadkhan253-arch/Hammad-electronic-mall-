import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { CATEGORIES, type CategoryId } from '../data/products';
import { buildWhatsAppUrl, STORE_CONFIG, type PageId } from '../data/storeConfig';

interface FooterProps {
  onNavigate: (page: PageId, category?: CategoryId | 'all') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const quickLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'categories', label: 'Categories' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const whatsappDirect = buildWhatsAppUrl(
    `Hello ${STORE_CONFIG.brandName}, I would like to inquire about your electronics products.`
  );

  return (
    <footer className="bg-[#050D1C] text-[#CBE6FA] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-xl font-bold tracking-wider text-white hover:text-[#22D3EE] transition-colors mb-3 block text-left"
            >
              {STORE_CONFIG.logoText}
            </button>
            <p className="text-sm font-medium text-[#22D3EE] mb-3">
              {STORE_CONFIG.brandName}
            </p>
            <p className="text-sm text-[#9FB9D6] leading-relaxed max-w-xs mb-5">
              Modern smartphones, digital watches, laptops, earbuds, LED TVs, speakers,
              computers, and everyday electronic accessories — ready to explore and order
              directly on WhatsApp.
            </p>
            <a
              href={whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-[#9FB9D6] hover:text-[#22D3EE] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Product Categories
            </h3>
            <ul className="space-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', cat.id)}
                    className="text-sm text-[#9FB9D6] hover:text-[#22D3EE] transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3.5 text-sm text-[#9FB9D6]">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                <a
                  href={`tel:${STORE_CONFIG.displayPhone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {STORE_CONFIG.displayPhone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${STORE_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {STORE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7F9BBD]">
          <p>
            &copy; {new Date().getFullYear()} {STORE_CONFIG.brandName}. All rights reserved.
          </p>
          <p>
            {STORE_CONFIG.location} · Prices shown in Pakistani Rupees (PKR)
          </p>
        </div>
      </div>
    </footer>
  );
};
