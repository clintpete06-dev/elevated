import React from 'react';
import { X, Heart, ShoppingBag, Plus, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemoveFromWishlist: (p: Product) => void;
  onAddToCart: (p: Product) => void;
  onPreview: (p: Product) => void;
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
  onPreview
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md">
          <div className="h-full flex flex-col bg-[#0d0d0d] border-l border-white/10 shadow-2xl relative overflow-hidden">
            
            {/* Gloss Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between glass-premium">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-white/70 fill-white/10" />
                <h4 className="text-md font-display uppercase tracking-widest text-white font-medium">
                  WISHLIST ESSENTIALS
                </h4>
              </div>
              <button
                id="wishlist-close-button"
                onClick={onClose}
                className="p-1.5 text-white/40 hover:text-white rounded-full hover:bg-white/5 transition-colors focus:outline-none"
                title="Close Wishlist"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content list */}
            {wishlist.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 gap-4 text-center">
                <Heart className="h-10 w-10 text-white/10 stroke-1" />
                <p className="text-sm tracking-widest text-white/60 font-medium">WISHLIST IS CURRENTLY EMPTIED</p>
                <p className="text-xs text-white/30 max-w-xs leading-relaxed">
                  As you search our products, flag items of interest to keep them in storage for future review.
                </p>
                <button
                  id="wishlist-start-adding"
                  onClick={onClose}
                  className="mt-4 bg-white/5 border border-white/15 text-white hover:bg-white hover:text-black hover:border-white text-xs font-mono font-medium tracking-widest px-6 py-2.5 rounded-lg transition-colors"
                >
                  EXPLORE BOUTIQUE
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <p className="text-[10px] font-mono tracking-widest text-white/40 text-center uppercase border-b border-white/5 pb-3">
                  STASHED ACCENTS ({wishlist.length})
                </p>

                <div className="space-y-3">
                  {wishlist.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 bg-white/[0.01] border border-white/5 p-3 rounded-xl hover:border-white/15 transition-all group"
                    >
                      {/* Image Clickable for Preview */}
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        onClick={() => { onPreview(product); onClose(); }}
                        className="w-16 h-16 rounded-md object-cover border border-white/10 cursor-pointer hover:opacity-80 transition-opacity"
                      />

                      {/* Info and triggers */}
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] font-mono text-white/40 uppercase block mb-0.5">
                          {product.brand}
                        </span>
                        <h5 
                          onClick={() => { onPreview(product); onClose(); }}
                          className="text-xs font-medium text-white truncate mb-1 hover:underline cursor-pointer"
                        >
                          {product.name}
                        </h5>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-white/80">
                            ${product.price}
                          </span>
                          <span className="text-[9px] text-white/30">
                            ({product.size})
                          </span>
                        </div>
                      </div>

                      {/* Mini Actions */}
                      <div className="flex flex-col gap-2">
                        {/* Quick ADD to BAG */}
                        <button
                          type="button"
                          onClick={() => {
                            onAddToCart(product);
                            onRemoveFromWishlist(product);
                          }}
                          className="p-1.5 rounded-md bg-white hover:bg-neutral-200 text-black border border-transparent transition-colors text-xs font-bold font-mono"
                          title="Move to Checkout Bag"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>

                        {/* DELETE item */}
                        <button
                          type="button"
                          onClick={() => onRemoveFromWishlist(product)}
                          className="p-1.5 rounded-md bg-transparent hover:bg-white/5 text-white/30 hover:text-white/80 transition-colors"
                          title="Remove stash"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer decoration */}
            <div className="p-6 border-t border-white/10 text-center bg-white/[0.01]">
              <div className="text-[9px] text-[#C0C0C0] font-mono flex items-center justify-center gap-1">
                <Sparkles className="h-3 w-3 text-white/50" />
                <span>EXCLUSIVE WISHLIST CLOUD PERSISTENCE DETECTED</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
