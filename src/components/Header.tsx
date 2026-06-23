import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingBag, Heart, User, Sparkles, X, ChevronRight, LogOut, Award } from 'lucide-react';
import { Product, User as UserType, CartItem } from '../types';
import { PRODUCTS } from '../data';

interface HeaderProps {
  cart: CartItem[];
  wishlist: Product[];
  currentUser: UserType | null;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  onSearch: (query: string) => void;
  onSelectCategory: (cat: string | null) => void;
  onPreviewProduct: (product: Product) => void;
  activeCategory: string | null;
  searchQuery: string;
}

export default function Header({
  cart,
  wishlist,
  currentUser,
  onOpenCart,
  onOpenWishlist,
  onOpenAuth,
  onLogout,
  onSearch,
  onSelectCategory,
  onPreviewProduct,
  activeCategory,
  searchQuery
}: HeaderProps) {
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  // Handle outside click to hide suggestions
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalQuery(val);
    onSearch(val);

    if (val.trim().length >= 2) {
      const filtered = PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(val.toLowerCase()) ||
          p.brand.toLowerCase().includes(val.toLowerCase()) ||
          p.category.toLowerCase().includes(val.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSelectSuggestion = (p: Product) => {
    onPreviewProduct(p);
    setShowSuggestions(false);
    setLocalQuery('');
    onSearch('');
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full glass-premium border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => { onSelectCategory(null); onSearch(''); }}>
            <h1 className="text-xl sm:text-2xl font-display font-light uppercase tracking-[0.18em] select-none">
              <span className="silver-gradient-text font-bold">ELEVATED</span>
              <span className="text-white/40 font-extralight ml-1">stores</span>
            </h1>
          </div>

          {/* Search bar inside header */}
          <div className="hidden md:flex flex-1 max-w-md relative" ref={suggestionsRef}>
            <div className="w-full relative">
              <input
                id="header-search-desktop"
                type="text"
                placeholder="Search fragrances, skincare, lipsticks..."
                value={localQuery}
                onChange={handleInputChange}
                onFocus={() => {
                  if (localQuery.trim().length >= 2) setShowSuggestions(true);
                }}
                className="w-full bg-[#111111]/90 border border-white/15 focus:border-white/50 text-white rounded-full py-2.5 pl-11 pr-4 text-xs tracking-wider outline-none transition-all placeholder:text-white/30"
              />
              <Search className="absolute left-4 top-3 text-white/40 h-4.5 w-4.5" />
              {localQuery && (
                <button
                  type="button"
                  id="clear-search-button"
                  onClick={() => {
                    setLocalQuery('');
                    onSearch('');
                    setSuggestions([]);
                    setShowSuggestions(false);
                  }}
                  className="absolute right-4 top-3 text-white/40 hover:text-white transition-colors"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              )}
            </div>

            {/* Smart Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-12 left-0 w-full bg-[#0d0d0d] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50 py-2">
                <div className="px-3 py-1.5 text-[10px] font-display uppercase tracking-widest text-white/40 border-b border-white/5">
                  Suggestions ({suggestions.length})
                </div>
                {suggestions.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectSuggestion(p)}
                    className="w-full text-left px-4 py-2 hover:bg-white/5 flex items-center gap-3 transition-colors group"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-md object-cover border border-white/10"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{p.name}</p>
                      <p className="text-[10px] text-white/40 truncate">{p.brand} · <span className="uppercase">{p.category}</span></p>
                    </div>
                    <span className="text-xs font-mono text-white/60 group-hover:text-white transition-colors">${p.price}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* VIP Status Highlight for Logged In User */}
            {currentUser && (
              <div className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                <Award className="h-4 w-4 text-[#D9D9D9]" />
                <span className="text-[10px] uppercase tracking-wider text-white/70">
                  {currentUser.vipTier} VIP
                </span>
                <span className="text-[10px] font-mono text-white/40">
                  {currentUser.points} pts
                </span>
              </div>
            )}

            {/* Wishlist Icon */}
            <button
              id="wishlist-trigger-button"
              onClick={onOpenWishlist}
              className="p-2 text-white/60 hover:text-white rounded-full hover:bg-white/5 transition-all relative group"
              title="Wishlist"
            >
              <Heart className="h-5.5 w-5.5 transition-transform group-hover:scale-105" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-white animate-pulse" />
              )}
            </button>

            {/* Cart Icon */}
            <button
              id="cart-trigger-button"
              onClick={onOpenCart}
              className="p-2 text-white/60 hover:text-white rounded-full hover:bg-white/5 transition-all relative group"
              title="Shopping Cart"
            >
              <ShoppingBag className="h-5.5 w-5.5 transition-transform group-hover:scale-105" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-white text-black font-mono font-bold text-[9px] h-4.5 w-4.5 rounded-full flex items-center justify-center border border-[#050505]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Profile / Auth Toggle */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  id="profile-trigger-button"
                  onClick={onOpenAuth}
                  className="flex items-center gap-2 text-white/60 hover:text-white p-1 rounded-full hover:bg-white/5 transition-colors"
                  title="My VIP Lounge"
                >
                  <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center font-display text-xs border border-white/20">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                </button>
                <button
                  id="logout-button"
                  onClick={onLogout}
                  className="p-2 text-white/40 hover:text-white/90 rounded-full hover:bg-white/5 transition-colors hidden sm:block"
                  title="Sign Out"
                >
                  <LogOut className="h-4.5 w-4.5" />
                </button>
              </div>
            ) : (
              <button
                id="login-trigger-button"
                onClick={onOpenAuth}
                className="p-2 text-white/60 hover:text-white rounded-full hover:bg-white/5 transition-all relative group"
                title="VIP Login"
              >
                <User className="h-5.5 w-5.5 transition-transform group-hover:scale-105" />
              </button>
            )}

          </div>
        </div>

        {/* Mobile Search Input (Visible only on small screens) */}
        <div className="md:hidden pb-4 relative">
          <div className="relative">
            <input
              id="header-search-mobile"
              type="text"
              placeholder="Search fragrances, skincare..."
              value={localQuery}
              onChange={handleInputChange}
              className="w-full bg-[#111111] border border-white/10 focus:border-white/30 text-white rounded-full py-2 pl-10 pr-4 text-xs tracking-wider outline-none transition-all placeholder:text-white/30"
            />
            <Search className="absolute left-3.5 top-2.5 text-white/40 h-4 w-4" />
          </div>
        </div>

      </div>
    </header>
  );
}
