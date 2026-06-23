import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { CartItem, Product, User } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, q: number) => void;
  onRemoveItem: (id: string) => void;
  currentUser: User | null;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  currentUser,
  onCheckout
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const isEligibleForFreeShipping = subtotal >= 200;
  const shippingFee = subtotal === 0 ? 0 : isEligibleForFreeShipping ? 0 : 25;
  const tax = Math.round(subtotal * 0.0825);
  const total = subtotal + shippingFee + tax;

  const handleStartCheckout = () => {
    if (cart.length === 0) return;
    // Generate order ID
    const randomId = 'ELV-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);
    setCheckedOut(true);
    // Call the check out callback to append points
    onCheckout();
  };

  const handleCloseAndReset = () => {
    setCheckedOut(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop with blur */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={handleCloseAndReset}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md">
          <div className="h-full flex flex-col bg-[#0d0d0d] border-l border-white/10 shadow-2xl relative overflow-hidden">
            
            {/* Gloss Header with chrome look */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between glass-premium">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-white/70" />
                <h4 className="text-md font-display uppercase tracking-widest text-white font-medium">
                  YOUR COUTUR BAG
                </h4>
              </div>
              <button
                id="cart-close-button"
                onClick={handleCloseAndReset}
                className="p-1.5 text-white/40 hover:text-white rounded-full hover:bg-white/5 transition-colors focus:outline-none"
                title="Close bag"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {checkedOut ? (
              /* Success / Receipt Screen */
              <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-between text-center gap-8 bg-[#080808]">
                <div className="my-auto space-y-6">
                  <div className="flex justify-center">
                    <CheckCircle2 className="h-14 w-14 text-white animate-bounce" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-[0.3em] text-[#C0C0C0] uppercase">
                      VIP PLACEMENT CONFIRMED
                    </span>
                    <h5 className="text-xl font-display uppercase font-light tracking-widest text-white">
                      ORDER ESCORTED TO CONCIERGE
                    </h5>
                    <p className="text-xs text-white/40 max-w-xs mx-auto leading-relaxed">
                      Your order has been formatted and queued. A tracking manifesto has been delivered to your VIP dossier.
                    </p>
                  </div>

                  {/* Digital Luxury Receipt representation */}
                  <div className="glass-premium p-4 rounded-xl border border-white/10 text-left font-mono space-y-3 shadow-silver-glow max-w-xs mx-auto text-xs">
                    <div className="flex justify-between text-white/40 border-b border-white/5 pb-2">
                      <span>MANIFEST</span>
                      <span>{orderId}</span>
                    </div>
                    {cart.map((item) => (
                      <div key={item.product.id} className="flex justify-between text-white/70">
                        <span className="truncate max-w-[170px]">{item.product.name} (x{item.quantity})</span>
                        <span>${item.product.price * item.quantity}</span>
                      </div>
                    ))}
                    <div className="border-t border-white/5 pt-2 space-y-1">
                      <div className="flex justify-between text-white/40">
                        <span>EST. TAX / VAT</span>
                        <span>${tax}</span>
                      </div>
                      <div className="flex justify-between text-white/40">
                        <span>SHIPPING</span>
                        <span>{shippingFee === 0 ? 'COMP' : `$${shippingFee}`}</span>
                      </div>
                      <div className="flex justify-between text-white border-t border-white/10 pt-2 font-bold select-all text-xs">
                        <span>TOTAL CHARGED</span>
                        <span>${total}.00</span>
                      </div>
                    </div>
                  </div>

                  {currentUser && (
                    <div className="bg-white/5 border border-white/10 p-3 rounded-lg flex items-center justify-between max-w-xs mx-auto">
                      <div className="text-left">
                        <p className="text-[10px] font-mono text-white/40 uppercase">LOYALTY REWARDS</p>
                        <p className="text-xs text-white font-semibold">Calculated VIP Points Added</p>
                      </div>
                      <span className="text-sm font-mono text-white font-bold">
                        +{Math.round(total / 10)} pts
                      </span>
                    </div>
                  )}
                </div>

                <button
                  id="checkout-success-close"
                  onClick={handleCloseAndReset}
                  className="w-full bg-white hover:bg-neutral-200 text-black py-3.5 rounded-lg text-xs font-display font-semibold tracking-widest uppercase transition-all shadow-md focus:outline-none"
                >
                  RETURN TO NEW DEPARTMENTS
                </button>
              </div>
            ) : cart.length === 0 ? (
              /* Empty state */
              <div className="flex-1 flex flex-col items-center justify-center p-8 gap-4 text-center">
                <ShoppingBag className="h-10 w-10 text-white/20 stroke-1" />
                <p className="text-sm tracking-widest text-white/60 font-medium">YOUR BAG IS CURRENTLY VACANT</p>
                <p className="text-xs text-white/30 max-w-xs">
                  Discover curations from Maison d'Argent, HYDRÈSE skincare, or VÉLOURS cosmetics.
                </p>
                <button
                  id="cart-shop-now"
                  onClick={handleCloseAndReset}
                  className="mt-4 bg-white/5 border border-white/15 text-white hover:bg-white hover:text-black hover:border-white text-xs font-mono font-medium tracking-widest px-6 py-2.5 rounded-lg transition-colors"
                >
                  START CURANTING
                </button>
              </div>
            ) : (
              /* Cart item list */
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {/* Free shipping banner progress tracker */}
                  <div className="bg-white/5 border border-white/10 p-3.5 rounded-xl text-center space-y-2">
                    <p className="text-[10px] font-mono tracking-widest text-[#C0C0C0]">
                      {isEligibleForFreeShipping 
                        ? 'COMPLIMENTARY SHIPPING GRANTED' 
                        : `ADD $${200 - subtotal}.00 FOR COMPLIMENTARY SHIPPING`}
                    </p>
                    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-white transition-all duration-300"
                        style={{ width: `${Math.min((subtotal / 200) * 100, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Cargo mapping list */}
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-3 bg-white/[0.02] border border-white/5 p-3 rounded-xl hover:border-white/15 transition-all group"
                      >
                        {/* Thumbnail image */}
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 rounded-md object-cover border border-white/10"
                        />

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <span className="text-[9px] font-mono text-white/40 uppercase block mb-0.5">
                            {item.product.brand}
                          </span>
                          <h5 className="text-xs font-medium text-white truncate mb-1">
                            {item.product.name}
                          </h5>
                          <span className="text-[10px] font-mono text-[#C0C0C0] bg-white/5 px-1.5 py-0.5 rounded">
                            {item.product.size}
                          </span>
                        </div>

                        {/* Quantity Counter & Trash */}
                        <div className="flex flex-col items-end gap-2.5">
                          <span className="text-xs font-mono text-white/90">
                            ${item.product.price * item.quantity}.00
                          </span>
                          
                          <div className="flex items-center gap-2">
                            {/* Counter box */}
                            <div className="flex items-center border border-white/10 rounded-md overflow-hidden bg-black/40">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                className="p-1 hover:bg-white/5 text-white/50 hover:text-white transition-colors"
                                title="Decrease"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2 text-[10px] font-mono text-white font-medium select-none min-w-[14px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="p-1 hover:bg-white/5 text-white/50 hover:text-white transition-colors"
                                title="Increase"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            {/* Trash delete */}
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.product.id)}
                              className="p-1 text-white/30 hover:text-white/80 rounded transition-colors"
                              title="Delete Item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sticky pricing summary footer pane */}
                <div className="p-6 border-t border-white/10 space-y-4 bg-white/[0.01]">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-white/50">
                      <span>SUBTOTAL</span>
                      <span className="font-mono">${subtotal}.00</span>
                    </div>
                    <div className="flex justify-between text-white/50">
                      <span>EST. SALES TAX</span>
                      <span className="font-mono">${tax}.00</span>
                    </div>
                    <div className="flex justify-between text-white/50">
                      <span>SIGNATURE DELIVERY</span>
                      <span className="font-mono">
                        {shippingFee === 0 ? 'COMPLIMENTARY' : `$${shippingFee}.00`}
                      </span>
                    </div>
                    <div className="flex justify-between text-white border-t border-white/5 pt-3 font-semibold text-sm">
                      <span>ESTIMATED TOTAL</span>
                      <span className="font-mono silver-gradient-text font-bold">${total}.00</span>
                    </div>
                  </div>

                  {currentUser ? (
                    <div className="text-[10px] text-[#C0C0C0] text-center bg-white/5 py-1.5 px-3 rounded-md font-mono flex items-center justify-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                      <span>SECURE CHECKOUT - VIP MEMBERSHIP DETECTED</span>
                    </div>
                  ) : (
                    <div className="text-[10px] text-white/30 text-center font-light leading-relaxed">
                      Check out as guest or login to append <span className="font-semibold text-white/70">{Math.round(total / 10)} VIP points</span> to your dossier.
                    </div>
                  )}

                  {/* CHECKOUT CONTROLS */}
                  <button
                    id="checkout-finalize-button"
                    type="button"
                    onClick={handleStartCheckout}
                    className="w-full flex items-center justify-center gap-2 bg-white text-black hover:bg-[#D9D9D9] py-4 rounded-lg font-display text-xs font-semibold tracking-[0.2em] transition-all relative overflow-hidden group shadow-md"
                  >
                    <span>SECURE CHECKOUT</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
