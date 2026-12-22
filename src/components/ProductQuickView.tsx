import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import type { Product } from '../data/products';
import {
  buildProductOrderMessage,
  buildWhatsAppUrl,
  formatPKR,
  STORE_CONFIG,
} from '../data/storeConfig';
import { ProductArtwork } from './ProductArtwork';

interface ProductQuickViewProps {
  product: Product | null;
  price: number;
  onClose: () => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  price,
  onClose,
}) => {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const totalPrice = price * quantity;
  const specItems = product.specs.split('·').map((s) => s.trim()).filter(Boolean);
  const whatsappUrl = buildWhatsAppUrl(
    buildProductOrderMessage(product.name, product.categoryName, price, quantity)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050D1C]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 animate-modal-enter max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/90 text-[#0B1D3A] hover:bg-[#0B1D3A] hover:text-white flex items-center justify-center shadow-sm transition-colors"
          aria-label="Close product preview"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Visual */}
        <div className="aspect-[4/3] md:aspect-auto md:min-h-[360px] w-full bg-[#E8F2FC]">
          <ProductArtwork
            category={product.category}
            artwork={product.artwork}
            name={product.name}
            imageUrl={product.featuredImageUrl}
          />
        </div>

        {/* Right Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#0891B2] mb-2">
              {product.categoryName} · {STORE_CONFIG.logoText}
            </p>
            <h2
              id="quick-view-title"
              className="font-display text-2xl font-bold text-[#071226] leading-tight mb-3"
            >
              {product.name}
            </h2>

            <p className="font-display text-2xl font-bold text-[#0891B2] tabular-nums mb-5">
              {formatPKR(price)}
            </p>

            <div className="space-y-2 mb-6">
              <p className="text-xs font-semibold text-[#516782]">Key highlights</p>
              <ul className="space-y-1.5">
                {specItems.map((spec) => (
                  <li
                    key={spec}
                    className="text-sm text-[#1E3350] flex items-center gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E8F1FA] text-xs text-[#516782] mb-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0891B2] shrink-0" />
                <span>Verified quality</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#0891B2] shrink-0" />
                <span>{STORE_CONFIG.location} &amp; nationwide</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 bg-[#F4F8FC] rounded-lg px-4 py-2.5">
              <span className="text-sm font-medium text-[#0B1D3A]">Quantity</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-md bg-white border border-[#D1E5F7] flex items-center justify-center text-[#0B1D3A] hover:border-[#06B6D4] transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-6 text-center font-semibold text-[#071226] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-8 h-8 rounded-md bg-white border border-[#D1E5F7] flex items-center justify-center text-[#0B1D3A] hover:border-[#06B6D4] transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {quantity > 1 && (
              <div className="flex items-center justify-between text-sm px-1">
                <span className="text-[#516782]">Estimated total</span>
                <span className="font-display font-bold text-[#071226] tabular-nums">
                  {formatPKR(totalPrice)}
                </span>
              </div>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#0B1D3A] hover:bg-[#0891B2] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>

            <p className="text-[11px] text-center text-[#627B98]">
              Prices are editable references and confirmed directly via WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
