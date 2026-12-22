import React, { useMemo, useState } from 'react';
import {
  Search,
  X,
  ExternalLink,
  SlidersHorizontal,
  RotateCcw,
  Pencil,
  Check,
} from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  type CategoryId,
  type Product,
} from '../data/products';
import { EXTERNAL_CATEGORY_LINKS, formatPKR } from '../data/storeConfig';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

interface ProductsPageProps {
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (category: CategoryId | 'all') => void;
  onQuickView: (product: Product) => void;
  getPrice: (product: Product) => number;
  onUpdatePrice: (productId: string, newPrice: number) => void;
  onResetPrices: () => void;
  hasCustomPrices: boolean;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export const ProductsPage: React.FC<ProductsPageProps> = ({
  selectedCategory,
  onSelectCategory,
  onQuickView,
  getPrice,
  onUpdatePrice,
  onResetPrices,
  hasCustomPrices,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceEditorOpen, setPriceEditorOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.categoryName.toLowerCase().includes(q) ||
        product.specs.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => getPrice(a) - getPrice(b));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => getPrice(b) - getPrice(a));
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [selectedCategory, searchQuery, sortBy, getPrice]);

  const clearFilters = () => {
    setSearchQuery('');
    onSelectCategory('all');
    setSortBy('featured');
  };

  return (
    <div className="animate-page-enter">
      {/* Page Hero */}
      <section className="bg-[#071226] text-white py-14 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#22D3EE] mb-2">
            Complete Electronics Catalogue
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            Our Products
          </h1>
          <p className="text-base text-[#CBE6FA] max-w-2xl leading-relaxed">
            Explore 80 electronics across eight categories — 10 unique models in every
            department. Search by name, filter by category, and order directly on
            WhatsApp.
          </p>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        <div className="bg-white rounded-xl border border-[#DCE8F5] p-4 sm:p-5 space-y-5">
          {/* Search + Sort + Price Manager */}
          <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
            <div className="relative flex-1 max-w-lg">
              <Search className="w-4 h-4 text-[#627B98] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products by name, model, or spec..."
                aria-label="Search products"
                className="w-full h-11 pl-10 pr-10 rounded-lg bg-[#F4F8FC] border border-[#DCE8F5] text-sm text-[#0B1D3A] placeholder:text-[#7A92AD] focus:bg-white focus:border-[#06B6D4] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#627B98] hover:text-[#0B1D3A]"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#627B98] shrink-0" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort products"
                  className="h-11 px-3 rounded-lg bg-[#F4F8FC] border border-[#DCE8F5] text-sm font-medium text-[#0B1D3A] focus:bg-white focus:border-[#06B6D4] focus:outline-none"
                >
                  <option value="featured">Default Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setPriceEditorOpen((prev) => !prev)}
                className={`h-11 px-4 rounded-lg border text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                  priceEditorOpen
                    ? 'bg-[#0B1D3A] border-[#0B1D3A] text-white'
                    : 'bg-white border-[#DCE8F5] text-[#0B1D3A] hover:border-[#06B6D4]'
                }`}
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>{priceEditorOpen ? 'Done Editing Prices' : 'Edit Prices'}</span>
              </button>
            </div>
          </div>

          {/* 9 Category Filter Buttons */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="Filter products by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => onSelectCategory('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                selectedCategory === 'all'
                  ? 'bg-[#0B1D3A] text-white shadow-sm'
                  : 'bg-[#F0F6FC] text-[#354E6B] hover:bg-[#E1EEFA] hover:text-[#0B1D3A]'
              }`}
            >
              All Products
            </button>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                    active
                      ? 'bg-[#0B1D3A] text-white shadow-sm'
                      : 'bg-[#F0F6FC] text-[#354E6B] hover:bg-[#E1EEFA] hover:text-[#0B1D3A]'
                  }`}
                >
                  {cat.filterLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inline Editable Price Drawer (satisfies editable PKR pricing requirement) */}
        {priceEditorOpen && (
          <div className="mt-4 bg-[#EAF3FC] rounded-xl border border-[#C6DEF4] p-5 animate-page-enter">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display text-base font-semibold text-[#071226]">
                  Editable PKR Price List
                </h2>
                <p className="text-xs text-[#4A637D]">
                  Adjust any product price below — updates appear instantly on product
                  cards and WhatsApp order messages and save in your browser.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {hasCustomPrices && (
                  <button
                    type="button"
                    onClick={onResetPrices}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#C6DEF4] text-xs font-semibold text-[#0B1D3A] hover:border-[#06B6D4] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Defaults</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPriceEditorOpen(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B1D3A] text-xs font-semibold text-white hover:bg-[#0891B2] transition-colors"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Done</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-80 overflow-y-auto pr-1">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 bg-white rounded-lg px-3 py-2 border border-[#DCE8F5]"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0B1D3A] truncate">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-[#627B98]">{product.categoryName}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-xs text-[#627B98]">Rs.</span>
                    <input
                      type="number"
                      min={0}
                      step={100}
                      value={getPrice(product)}
                      onChange={(e) => {
                        const parsed = Number(e.target.value);
                        if (!Number.isNaN(parsed) && parsed >= 0) {
                          onUpdatePrice(product.id, parsed);
                        }
                      }}
                      aria-label={`Price for ${product.name}`}
                      className="w-24 h-8 px-2 rounded border border-[#D1E5F7] text-xs font-semibold text-[#071226] tabular-nums text-right focus:border-[#06B6D4] focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live Result Summary */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#516782]">
          <p className="tabular-nums">
            Showing <strong className="text-[#071226]">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'}
            {selectedCategory !== 'all'
              ? ` in ${CATEGORIES.find((c) => c.id === selectedCategory)?.name}`
              : ''}
            {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
            {hasCustomPrices ? ' · Custom prices active' : ''}
          </p>

          {(selectedCategory !== 'all' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-semibold text-[#0891B2] hover:text-[#0B1D3A] transition-colors"
            >
              Reset filters
            </button>
          )}
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#DCE8F5] py-16 px-6 text-center">
            <h2 className="font-display text-xl font-semibold text-[#071226] mb-2">
              No matching products found
            </h2>
            <p className="text-sm text-[#516782] mb-6 max-w-md mx-auto">
              Try searching a different model name or switch back to all categories to
              browse the full catalog of {PRODUCTS.length} items.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1D3A] text-white text-sm font-semibold hover:bg-[#0891B2] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Show All Products</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                price={getPrice(product)}
                onQuickView={onQuickView}
                useRealImageIfFeatured={false}
              />
            ))}
          </div>
        )}

        <p className="mt-8 text-xs text-center text-[#627B98]">
          Prices shown in Pakistani Rupees ({formatPKR(0).split(' ')[0]}) are editable
          reference rates and may vary by stock or model configuration.
        </p>
      </section>

      {/* External Additional Category Links — strictly inside Products section */}
      <section className="bg-[#EAF3FC] border-t border-[#D7E6F5] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="up">
            <div className="mb-8 max-w-2xl">
              <p className="text-sm font-semibold text-[#0891B2] mb-1.5">
                Partner Catalog Links
              </p>
              <h2 className="font-display text-2xl font-bold text-[#071226] mb-2">
                Additional External Categories
              </h2>
              <p className="text-sm text-[#516782] leading-relaxed">
                Explore these supplementary product categories on an external partner
                storefront. Each link opens safely in a new browser tab.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXTERNAL_CATEGORY_LINKS.map((link, idx) => (
              <Reveal key={link.id} variant="up" delay={idx * 60}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col h-full bg-white rounded-xl border border-[#DCE8F5] p-5 hover:border-[#06B6D4] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-12px_rgba(7,18,38,0.12)] transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display text-base font-semibold text-[#0B1D3A] group-hover:text-[#0891B2] transition-colors">
                      {link.title}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="text-sm text-[#516782] leading-relaxed mb-4 flex-1">
                    {link.description}
                  </p>
                  <span className="text-xs font-semibold text-[#0891B2] group-hover:underline">
                    Open external category
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
