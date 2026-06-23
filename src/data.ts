import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'perfumes',
    name: 'Luxury Perfumes',
    description: 'Rare extraits and intense eau de parfums curated for olfactory connoisseurs.',
    image: '/src/assets/images/luxury_perfume_1782088827266.jpg',
    brands: ["Maison d'Argent", 'AURA Paris', 'CHROME & CO']
  },
  {
    id: 'skincare',
    name: 'Premium Skincare',
    description: 'Advanced cellular youth elixirs and restructuring creams for reflective luminosity.',
    image: '/src/assets/images/premium_skincare_1782088841751.jpg',
    brands: ['HYDRÈSE', 'CHROME & CO', "Maison d'Argent"]
  },
  {
    id: 'makeup',
    name: 'Designer Makeup',
    description: 'High-pigment lacquers, velvety mineral powders, and precious lip treatments.',
    image: '/src/assets/images/designer_makeup_1782088852569.jpg',
    brands: ['VÉLOURS', 'AURA Paris', 'CHROME & CO']
  },
  {
    id: 'deodorants',
    name: 'Luxury Deodorants',
    description: 'Satin-finish aluminium-free skin shields infused with natural high-end scent notes.',
    image: '/src/assets/images/luxury_deodorant_1782088868651.jpg',
    brands: ["Maison d'Argent", 'CHROME & CO']
  },
  {
    id: 'gift-sets',
    name: 'Curated Gift Sets',
    description: 'Signature collections hand-boxed in structured velvet-lined chrome cases.',
    image: '/src/assets/images/curated_gift_set_1782088880901.jpg',
    brands: ['AURA Paris', "Maison d'Argent", 'VÉLOURS']
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'perf-01',
    name: 'Argent Absolute Extrait',
    brand: 'Maison d\'Argent',
    category: 'perfumes',
    price: 320,
    description: 'A dark, magnetic blend of liquid obsidian, smoky black oud, silver amber, and cool white aldehyde reflections. Each crystal flask features a individually hand-lasered brushed-chromium cap.',
    image: '/src/assets/images/luxury_perfume_1782088827266.jpg',
    rating: 4.9,
    reviewsCount: 142,
    size: '100ml',
    stock: 12,
    isFeatured: true,
    notes: ['Top: Silver Aldehydes, Bergamot Ice', 'Heart: Smoked Black Oud, Crushed Iris', 'Base: Platinum Amber, Liquid Obsidian, Vetiver'],
    ingredients: ['Alcohol Denat.', 'Parfum (Fragrance)', 'Aqua (Water)', 'Alpha-Isomethyl Ionone', 'Limonene', 'Linalool']
  },
  {
    id: 'perf-02',
    name: 'AURA Noire Eau de Parfum',
    brand: 'AURA Paris',
    category: 'perfumes',
    price: 245,
    description: 'An immersive mist of midnight violet, warm white musk, and velvety dark cocoa. Designed to express quiet power and dynamic visual presence.',
    image: '/src/assets/images/luxury_perfume_1782088827266.jpg',
    rating: 4.8,
    reviewsCount: 89,
    size: '75ml',
    stock: 24,
    isFeatured: true,
    notes: ['Top: Velvet Violet Leaves, Pink Pepper', 'Heart: Dark Roasted Cocoa, Damask Rose', 'Base: Warm White Musk, Rich Sandalwood, Smoked Patchouli'],
    ingredients: ['Alcohol Denat.', 'Parfum (Fragrance)', 'Linalool', 'Coumarin', 'Eugenol']
  },
  {
    id: 'skin-01',
    name: 'Luminescence Cellular Serum',
    brand: 'HYDRÈSE',
    category: 'skincare',
    price: 185,
    description: 'A revolutionary light-reflective emulsion that boosts natural skin radiance. Concentrated with micronized diamond pearls and micro-silver particles for a pristine satin finish.',
    image: '/src/assets/images/premium_skincare_1782088841751.jpg',
    rating: 4.95,
    reviewsCount: 204,
    size: '50ml',
    stock: 8,
    isFeatured: true,
    ingredients: ['Purified Water', 'Squalane', 'Micronized Diamond Powder', 'Hyaluronic Acid', 'Micro-Silver Crystals', 'Chlorella Vulgaris Extract']
  },
  {
    id: 'skin-02',
    name: 'Platinum Restructuring Elixir',
    brand: 'CHROME & CO',
    category: 'skincare',
    price: 260,
    description: 'An elite active nighttime oil dropper treatment that mimics natural cellular renewal. Delivers instant sculpting and a firming metallic bounce.',
    image: '/src/assets/images/premium_skincare_1782088841751.jpg',
    rating: 4.7,
    reviewsCount: 61,
    size: '30ml',
    stock: 14,
    ingredients: ['Simmondsia Chinensis Seed Oil', 'Squalane', 'Colloidal Platinum', 'Retinol', 'Tocopheryl Acetate', 'Argan Kernel Oil']
  },
  {
    id: 'make-01',
    name: 'Satin Chrome Lipstick',
    brand: 'VÉLOURS',
    category: 'makeup',
    price: 58,
    description: 'A creamy lipstick with high-intensity metallic shine. Encased in an ultra-luxurious, heavy magnetic chassis crafted from mirror-polished gunmetal-grey composite.',
    image: '/src/assets/images/designer_makeup_1782088852569.jpg',
    rating: 4.6,
    reviewsCount: 312,
    size: '3.8g',
    stock: 45,
    isFeatured: true,
    ingredients: ['Octyldodecanol', 'Polybutene', 'Silica Mirror Pearls', 'Synthetic Fluorphlogopite', 'Microcrystalline Wax', 'Iron Oxides']
  },
  {
    id: 'make-02',
    name: 'Velours Pressed Radiant Powder',
    brand: 'VÉLOURS',
    category: 'makeup',
    price: 82,
    description: 'Ultra-milled velvet touch powder that controls shine while offering an atmospheric, soft-focus studio glow. Packed in a beautiful double-hinged chromium case with a mirror.',
    image: '/src/assets/images/designer_makeup_1782088852569.jpg',
    rating: 4.85,
    reviewsCount: 114,
    size: '12g',
    stock: 19,
    ingredients: ['Mica', 'Silica', 'Zinc Oxide', 'Magnesium Stearate', 'Laurogyl Lysine', 'Titanium Dioxide']
  },
  {
    id: 'deo-01',
    name: 'Brushed Chromium Deodorant',
    brand: 'CHROME & CO',
    category: 'deodorants',
    price: 64,
    description: 'Aluminum-free and baking soda-free. A clean, high-performance stick deodorant housed in a reusable silver alloy case. Releases microscopic capsules of white spruce and iced cardamom throughout the day.',
    image: '/src/assets/images/luxury_deodorant_1782088868651.jpg',
    rating: 4.75,
    reviewsCount: 195,
    size: '75g',
    stock: 30,
    isFeatured: true,
    notes: ['Top: Iced Cardamom, Sage', 'Heart: Glacier Mint, Eucalyptus Leaves', 'Base: White Spruce Bark, Cashmere Amber'],
    ingredients: ['Propylene Glycol', 'Aqua', 'Sodium Stearate', 'Saccharomyces Ferment', 'Fragrance Oil', 'Ethylhexylglycerin']
  },
  {
    id: 'deo-02',
    name: 'Maison Silver Mist Antiperspirant',
    brand: 'Maison d\'Argent',
    category: 'deodorants',
    price: 70,
    description: 'Ultra-dry formula with anti-perspirant peptides. Nourishes delicate underarm skin while enveloping you in Maison\'s signature aldehydes and crushed wood fragrances.',
    image: '/src/assets/images/luxury_deodorant_1782088868651.jpg',
    rating: 4.65,
    reviewsCount: 74,
    size: '100ml',
    stock: 21,
    notes: ['Top: Sparkling Aldehydes, Clean Cotton', 'Heart: Soft Iris Petals, White Tea', 'Base: Silver Birchwood, Cedarwood Oil'],
    ingredients: ['Butane', 'Isobutane', 'Caprylyl Methicone', 'Aluminum Zirconium', 'Signature Fragrance Blend']
  },
  {
    id: 'gift-01',
    name: 'The Obsidian Scent Vault',
    brand: 'Maison d\'Argent',
    category: 'gift-sets',
    price: 520,
    description: 'An immaculate curation for extreme luxury. Contains the flagship Argent Absolute Extrait (50ml), a companion Silver Travel Spray (15ml), and a massive hand-poured Chrome candle. Housed in a custom lockable wood box overlaid in polished deep black piano lacquer with mirrored steel trim.',
    image: '/src/assets/images/curated_gift_set_1782088880901.jpg',
    rating: 5.0,
    reviewsCount: 38,
    size: '3-Piece Set',
    stock: 5,
    isFeatured: true,
    ingredients: ['Assorted luxury fragrance compounds, curated soy luxury wax blends']
  },
  {
    id: 'gift-02',
    name: 'Atelier Glow Restocking Suite',
    brand: 'HYDRÈSE',
    category: 'gift-sets',
    price: 395,
    description: 'The ultimate skin-restructuring regimen. Combines the Luminescence Cellular Serum (50ml), the Platinum restorative treatment (30ml), and a cold-forged stainless steel facial roller tool.',
    image: '/src/assets/images/curated_gift_set_1782088880901.jpg',
    rating: 4.9,
    reviewsCount: 42,
    size: '3-Piece Set',
    stock: 7,
    ingredients: ['Serums: view ingredients list on items. Tool: 100% Medical Grade Stainless Alloy']
  },
  {
    id: 'gift-03',
    name: 'Velours Absolute Lip Curations',
    brand: 'VÉLOURS',
    category: 'gift-sets',
    price: 165,
    description: 'A leather-bound collection containing three full-size Satin Chrome Lipstick refills in shades: Platinum Nude, Chrome Rose, and Obsidian Red. Includes a signature engraved mini mirror keychain.',
    image: '/src/assets/images/curated_gift_set_1782088880901.jpg',
    rating: 4.8,
    reviewsCount: 57,
    size: '3 Lipsticks + Case',
    stock: 15,
    ingredients: ['View specific lip compositions. Vegan leather bound display case.']
  }
];
