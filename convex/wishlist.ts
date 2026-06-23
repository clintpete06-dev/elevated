import { v } from 'convex/values';
import { mutation, query } from './_generated/server';

export const getWishlist = query({
  args: { tokenIdentifier: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('wishlists')
      .withIndex('by_user', (q) => q.eq('tokenIdentifier', args.tokenIdentifier))
      .first();
  },
});

export const setWishlist = mutation({
  args: {
    tokenIdentifier: v.string(),
    productIds: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('wishlists')
      .withIndex('by_user', (q) => q.eq('tokenIdentifier', args.tokenIdentifier))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, { productIds: args.productIds });
    } else {
      await ctx.db.insert('wishlists', {
        tokenIdentifier: args.tokenIdentifier,
        productIds: args.productIds,
      });
    }
  },
});

export const getRecentlyViewed = query({
  args: { tokenIdentifier: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('recentlyViewed')
      .withIndex('by_user', (q) => q.eq('tokenIdentifier', args.tokenIdentifier))
      .first();
  },
});

export const setRecentlyViewed = mutation({
  args: {
    tokenIdentifier: v.string(),
    productIds: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('recentlyViewed')
      .withIndex('by_user', (q) => q.eq('tokenIdentifier', args.tokenIdentifier))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, { productIds: args.productIds });
    } else {
      await ctx.db.insert('recentlyViewed', {
        tokenIdentifier: args.tokenIdentifier,
        productIds: args.productIds,
      });
    }
  },
});
