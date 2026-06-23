import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api as convexApi } from '../../convex/_generated/api';
import { CartItem, Product } from '../types';

const api = convexApi as any;

export function useCart(tokenIdentifier: string | null) {
  const convexCart = useQuery(api.cart.getCart, tokenIdentifier ? { tokenIdentifier } : 'skip');
  const setCartMutation = useMutation(api.cart.setCart);

  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    if (convexCart) {
      setCart(
        (convexCart as any[]).map((item: any) => ({
          product: item.product as Product,
          quantity: item.quantity,
          selectedSize: item.selectedSize,
        }))
      );
    }
  }, [convexCart]);

  const syncCart = async (items: CartItem[]) => {
    if (!tokenIdentifier) return;
    setCart(items);
    await setCartMutation({
      tokenIdentifier,
      items: items.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        product: item.product,
      })),
    });
  };

  const addToCart = (product: Product, selectedSize?: string) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.selectedSize === (selectedSize || product.size)
      );
      if (existing) {
        const updated = prev.map((item) =>
          item.product.id === product.id && item.selectedSize === (selectedSize || product.size)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        syncCart(updated);
        return updated;
      }
      const updated = [
        ...prev,
        {
          product: { ...product, size: selectedSize || product.size },
          quantity: 1,
          selectedSize: selectedSize || product.size,
        },
      ];
      syncCart(updated);
      return updated;
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCart((prev) => {
      const updated = prev
        .map((item) => (item.product.id === productId ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0);
      syncCart(updated);
      return updated;
    });
  };

  const removeItem = (productId: string) => {
    setCart((prev) => {
      const updated = prev.filter((item) => item.product.id !== productId);
      syncCart(updated);
      return updated;
    });
  };

  const clearCart = async () => {
    setCart([]);
    if (tokenIdentifier) {
      await setCartMutation({ tokenIdentifier, items: [] });
    }
  };

  return { cart, setCart, addToCart, updateQuantity, removeItem, clearCart };
}
