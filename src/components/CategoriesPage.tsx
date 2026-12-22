import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, getCategoryCount, type CategoryId } from '../data/products';
import { type PageId } from '../data/storeConfig';
import { ProductArtwork } from './ProductArtwork';
import { Reveal } from './Reveal';

interface CategoriesPageProps {
  onNavigate: (page: PageId, category?: CategoryId | 'all') => void;
}

const ORDERED_CATEGORY_IDS: CategoryId[] = [
  'watches',
  'mobiles',
  'laptops',
  'earbuds',
  'tvs',
  'speakers',
  'computers',
  'chargers',
];

export const CategoriesPage: React.FC<CategoriesPageProps> = ({ onNavigate }) => {
  const orderedCategories = ORDERED_CATEGORY_IDS.map((id) =>
    CATEGORIES.find((cat) => cat.id === id)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="animate-page-enter">
      {/* Page Hero */}
      <section className="bg-[#071226] text-white py-14 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#22D3EE] mb-2">
            Eight Curated Departments
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            Product Categories
          </h1>
          <p className="text-base text-[#CBE6FA] max-w-2xl leading-relaxed">
            Browse modern consumer electronics organized across eight clear collections.
            Select any department to view all ten models and order directly on WhatsApp.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {orderedCategories.map((cat, idx) => (
            <Reveal key={cat.id} variant="up" delay={(idx % 4) * 65}>
              <article className="group flex flex-col h-full bg-white rounded-xl border border-[#DCE8F5] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#06B6D4]/60 hover:shadow-[0_20px_42px_-16px_rgba(7,18,38,0.16)]">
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

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-medium text-[#0891B2] mb-1.5 tabular-nums">
                    {getCategoryCount(cat.id)} models available
                  </p>
                  <h2 className="font-display text-lg font-bold text-[#0B1D3A] mb-2">
                    {cat.name}
                  </h2>
                  <p className="text-sm text-[#516782] leading-relaxed mb-6 flex-1">
                    {cat.shortDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', cat.id)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#0B1D3A] text-white text-sm font-semibold hover:bg-[#0891B2] transition-colors duration-200"
                  >
                    <span>Explore Now</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};
