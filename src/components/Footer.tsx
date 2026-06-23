import React, { useState } from 'react';
import { Mail, ArrowRight, Instagram, MessageSquare, ShieldCheck, HelpCircle } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (cat: string | null) => void;
}

export default function Footer({ onSelectCategory }: FooterProps) {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSuccess(true);
    setEmail('');
    setTimeout(() => {
      setSuccess(false);
    }, 5000);
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10 mt-20 relative overflow-hidden">
      
      {/* Subtle reflective spotlight overlay inside the footer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-white/[0.01] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 space-y-16">
        
        {/* Newsletter Section: Frosted Glass, Rounded 24px, Chrome Border */}
        <div 
          id="newsletter-card-container"
          className="glass-premium rounded-[24px] border border-white/10 p-6 sm:p-10 lg:p-12 relative overflow-hidden shadow-silver-glow animate-shine-sweep animate-shine-sweep-hover"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            {/* Left Description */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono tracking-[0.3em] text-[#C0C0C0] uppercase font-semibold">
                THE SCOUT REPORT
              </span>
              <h4 className="text-xl sm:text-2xl font-display uppercase tracking-widest text-white font-light">
                RECEIVE Bespoke <span className="font-bold silver-gradient-text">MANIFESTOS</span>
              </h4>
              <p className="text-xs text-white/50 leading-relaxed font-light">
                Enroll your email address to receive immediate updates regarding restricted scent-batch outputs, early access cosmetic restocks, and private customer lounge promotions.
              </p>
            </div>

            {/* Right Form field */}
            <div className="relative">
              {success ? (
                <div className="p-4 bg-white/5 border border-white/15 rounded-xl text-center space-y-1">
                  <p className="text-xs font-mono text-[#EAEAEA] uppercase tracking-wider font-bold">
                    SUITE REGISTERED SUCCESSFULLY
                  </p>
                  <p className="text-[10px] text-white/40 font-light">
                    An initial security digital invitation coupon was queued for your mailbox.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      id="newsletter-email-input"
                      type="email"
                      required
                      placeholder="noble.patron@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/90 border border-white/10 focus:border-white/30 text-white text-xs rounded-xl py-3.5 pl-11 pr-4 outline-none transition-colors placeholder:text-white/20"
                    />
                    <Mail className="absolute left-4 top-4 text-white/30 h-4.5 w-4.5" />
                  </div>
                  <button
                    id="newsletter-submit-button"
                    type="submit"
                    className="bg-white hover:bg-[#D9D9D9] text-black text-xs font-display font-semibold tracking-wider uppercase py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-1.5 focus:outline-none"
                  >
                    <span>ENLIST</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

        {/* Directory Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-6 border-t border-white/5">
          
          {/* Logo & Manifesto Column */}
          <div className="col-span-2 space-y-4">
            <h1 className="text-lg font-display uppercase tracking-[0.25em] text-white">
              <span className="silver-gradient-text font-bold">ELEVATED</span>
              <span className="text-white/30 font-light ml-1">boutiques</span>
            </h1>
            <p className="text-[11px] text-white/40 leading-relaxed font-light max-w-sm">
              Established on the principles of immaculate presentation, sensory accuracy, and fluid e-commerce excellence. Styled in polished metals, chrome composites, and smoked black glass panels.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-[10px] text-[#C0C0C0] font-mono tracking-widest uppercase flex items-center gap-1 bg-white/5 border border-white/5 px-2.5 py-1 rounded">
                <ShieldCheck className="h-4 w-4 text-white/40" />
                SECURE SSL CORES
              </span>
            </div>
          </div>

          {/* Departments Directory */}
          <div className="space-y-4">
            <p className="text-[10px] font-mono tracking-widest text-[#EAEAEA] uppercase font-bold">
              DEPARTMENTS
            </p>
            <ul className="space-y-2.5 text-xs text-white/55 font-light">
              <li>
                <button 
                  onClick={() => onSelectCategory('perfumes')} 
                  className="hover:text-white transition-colors"
                >
                  Luxury Perfumes
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('skincare')} 
                  className="hover:text-white transition-colors"
                >
                  Premium Skincare
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('makeup')} 
                  className="hover:text-white transition-colors"
                >
                  Designer Makeup
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('deodorants')} 
                  className="hover:text-white transition-colors"
                >
                  Luxury Deodorants
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('gift-sets')} 
                  className="hover:text-white transition-colors"
                >
                  Curated Gift Sets
                </button>
              </li>
            </ul>
          </div>

          {/* Concierge Help */}
          <div className="space-y-4">
            <p className="text-[10px] font-mono tracking-widest text-[#EAEAEA] uppercase font-bold">
              SALON SERVICES
            </p>
            <ul className="space-y-2.5 text-xs text-white/55 font-light">
              <li className="hover:text-white cursor-pointer transition-colors">VIP Dossier Tracking</li>
              <li className="hover:text-white cursor-pointer transition-colors">Private Fragrance Quiz</li>
              <li className="hover:text-white cursor-pointer transition-colors">Cellular Emulsion Guide</li>
              <li className="hover:text-white cursor-pointer transition-colors">Returns Concierge</li>
              <li className="hover:text-white cursor-pointer transition-colors">Direct WhatsApp Help</li>
            </ul>
          </div>

        </div>

        {/* Ending disclaimer credits bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8 text-[10px] font-mono text-white/30">
          <p>© 2026 ELEVATED STORES CORPORATION. ALL COUTUR MANIFESTS RESERVED.</p>
          <div className="flex gap-4">
            <span className="hover:text-white/60 cursor-pointer transition-colors uppercase">TERMS OF PATRONAGE</span>
            <span className="hover:text-white/60 cursor-pointer transition-colors uppercase">PRIVACY PROTOCOL</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
