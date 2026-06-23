import { v } from 'convex/values';
import { mutation, query } from './_generated/server';

export const getByToken = query({
  args: { tokenIdentifier: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('users')
      .withIndex('by_token', (q) => q.eq('tokenIdentifier', args.tokenIdentifier))
      .first();
  },
});

export const upsert = mutation({
  args: {
    tokenIdentifier: v.string(),
    email: v.string(),
    name: v.string(),
    vipTier: v.union(v.literal('Silver'), v.literal('Chrome'), v.literal('Platinum'), v.literal('Noir')),
    points: v.number(),
    joinedDate: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('users')
      .withIndex('by_token', (q) => q.eq('tokenIdentifier', args.tokenIdentifier))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, {
        email: args.email,
        name: args.name,
        vipTier: args.vipTier,
        points: args.points,
      });
      return existing._id;
    }

    return await ctx.db.insert('users', args);
  },
});

export const updatePoints = mutation({
  args: {
    tokenIdentifier: v.string(),
    points: v.number(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('users')
      .withIndex('by_token', (q) => q.eq('tokenIdentifier', args.tokenIdentifier))
      .first();
    if (existing) {
      await ctx.db.patch(existing._id, { points: args.points });
    }
  },
});
