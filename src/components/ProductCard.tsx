import React from 'react';
import { MessageCircle } from 'lucide-react';
import type { Product } from '../data/products';
import {
  buildProductOrderMessage,
  buildWhatsAppUrl,
  formatPKR,
} from '../data/storeConfig';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  price: number;
  onQuickView: (product: Product) => void;
  useRealImageIfFeatured?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  price,
  onQuickView,
  useRealImageIfFeatured = false,
}) => {
  const whatsappUrl = buildWhatsAppUrl(
    buildProductOrderMessage(product.name, product.categoryName, price, 1)
  );

  return (
    <article className="group flex flex-col h-full bg-white rounded-xl border border-[#DCE8F5] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#06B6D4]/50 hover:shadow-[0_18px_38px_-14px_rgba(7,18,38,0.16)]">
      {/* Visual Area — consistent 4:3 ratio */}
      <button
        type="button"
        onClick={() => onQuickView(product)}
        className="relative aspect-[4/3] w-full overflow-hidden text-left block focus-visible:outline-offset-[-2px]"
        aria-label={`View details for ${product.name}`}
      >
        <ProductArtwork
          category={product.category}
          artwork={product.artwork}
          name={product.name}
          imageUrl={useRealImageIfFeatured ? product.featuredImageUrl : undefined}
        />
        <span className="sr-only">Open quick view</span>
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        <p className="text-xs font-medium text-[#0891B2] mb-1.5 truncate">
          {product.categoryName}
        </p>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="text-left group/title mb-1.5"
        >
          <h3 className="font-display text-base font-semibold text-[#0B1D3A] leading-snug line-clamp-2 group-hover/title:text-[#0891B2] transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="text-xs text-[#516782] leading-relaxed mb-4 line-clamp-1">
          {product.specs}
        </p>

        <div className="mt-auto pt-3.5 border-t border-[#E8F1FA] space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#627B98]">Price</span>
            <span className="font-display text-lg font-bold text-[#071226] tabular-nums whitespace-nowrap">
              {formatPKR(price)}
            </span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#0B1D3A] text-white text-sm font-semibold hover:bg-[#0891B2] transition-colors duration-200 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
};
