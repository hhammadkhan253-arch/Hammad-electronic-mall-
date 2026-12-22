import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { STORE_CONFIG, type PageId } from '../data/storeConfig';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'categories', label: 'Categories' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      {/* Slim Welcome Top Bar (scrolls away cleanly so mobile sticky stays compact) */}
      <div className="bg-[#050D1C] text-[#CBE6FA] text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <p className="truncate font-medium">{STORE_CONFIG.welcomeBanner}</p>
          <p className="hidden sm:block shrink-0 text-[#8ECAE6] whitespace-nowrap">
            {STORE_CONFIG.tagline}
          </p>
        </div>
      </div>

      {/* Sticky Navigation Bar — 3-Zone Contract */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#071226]/95 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(5,13,28,0.45)] border-b border-white/10'
            : 'bg-[#071226] border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-display text-lg sm:text-xl font-bold tracking-wider text-white whitespace-nowrap shrink-0 hover:text-[#22D3EE] transition-colors"
            aria-label="Hammad Riaz Electronics Home"
          >
            {STORE_CONFIG.logoText}
          </button>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#22D3EE]'
                      : 'text-[#DCEBFA] hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-0.5 bg-[#06B6D4] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#050D1C] bg-[#22D3EE] hover:bg-[#06B6D4] hover:text-white rounded-lg transition-all duration-200 whitespace-nowrap shrink-0"
            >
              Get In Touch
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-[#071226] border-t border-white/10 px-4 pt-3 pb-5 space-y-1 animate-page-enter">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#06B6D4]/15 text-[#22D3EE]'
                      : 'text-[#DCEBFA] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="w-full py-3 rounded-lg text-sm font-semibold text-[#050D1C] bg-[#22D3EE] hover:bg-[#06B6D4] hover:text-white transition-colors"
              >
                Get In Touch
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
