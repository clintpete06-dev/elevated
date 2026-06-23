import React, { useState, useEffect } from 'react';
import { Sparkles, SlidersHorizontal, Search, ShoppingBag, Eye, Heart, X, ChevronRight, Award } from 'lucide-react';
import { Product, CartItem, User } from './types';
import { PRODUCTS, CATEGORIES } from './data';

import Header from './components/Header';
import Slider from './components/Slider';
import Collections from './components/Collections';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import ProductPreviewModal from './components/ProductPreviewModal';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';

export default function App() {
  // Application Interactive States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  // Drawer overlays
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  
  // Showcase lookup modal
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Sorting and limits
  const [sortOrder, setSortOrder] = useState<'default' | 'price-asc' | 'price-desc' | 'rating'>('default');

  // Load initial cart, wishlist, and user from local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('elevated_cart');
    const savedWishlist = localStorage.getItem('elevated_wishlist');
    const savedUser = localStorage.getItem('elevated_user');
    const savedRecent = localStorage.getItem('elevated_recent');

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    if (savedRecent) setRecentlyViewed(JSON.parse(savedRecent));
  }, []);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('elevated_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('elevated_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('elevated_recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('elevated_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('elevated_user');
  };

  const handleAddToCart = (product: Product, selectedSize?: string, priceOffset = 0, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    const finalSize = selectedSize || product.size;
    
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === finalSize
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        // Adjust product price representation inside the cart specifically if sized
        const adjustedProduct = {
          ...product,
          price: product.price + priceOffset,
          size: finalSize
        };
        return [...prev, { product: adjustedProduct, quantity: 1, selectedSize: finalSize }];
      }
    });

    // Auto open cart for confirmation feedback
    setIsCartOpen(true);
  };

  const handleToggleWishlist = (product: Product, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    setWishlist((prev) => {
      const isExist = prev.some((p) => p.id === product.id);
      if (isExist) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const handlePreviewProduct = (product: Product) => {
    setPreviewProduct(product);
    setIsPreviewOpen(true);

    // Track recently viewed products list (distinct list of up to 5)
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 5);
    });
  };

  const handleUpdateQuantity = (id: string, q: number) => {
    if (q <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === id ? { ...item, quantity: q } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  // When checkout completes, increase VIP loyalty points if logged in, then clear bag
  const handleCheckoutPointsAndReset = () => {
    if (currentUser) {
      const totalCost = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
      const pointsAdded = Math.round(totalCost / 10);
      const updatedUser = {
        ...currentUser,
        points: currentUser.points + pointsAdded
      };
      setCurrentUser(updatedUser);
      localStorage.setItem('elevated_user', JSON.stringify(updatedUser));
    }
    
    // Clear cart with slight delay to allow checkout display rendering
    setTimeout(() => {
      setCart([]);
    }, 100);
  };

  // Filter Catalog Products
  const filteredProducts = PRODUCTS.filter((product) => {
    // Category filter
    const matchesCategory = activeCategory ? product.category === activeCategory : true;
    
    // Search input query
    const matchesSearch = searchQuery
      ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    return matchesCategory && matchesSearch;
  });

  // Sort Filtered
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === 'price-asc') return a.price - b.price;
    if (sortOrder === 'price-desc') return b.price - a.price;
    if (sortOrder === 'rating') return b.rating - a.rating;
    return 0; // default
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#EAEAEA]">
      
      {/* Sticky semi-transparent glass header */}
      <Header
        cart={cart}
        wishlist={wishlist}
        currentUser={currentUser}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onSearch={setSearchQuery}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setSearchQuery('');
        }}
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        onPreviewProduct={handlePreviewProduct}
      />

      <main className="flex-grow">
        
        {/* Only display image slider if no specific searches or categories are active */}
        {!activeCategory && !searchQuery ? (
          <>
            <Slider onExploreCategory={(cat) => setActiveCategory(cat)} />
            
            {/* Showroom Collections Departments */}
            <Collections
              onSelectCategory={(catId) => {
                setActiveCategory(catId);
                // Scroll smoothly to shop grid
                const gridElem = document.getElementById('boutique-catalog-stage');
                if (gridElem) gridElem.scrollIntoView({ behavior: 'smooth' });
              }}
              activeCategory={activeCategory}
            />
          </>
        ) : null}

        {/* Catalog Stage Section */}
        <section id="boutique-catalog-stage" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-24">
          
          {/* Breadcrumb Navigation / Active department indicators */}
          <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-[0.2em] text-white/35 mb-6">
            <span className="cursor-pointer hover:text-white" onClick={() => { setActiveCategory(null); setSearchQuery(''); }}>
              MAISON ROOM
            </span>
            <span>/</span>
            <span className="font-semibold text-[#C0C0C0]">
              {activeCategory ? activeCategory.replace('-', ' ') : 'ALL DEPARTMENTS'}
            </span>
            {searchQuery && (
              <>
                <span>/</span>
                <span className="text-white/60 lowercase italic">search: "{searchQuery}"</span>
              </>
            )}
          </div>

          {/* Quick Access Horizontal shortcuts (Reduce user clicks) */}
          <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
            <button
              id="cat-shortcut-all"
              type="button"
              onClick={() => setActiveCategory(null)}
              className={`text-[9px] font-mono tracking-widest uppercase py-2 px-4 rounded-full border transition-all shrink-0 ${
                activeCategory === null
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-white/5 text-white/60 border-white/5 hover:border-white/20'
              }`}
            >
              ALL ITEMS ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = PRODUCTS.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  id={`cat-shortcut-${cat.id}`}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`text-[9px] font-mono tracking-widest uppercase py-2 px-4 rounded-full border transition-all shrink-0 ${
                    isActive
                      ? 'bg-white text-black border-white font-semibold'
                      : 'bg-white/5 text-white/60 border-white/5 hover:border-white/20'
                  }`}
                >
                  {cat.name.replace('Luxury ', '').replace('Premium ', '')} ({count})
                </button>
              );
            })}
          </div>

          {/* Header catalog section controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-light uppercase tracking-widest text-white">
                {activeCategory 
                  ? `${activeCategory.toUpperCase().replace('-', ' ')} GALLERY` 
                  : 'CURATED DISPLAY CHAMBERS'}
              </h3>
              <p className="text-[11px] text-white/40 font-light mt-1 tracking-wide">
                Exhibiting {sortedProducts.length} of {PRODUCTS.length} limited creations.
              </p>
            </div>

            {/* Grid sorting Controls */}
            <div className="flex items-center gap-3 self-start md:self-auto">
              <SlidersHorizontal className="h-4 w-4 text-white/40 shrink-0" />
              <select
                id="catalog-sorting-dropdown"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="bg-[#111111] border border-white/15 focus:border-white/35 text-white text-[10px] font-mono uppercase tracking-wider rounded-lg p-2.5 outline-none cursor-pointer transition-colors"
              >
                <option value="default">SORT: DEFAULT</option>
                <option value="price-asc">VALUE: LOW TO HIGH</option>
                <option value="price-desc">VALUE: HIGH TO LOW</option>
                <option value="rating">CRITICS: BEST REVIEWS</option>
              </select>
            </div>
          </div>

          {/* Master grid (Styled like high-end display stands) */}
          {sortedProducts.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-white/40 block">NO ALIGNED ESSENTIALS</span>
              <p className="text-xs text-white/35 max-w-sm mx-auto">
                No luxury formulations aligned with your specific selectors. Click clear to display the complete boutique.
              </p>
              <button
                id="reset-catalog-filters"
                type="button"
                onClick={() => { setActiveCategory(null); setSearchQuery(''); }}
                className="bg-white/5 border border-white/15 hover:bg-white hover:text-black py-2.5 px-6 rounded-lg text-xs font-mono tracking-widest uppercase transition-colors"
              >
                CLEAR FILTER OUTLINES
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedProducts.map((prod) => (
                <div key={prod.id} className="animate-fade-in">
                  <ProductCard
                    product={prod}
                    isWishlisted={wishlist.some((w) => w.id === prod.id)}
                    onAddToCart={(p, e) => handleAddToCart(p, undefined, 0, e)}
                    onToggleWishlist={(p, e) => handleToggleWishlist(p, e)}
                    onPreview={handlePreviewProduct}
                  />
                </div>
              ))}
            </div>
          )}

        </section>

        {/* Recently Viewed segment (Displays only if user visited some items) */}
        {recentlyViewed.length > 0 && (
          <section className="bg-white/[0.01] border-y border-white/5 py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Heading section */}
              <div className="mb-6">
                <span className="text-[9px] font-mono tracking-[0.3em] text-[#C0C0C0] uppercase font-semibold">
                  YOUR VISITED ARCHIVES
                </span>
                <h4 className="text-md font-display uppercase tracking-wider text-white mt-0.5">
                  Recently Viewed Formulations
                </h4>
              </div>

              {/* Horizontal List items */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {recentlyViewed.map((product) => (
                  <div
                    key={product.id}
                    id={`recent-item-${product.id}`}
                    onClick={() => handlePreviewProduct(product)}
                    className="cursor-pointer group bg-[#0d0d0d] border border-white/5 hover:border-white/20 p-3 rounded-xl transition-all relative flex flex-col justify-between"
                  >
                    <div className="aspect-square rounded-lg overflow-hidden bg-black mb-2 relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transform scale-102 group-hover:scale-106 transition-transform duration-500"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-mono text-white/30 uppercase truncate">{product.brand}</p>
                      <h6 className="text-[11px] text-white/80 font-display truncate font-light leading-tight group-hover:text-white mb-0.5">{product.name}</h6>
                      <p className="text-[10px] font-mono text-white/50">${product.price}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </section>
        )}

      </main>

      {/* Floating Sticky Mobile Quick Cart Trigger Badge (Persistent cart access) */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <button
          id="mobile-persistent-bag-trigger"
          onClick={() => setIsCartOpen(true)}
          className="bg-white text-black p-4 rounded-full shadow-2xl border border-white hover:bg-neutral-200 transition-transform hover:scale-105 flex items-center justify-center relative active:scale-95"
          title="Checkout Bag"
        >
          <ShoppingBag className="h-5.5 w-5.5 stroke-[2.5px]" />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-black text-white font-mono font-bold text-[9px] h-5 w-5 rounded-full flex items-center justify-center border border-white">
              {cart.reduce((a, b) => a + b.quantity, 0)}
            </span>
          )}
        </button>
      </div>

      {/* Slide-out Cart Drawer Overlay (from right) */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        currentUser={currentUser}
        onCheckout={handleCheckoutPointsAndReset}
      />

      {/* Slide-out Wishlist Drawer Overlay (from right) */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveFromWishlist={(p) => handleToggleWishlist(p)}
        onAddToCart={(p) => handleAddToCart(p)}
        onPreview={handlePreviewProduct}
      />

      {/* Interactive Size pricing dialog lookup Preview modal */}
      <ProductPreviewModal
        product={previewProduct}
        isOpen={isPreviewOpen}
        onClose={() => {
          setIsPreviewOpen(false);
          setPreviewProduct(null);
        }}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={previewProduct ? wishlist.some((w) => w.id === previewProduct.id) : false}
      />

      {/* Elegant login authentications portal modal overlay */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        currentUser={currentUser}
      />

      {/* Grand footers display and directories segment */}
      <Footer 
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setSearchQuery('');
          const gridElem = document.getElementById('boutique-catalog-stage');
          if (gridElem) gridElem.scrollIntoView({ behavior: 'smooth' });
        }} 
      />

    </div>
  );
}
