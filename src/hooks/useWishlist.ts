import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api as convexApi } from '../../convex/_generated/api';

const api = convexApi as any;

export function useWishlist(tokenIdentifier: string | null) {
  const convexWishlist = useQuery(api.wishlist.getWishlist, tokenIdentifier ? { tokenIdentifier } : 'skip');
  const setWishlistMutation = useMutation(api.wishlist.setWishlist);
  const [productIds, setProductIds] = useState<string[]>([]);

  useEffect(() => {
    if (convexWishlist) {
      setProductIds((convexWishlist as any).productIds || []);
    }
  }, [convexWishlist]);

  const toggleWishlist = async (productId: string) => {
    if (!tokenIdentifier) return;
    const updated = productIds.includes(productId)
      ? productIds.filter((id) => id !== productId)
      : [...productIds, productId];
    setProductIds(updated);
    await setWishlistMutation({ tokenIdentifier, productIds: updated });
  };

  const isWishlisted = (productId: string) => productIds.includes(productId);

  return { productIds, toggleWishlist, isWishlisted };
}
