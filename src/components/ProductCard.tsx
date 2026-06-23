import React from 'react';
import { Heart, Plus, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onAddToCart: (p: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (p: Product, e: React.MouseEvent) => void;
  onPreview: (p: Product) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  onPreview
}: ProductCardProps) {
  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => onPreview(product)}
      className="cursor-pointer group glass-premium border border-white/10 hover:border-chrome-hover rounded-2xl overflow-hidden shadow-silver-glow hover:shadow-silver-glow-hover transition-all duration-500 relative flex flex-col justify-between h-full transform hover:-translate-y-1 animate-shine-sweep animate-shine-sweep-hover"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-square w-full bg-[#0a0a0a] overflow-hidden border-b border-white/5">
        {/* Wishlist Heart */}
        <button
          id={`wishlist-toggle-${product.id}`}
          type="button"
          onClick={(e) => onToggleWishlist(product, e)}
          className="absolute top-3.5 right-3.5 z-20 p-2.5 rounded-full bg-black/40 hover:bg-black/80 text-white border border-white/5 hover:border-white/20 transition-all focus:outline-none backdrop-blur-sm group/heart shadow-md"
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart
            className={`h-4.5 w-4.5 transition-all ${
              isWishlisted 
                ? 'fill-white text-white scale-110' 
                : 'text-white/70 group-hover/heart:text-white group-hover/heart:scale-105'
            }`}
          />
        </button>

        {/* Quick Preview Hover Overlay Eye Trigger */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
          <span className="flex items-center gap-2 bg-white/10 border border-white/20 text-white font-display text-[10px] tracking-widest py-2 px-4 rounded-full backdrop-blur-md font-semibold transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <Eye className="h-3.5 w-3.5" />
            QUICK PREVIEW
          </span>
        </div>

        {/* Dynamic Zooming Image */}
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 font-light"
        />

        {/* Stock status indicator */}
        {product.stock <= 5 && (
          <span className="absolute bottom-3 left-3 bg-white/10 border border-white/25 text-[8px] font-mono uppercase tracking-[0.1em] text-[#C0C0C0] px-2 py-0.5 rounded backdrop-blur-md">
            LTD STOCK: {product.stock} LEFT
          </span>
        )}
      </div>

      {/* Info Block */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Brand & Category micro row */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] font-mono text-[#C0C0C0] uppercase tracking-widest font-medium truncate">
              {product.brand}
            </span>
            <span className="text-[9px] font-mono text-white/30 truncate uppercase">
              {product.size}
            </span>
          </div>

          {/* Product name */}
          <h5 className="text-sm font-display text-white font-light group-hover:text-white leading-tight tracking-wide line-clamp-1 mb-1">
            {product.name}
          </h5>

          {/* Scent notes or description snips for editorial flavor */}
          {product.category === 'perfumes' && product.notes && (
            <p className="text-[10px] text-white/40 font-light italic truncate">
              {product.notes[0]}
            </p>
          )}
          {product.category !== 'perfumes' && (
            <p className="text-[10px] text-white/40 font-light truncate max-w-[200px]">
              {product.description}
            </p>
          )}
        </div>

        {/* Price and core Quick Add actions */}
        <div className="flex items-center justify-between gap-2 border-t border-white/5 pt-3">
          {/* Price */}
          <div className="flex flex-col">
            <span className="text-xs font-mono font-bold text-[#EAEAEA] tracking-wide">
              ${product.price}.00
            </span>
            {product.price > 200 && (
              <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">
                Comp. Shipping
              </span>
            )}
          </div>

          {/* QUICK ADD CTA button */}
          <button
            id={`quick-add-${product.id}`}
            type="button"
            onClick={(e) => onAddToCart(product, e)}
            className="flex items-center justify-center p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white hover:text-black hover:border-white transition-all duration-300 focus:outline-none relative overflow-hidden group/add"
            title="Quick Add to Cart"
          >
            <Plus className="h-4.5 w-4.5 transition-transform group-hover/add:rotate-90" />
          </button>
        </div>
      </div>
    </div>
  );
}
