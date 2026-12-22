import { useCallback, useEffect, useState } from 'react';
import { type CategoryId, type Product } from './data/products';
import { type PageId } from './data/storeConfig';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ProductsPage } from './components/ProductsPage';
import { CategoriesPage } from './components/CategoriesPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { ProductQuickView } from './components/ProductQuickView';

const PRICE_STORAGE_KEY = 'hre_custom_prices_v1';

const VALID_PAGES: PageId[] = ['home', 'products', 'categories', 'about', 'contact'];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').split('/')[0] as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [customPrices, setCustomPrices] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(PRICE_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PRICE_STORAGE_KEY, JSON.stringify(customPrices));
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  }, [customPrices]);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setActivePage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageId, category?: CategoryId | 'all') => {
    setActivePage(page);
    if (category) {
      setSelectedCategory(category);
    }
    window.history.replaceState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const getPrice = useCallback(
    (product: Product) => {
      const override = customPrices[product.id];
      return typeof override === 'number' && !Number.isNaN(override)
        ? override
        : product.price;
    },
    [customPrices]
  );

  const handleUpdatePrice = useCallback((productId: string, newPrice: number) => {
    setCustomPrices((prev) => ({ ...prev, [productId]: newPrice }));
  }, []);

  const handleResetPrices = useCallback(() => {
    setCustomPrices({});
  }, []);

  const hasCustomPrices = Object.keys(customPrices).length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FC] text-[#0B1D3A]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onQuickView={setQuickViewProduct}
            getPrice={getPrice}
          />
        )}

        {activePage === 'products' && (
          <ProductsPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onQuickView={setQuickViewProduct}
            getPrice={getPrice}
            onUpdatePrice={handleUpdatePrice}
            onResetPrices={handleResetPrices}
            hasCustomPrices={hasCustomPrices}
          />
        )}

        {activePage === 'categories' && (
          <CategoriesPage onNavigate={handleNavigate} />
        )}

        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProductQuickView
        product={quickViewProduct}
        price={quickViewProduct ? getPrice(quickViewProduct) : 0}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
