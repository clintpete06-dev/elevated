import React from 'react';
import { CATEGORIES } from '../data';
import { ChevronRight } from 'lucide-react';
import { Category } from '../types';

interface CollectionsProps {
  onSelectCategory: (catId: 'perfumes' | 'skincare' | 'makeup' | 'deodorants' | 'gift-sets') => void;
  activeCategory: string | null;
}

export default function Collections({ onSelectCategory, activeCategory }: CollectionsProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Title block with luxury spacing */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-[0.4em] text-[#C0C0C0] uppercase font-semibold">
            THE CHROME CATALOGUE
          </span>
          <h3 className="text-2xl sm:text-3xl font-display uppercase tracking-widest text-white mt-1 font-light">
            FEATURED <span className="font-bold silver-gradient-text">COLLECTIONS</span>
          </h3>
        </div>
        <p className="text-white/40 text-xs max-w-sm tracking-wide leading-relaxed font-light">
          Immerse yourself in sensory curation, advanced youth preservation treatments, and high-intensity metallic cosmetic finishes.
        </p>
      </div>

      {/* Showroom Cards Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {CATEGORIES.map((category) => {
          const isSelected = activeCategory === category.id;
          return (
            <div
              key={category.id}
              id={`collection-card-${category.id}`}
              onClick={() => onSelectCategory(category.id)}
              className={`cursor-pointer rounded-[32px] overflow-hidden glass-premium border border-white/10 shadow-silver-glow transition-all duration-500 hover:border-chrome-hover hover:shadow-silver-glow-hover flex flex-col sm:flex-row group animate-shine-sweep animate-shine-sweep-hover ${
                isSelected ? 'ring-2 ring-[#C0C0C0]/50 border-white/50 scale-[0.99]' : ''
              }`}
            >
              {/* Left element: Large showroom image */}
              <div className="sm:w-1/2 h-56 sm:h-auto min-h-[220px] overflow-hidden relative border-b sm:border-b-0 sm:border-r border-white/5">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500 z-1" />
                <img
                  src={category.image}
                  alt={category.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-all duration-700"
                />
              </div>

              {/* Right element: Text & interactive triggers */}
              <div className="sm:w-1/2 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <h4 className="text-lg sm:text-xl font-display uppercase tracking-wider text-white mb-2 font-medium">
                    {category.name}
                  </h4>
                  <p className="text-white/60 text-xs font-light leading-relaxed tracking-wide">
                    {category.description}
                  </p>
                </div>

                {/* Brands and direct trigger */}
                <div className="space-y-4">
                  {/* Brand chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {category.brands.map((brand, i) => (
                      <span
                        key={i}
                        className="text-[9px] font-mono uppercase tracking-wider bg-white/5 border border-white/10 text-[#EAEAEA] px-2 py-0.5 rounded"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>

                  {/* VIEW ALL action */}
                  <div className="flex items-center gap-1.5 text-xs font-display tracking-[0.2em] font-semibold text-white/50 group-hover:text-white transition-colors">
                    <span>VIEW ALL</span>
                    <ChevronRight className="h-4.5 w-4.5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
