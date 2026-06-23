import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface Slide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  badge: string;
  ctaText: string;
  categoryLink: string;
}

const SLIDES: Slide[] = [
  {
    id: 'slide-1',
    image: '/src/assets/images/luxury_perfume_1782088827266.jpg',
    badge: 'NEW LAUNCH EXTRACT',
    title: 'ARGENT Absolute',
    subtitle: 'An uncompromising fragrance profile forged in smoky black oud, silver aldehydes, and liquid obsidian mineral notes.',
    ctaText: 'EXPERIENCE THE COLD GLOW',
    categoryLink: 'perfumes'
  },
  {
    id: 'slide-2',
    image: '/src/assets/images/premium_skincare_1782088841751.jpg',
    badge: 'ADVANCED CELLULAR THERAPY',
    title: 'MICRO-SILVER RADIANCE',
    subtitle: 'Nourish your skin cells with suspended titanium diamond spheres designed to bounce light on the human skin canvas.',
    ctaText: 'DISCOVER CELLULAR SCIENCE',
    categoryLink: 'skincare'
  },
  {
    id: 'slide-3',
    image: '/src/assets/images/curated_gift_set_1782088880901.jpg',
    badge: 'CURATED COUTUR SERIES',
    title: 'THE CODES OF PRESENCE',
    subtitle: 'Signature scent structures hand-packaged in heavy-coated piano lacquer boxes lined with silver-infused sateen cloth.',
    ctaText: 'EXPLORE THE SCRIPTS',
    categoryLink: 'gift-sets'
  }
];

interface SliderProps {
  onExploreCategory: (cat: string) => void;
}

export default function Slider({ onExploreCategory }: SliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Keyboard navigation and interval handling
  useEffect(() => {
    // Progress interval
    const intervalTime = 6000; // 6 seconds per slide
    const progressStep = 100 / (intervalTime / 50); // step size for 50ms interval

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % SLIDES.length);
          return 0;
        }
        return prev + progressStep;
      });
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    setProgress(0);
  };

  // Mobile Swipe Support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50; // min swipe distance in px

    if (diff > threshold) {
      handleNext();
    } else if (diff < -threshold) {
      handlePrev();
    }

    // Reset coordinates
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section className="relative w-full px-4 sm:px-6 lg:px-8 py-6">
      <div 
        id="image-slider-container"
        className="w-full h-[500px] sm:h-[600px] rounded-[32px] overflow-hidden relative border border-white/10 group"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Slides rendering */}
        {SLIDES.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              {/* Image with luxury dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/60 z-1" />
              <img
                src={slide.image}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transform scale-102 hover:scale-105 transition-all duration-[3000ms]"
              />

              {/* Caption Panel: Silver Glass Overlay */}
              <div className="absolute bottom-8 left-4 right-4 sm:left-12 sm:right-12 lg:bottom-16 lg:left-16 max-w-xl z-20">
                <div className="glass-premium p-6 sm:p-8 rounded-2xl border border-white/10 shadow-silver-glow animate-fade-in">
                  <span className="text-[10px] font-mono tracking-[0.3em] text-[#C0C0C0] font-medium block mb-2.5">
                    {slide.badge}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-display uppercase font-light tracking-wider text-white mb-3">
                    {slide.title}
                  </h2>
                  <p className="text-white/70 text-xs sm:text-sm tracking-wide leading-relaxed font-light mb-6">
                    {slide.subtitle}
                  </p>

                  {/* Floating Metallic CTA Button */}
                  <button
                    id={`slider-cta-${slide.id}`}
                    type="button"
                    onClick={() => onExploreCategory(slide.categoryLink)}
                    className="group relative flex items-center gap-2 overflow-hidden bg-white hover:bg-neutral-200 text-black font-display font-medium text-xs tracking-[0.15em] py-3 px-6 rounded-lg transition-transform focus:outline-none"
                  >
                    {/* Metallic glow wipe */}
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-shine-once" />
                    <span>{slide.ctaText}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Navigation Arrows */}
        <button
          id="slide-prev-button"
          type="button"
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full border border-white/10 hover:border-white/40 bg-black/40 hover:bg-black/80 text-white/60 hover:text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all focus:outline-none"
          title="Previous Slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          id="slide-next-button"
          type="button"
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full border border-white/10 hover:border-white/40 bg-black/40 hover:bg-black/80 text-white/60 hover:text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all focus:outline-none"
          title="Next Slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Progress indicators & bottom slider navigation dots */}
        <div className="absolute bottom-4 right-4 sm:right-12 lg:right-16 z-30 flex items-center gap-3">
          {SLIDES.map((slide, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={slide.id}
                id={`slide-dot-${index}`}
                type="button"
                onClick={() => {
                  setCurrentIndex(index);
                  setProgress(0);
                }}
                className="relative py-2 focus:outline-none group"
                title={`Go to slide ${index + 1}`}
              >
                <div className="flex items-center">
                  {/* Dot indicator track */}
                  <span className={`h-1 rounded-full transition-all duration-300 ${
                    isActive ? 'w-10 bg-white' : 'w-4 bg-white/20 hover:bg-white/40'
                  }`}>
                    {isActive && (
                      <span
                        className="block h-1 bg-white rounded-full transition-all ease-linear"
                        style={{ width: `${progress}%` }}
                      />
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
