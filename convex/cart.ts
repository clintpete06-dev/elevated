import { v } from 'convex/values';
import { mutation, query } from './_generated/server';

const productSchema = v.object({
  id: v.string(),
  name: v.string(),
  brand: v.string(),
  category: v.union(v.literal('perfumes'), v.literal('skincare'), v.literal('makeup'), v.literal('deodorants'), v.literal('gift-sets')),
  price: v.number(),
  description: v.string(),
  image: v.string(),
  rating: v.number(),
  reviewsCount: v.number(),
  size: v.string(),
  stock: v.number(),
});

export const getCart = query({
  args: { tokenIdentifier: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('cartItems')
      .withIndex('by_user', (q) => q.eq('tokenIdentifier', args.tokenIdentifier))
      .collect();
  },
});

export const setCart = mutation({
  args: {
    tokenIdentifier: v.string(),
    items: v.array(v.object({
      productId: v.string(),
      quantity: v.number(),
      selectedSize: v.optional(v.string()),
      product: productSchema,
    })),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('cartItems')
      .withIndex('by_user', (q) => q.eq('tokenIdentifier', args.tokenIdentifier))
      .collect();

    for (const item of existing) {
      await ctx.db.delete(item._id);
    }

    for (const item of args.items) {
      await ctx.db.insert('cartItems', {
        tokenIdentifier: args.tokenIdentifier,
        ...item,
      });
    }
  },
});

export const addToCart = mutation({
  args: {
    tokenIdentifier: v.string(),
    productId: v.string(),
    quantity: v.number(),
    selectedSize: v.optional(v.string()),
    product: productSchema,
  },
  handler: async (ctx, args) => {
    await ctx.db.insert('cartItems', {
      tokenIdentifier: args.tokenIdentifier,
      productId: args.productId,
      quantity: args.quantity,
      selectedSize: args.selectedSize,
      product: args.product,
    });
  },
});

export const clearCart = mutation({
  args: { tokenIdentifier: v.string() },
  handler: async (ctx, args) => {
    const items = await ctx.db
      .query('cartItems')
      .withIndex('by_user', (q) => q.eq('tokenIdentifier', args.tokenIdentifier))
      .collect();
    for (const item of items) {
      await ctx.db.delete(item._id);
    }
  },
});
