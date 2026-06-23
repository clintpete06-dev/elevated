import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.string(),
    vipTier: v.union(v.literal('Silver'), v.literal('Chrome'), v.literal('Platinum'), v.literal('Noir')),
    points: v.number(),
    joinedDate: v.string(),
    tokenIdentifier: v.string(),
  }).index('by_token', ['tokenIdentifier']),

  cartItems: defineTable({
    tokenIdentifier: v.string(),
    productId: v.string(),
    quantity: v.number(),
    selectedSize: v.optional(v.string()),
    product: v.object({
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
    }),
  }).index('by_user', ['tokenIdentifier']),

  wishlists: defineTable({
    tokenIdentifier: v.string(),
    productIds: v.array(v.string()),
  }).index('by_user', ['tokenIdentifier']),

  recentlyViewed: defineTable({
    tokenIdentifier: v.string(),
    productIds: v.array(v.string()),
  }).index('by_user', ['tokenIdentifier']),
});
