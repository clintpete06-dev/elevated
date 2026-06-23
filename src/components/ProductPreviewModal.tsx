import React, { useState } from 'react';
import { X, Heart, ShoppingBag, Sparkles, Star, ShieldCheck, RefreshCw } from 'lucide-react';
import { Product } from '../types';

interface ProductPreviewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (p: Product, size: string, priceOffset: number) => void;
  onToggleWishlist: (p: Product) => void;
  isWishlisted: boolean;
}

const SIZES_FOR_CATEGORY = {
  perfumes: ['50ml', '100ml', '150ml'],
  skincare: ['30ml', '50ml', '100ml'],
  makeup: ['Regular size', 'Travel size'],
  deodorants: ['75g', '150g'],
  'gift-sets': ['Signature Size']
};

export default function ProductPreviewModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted
}: ProductPreviewModalProps) {
  const [selectedSize, setSelectedSize] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'ingredients' | 'reviews'>('overview');

  // Sync size selection
  React.useEffect(() => {
    if (product) {
      setSelectedSize(product.size);
      setActiveTab('overview');
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const sizeOptions = SIZES_FOR_CATEGORY[product.category] || [product.size];

  // Dynamic price offsetting based on selection
  let priceAdjust = 0;
  if (selectedSize !== product.size) {
    const defaultIndex = sizeOptions.indexOf(product.size);
    const selectedIndex = sizeOptions.indexOf(selectedSize);
    priceAdjust = (selectedIndex - defaultIndex) * 45; // custom price jumps
  }
  const finalPrice = Math.max(product.price + priceAdjust, 15);

  const handleAddWithSelected = () => {
    onAddToCart(product, selectedSize, priceAdjust);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      <div className="flex items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8">
        {/* Modal Main container */}
        <div className="relative w-full max-w-4xl bg-[#0d0d0d] rounded-[32px] overflow-hidden border border-white/10 shadow-2xl flex flex-col md:flex-row group/modal">
          
          {/* Close button top right */}
          <button
            id="preview-close-button"
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2 text-white/50 hover:text-white bg-black/40 hover:bg-black/80 rounded-full border border-white/10 transition-colors focus:outline-none"
            title="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Left half: Cinematic Image Stage */}
          <div className="md:w-1/2 aspect-square md:aspect-auto md:min-h-[500px] bg-black relative overflow-hidden border-b md:border-b-0 md:border-r border-white/10">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-transparent z-1 pointer-events-none" />
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transform group-hover/modal:scale-103 transition-transform duration-1000"
            />
            {/* VIP highlight badge on image */}
            <div className="absolute top-4 left-4 z-10 bg-black/50 border border-white/15 px-3 py-1.5 rounded-full backdrop-blur-md flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-white/70" />
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#C0C0C0]">
                ELEVATED EXCLUSIVE
              </span>
            </div>
          </div>

          {/* Right half: Content block */}
          <div className="md:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6 overflow-y-auto">
            <div>
              {/* Category, Brand */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-mono text-[#C0C0C0] uppercase tracking-[0.3em] font-semibold">
                  {product.brand}
                </span>
                <span className="text-white/20 text-xs">•</span>
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                  {product.category}
                </span>
              </div>

              {/* Title name */}
              <h4 className="text-2xl sm:text-3xl font-display font-light uppercase tracking-wider text-white mb-2 leading-tight">
                {product.name}
              </h4>

              {/* Stars & Reviews */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-white">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-white stroke-white' : 'text-white/20'}`} 
                    />
                  ))}
                </div>
                <span className="text-xs font-mono font-bold text-white/70">{product.rating}</span>
                <span className="text-[10px] uppercase font-mono text-white/30">({product.reviewsCount} verified reviews)</span>
              </div>

              {/* Mini Tabs for Details */}
              <div className="flex border-b border-white/10 mb-4 gap-4 text-[10px] font-display uppercase tracking-widest">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`pb-2 focus:outline-none transition-all ${activeTab === 'overview' ? 'text-white border-b border-white font-semibold' : 'text-white/40 hover:text-white/80'}`}
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('ingredients')}
                  className={`pb-2 focus:outline-none transition-all ${activeTab === 'ingredients' ? 'text-white border-b border-white font-semibold' : 'text-white/40 hover:text-white/80'}`}
                >
                  Ingredients
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-2 focus:outline-none transition-all ${activeTab === 'reviews' ? 'text-white border-b border-white font-semibold' : 'text-white/40 hover:text-white/80'}`}
                >
                  VIP Reviews
                </button>
              </div>

              {/* Tab Outputs */}
              {activeTab === 'overview' && (
                <div className="space-y-4 text-xs tracking-wide leading-relaxed text-white/70 font-light">
                  <p>{product.description}</p>
                  
                  {/* Fragrance notes display (Only for perfumes/deodorants) */}
                  {product.notes && (
                    <div className="bg-white/5 border border-white/5 p-3 rounded-xl space-y-1.5 mt-3">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-[#C0C0C0] font-semibold">
                        SENSORY NOTES PYRAMID
                      </p>
                      <div className="grid grid-cols-1 gap-1 text-[11px]">
                        {product.notes.map((note, idx) => (
                          <div key={idx} className="flex gap-2">
                            <span className="text-white/30 font-mono">▸</span>
                            <span className="text-white/80 font-mono text-[10px]">{note}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'ingredients' && (
                <div className="space-y-3">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">
                    DERMATOLOGIC FORMULARY / TRACE COMPOSITION
                  </p>
                  <p className="text-[11px] text-white/60 leading-relaxed font-light mb-4">
                    Strictly formulated without parabens, phthalates, endocrine disruptors, or sulfates. Made with sustainable eco-conscious bases.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(product.ingredients || ['Alcohol Denat.', 'Fragrance Oils', 'Aqua Water']).map((ing, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] font-mono bg-white/5 border border-white/5 text-white/80 px-2 py-1 rounded"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-3">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2">
                    MOST RECENT MEMBER LOGS
                  </p>
                  <div className="space-y-3 max-h-[140px] overflow-y-auto pr-2">
                    <div className="bg-white/[0.01] border border-white/5 p-2 rounded text-[11px]">
                      <div className="flex justify-between text-white/40 mb-1">
                        <span className="font-mono uppercase text-[9px]">S. VANCE · PLATINUM VIP</span>
                        <span>★★★★★</span>
                      </div>
                      <p className="text-white/70 italic font-light">"Absolute showstopper. The cold aldehyde notes combined with liquid dark metals yields a pristine sensory veil that persists beautifully deep into the night."</p>
                    </div>
                    <div className="bg-white/[0.01] border border-white/5 p-2 rounded text-[11px]">
                      <div className="flex justify-between text-white/40 mb-1">
                        <span className="font-mono uppercase text-[9px]">DR. K. AL-TAYEB · NOIR VIP</span>
                        <span>★★★★★</span>
                      </div>
                      <p className="text-white/70 italic font-light">"An exquisite restoration molecule formulation. The subtle silver light-reflectors give a flawless camera-ready silk finish immediately after application."</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Dynamic Size Selection Buttons */}
              <div className="mt-6">
                <span className="text-[10px] font-mono text-[#C0C0C0] uppercase tracking-widest font-semibold block mb-2.5">
                  SELECT VOLUME / SIZING:
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {sizeOptions.map((size) => {
                    const isSelected = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`text-[10px] font-mono tracking-widest uppercase py-2 px-4 rounded-lg border transition-all ${
                          isSelected
                            ? 'bg-white text-black border-white font-bold'
                            : 'bg-black/40 text-white/60 border-white/10 hover:border-white/30'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Price & Purchase Drawer Action Row */}
            <div className="border-t border-white/10 pt-5 mt-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                    RETAIL VALUE (INC. VAT)
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-mono font-bold text-white tracking-tight">
                      ${finalPrice}.00
                    </span>
                    {priceAdjust !== 0 && (
                      <span className="text-[9px] font-mono text-white/30">
                        (${product.price} basic + ${priceAdjust} size offset)
                      </span>
                    )}
                  </div>
                </div>

                <span className="text-[9px] font-mono text-[#C0C0C0] uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Garantie Authentique
                </span>
              </div>

              {/* Action Buttons Row */}
              <div className="flex gap-3">
                {/* Add to bag */}
                <button
                  id="preview-add-to-cart"
                  type="button"
                  onClick={handleAddWithSelected}
                  className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-neutral-200 text-black py-4 rounded-xl text-xs font-display font-semibold tracking-widest uppercase transition-all shadow-md group/b"
                >
                  <ShoppingBag className="h-4.5 w-4.5" />
                  <span>ADD TO COUTUR BAG</span>
                </button>

                {/* Wishlist toggle */}
                <button
                  id="preview-wishlist-toggle"
                  type="button"
                  onClick={() => onToggleWishlist(product)}
                  className={`p-4 rounded-xl border transition-colors ${
                    isWishlisted 
                      ? 'bg-transparent text-white border-white' 
                      : 'bg-transparent text-white/50 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                  title={isWishlisted ? "Remove stash" : "Keep stash"}
                >
                  <Heart className={`h-4.5 w-4.5 ${isWishlisted ? 'fill-white text-white' : ''}`} />
                </button>
              </div>

              {/* Shipping notes */}
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-white/40 font-light mt-1">
                <RefreshCw className="h-3 w-3" />
                <span>Complimentary signature delivery on purchases exceeding $200.00.</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
