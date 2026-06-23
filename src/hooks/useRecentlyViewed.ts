import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api as convexApi } from '../../convex/_generated/api';

const api = convexApi as any;

export function useRecentlyViewed(tokenIdentifier: string | null) {
  const convexRecent = useQuery(api.wishlist.getRecentlyViewed, tokenIdentifier ? { tokenIdentifier } : 'skip');
  const setRecentMutation = useMutation(api.wishlist.setRecentlyViewed);
  const [productIds, setProductIds] = useState<string[]>([]);

  useEffect(() => {
    if (convexRecent) {
      setProductIds((convexRecent as any).productIds || []);
    }
  }, [convexRecent]);

  const addRecent = async (productId: string) => {
    if (!tokenIdentifier) return;
    const updated = [productId, ...productIds.filter((id) => id !== productId)].slice(0, 5);
    setProductIds(updated);
    await setRecentMutation({ tokenIdentifier, productIds: updated });
  };

  return { productIds, addRecent };
}
