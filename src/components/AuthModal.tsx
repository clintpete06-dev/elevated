import React, { useState } from 'react';
import { X, Lock, Mail, User, ShieldAlert, Award, Calendar, Sparkles } from 'lucide-react';
import { User as UserType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserType) => void;
  currentUser: UserType | null;
}

export default function AuthModal({
  isOpen,
  onClose,
  onLoginSuccess,
  currentUser
}: AuthModalProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [selectedTier, setSelectedTier] = useState<'Silver' | 'Chrome' | 'Platinum' | 'Noir'>('Chrome');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please input credentials details.');
      return;
    }
    if (isRegister && !name) {
      setError('Please supply a complete noble name.');
      return;
    }

    // Success login creation
    const loggedUser: UserType = {
      email,
      name: isRegister ? name : email.split('@')[0],
      vipTier: isRegister ? selectedTier : 'Chrome',
      points: isRegister 
        ? (selectedTier === 'Noir' ? 1000 : selectedTier === 'Platinum' ? 500 : 200) 
        : 350,
      joinedDate: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long' })
    };

    onLoginSuccess(loggedUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      <div className="flex items-center justify-center min-h-screen p-4">
        {/* Auth Floating card container */}
        <div className="relative w-full max-w-md bg-[#0d0d0d] rounded-[32px] overflow-hidden border border-white/10 shadow-2xl p-6 sm:p-10 group/auth animate-shine-sweep animate-shine-sweep-hover">
          
          {/* Close trigger */}
          <button
            id="auth-close-button"
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-1.5 text-white/50 hover:text-white hover:bg-white/5 rounded-full transition-colors focus:outline-none"
            title="Dismiss Portal"
          >
            <X className="h-5 w-5" />
          </button>

          {/* User profile details rendering if user is already logged in */}
          {currentUser ? (
            <div className="space-y-8 text-center py-4">
              <div className="space-y-2">
                <div className="mx-auto h-16 w-16 bg-white/5 rounded-full border border-white/20 flex items-center justify-center font-display text-2xl text-white font-light shadow-silver-glow">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <h4 className="text-xl font-display uppercase tracking-widest text-white mt-4">
                  Welcome to Your Salon
                </h4>
                <p className="text-xs text-[#EAEAEA] font-mono tracking-wide">
                  {currentUser.email}
                </p>
              </div>

              {/* VIP card component */}
              <div className="glass-premium border border-white/15 p-5 rounded-2xl relative overflow-hidden shadow-silver-glow text-left space-y-4">
                <div className="absolute top-0 right-0 p-3">
                  <Award className="h-10 w-10 text-white/15 stroke-1" />
                </div>

                <div>
                  <span className="text-[9px] font-mono tracking-widest text-[#C0C0C0] uppercase font-semibold">
                    VIP LOUNGE MEMBER MANIFESTO
                  </span>
                  <h5 className="text-lg font-display uppercase font-bold text-white mt-1">
                    {currentUser.name}
                  </h5>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                  <div>
                    <span className="text-[8px] font-mono text-white/40 uppercase block">VIP STATUS</span>
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1 mt-0.5">
                      <Sparkles className="h-3 w-3 text-white/50 animate-pulse" />
                      {currentUser.vipTier} Member
                    </span>
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-white/40 uppercase block">LOYALTY CREDIT</span>
                    <span className="text-xs font-mono font-bold text-white mt-0.5 block">
                      {currentUser.points} pts
                    </span>
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-white/40 uppercase block">MEMBER SINCE</span>
                    <span className="text-xs font-mono text-white/60 flex items-center gap-1 mt-0.5">
                      <Calendar className="h-3 w-3 stroke-1" />
                      {currentUser.joinedDate}
                    </span>
                  </div>
                </div>
              </div>

              {/* Message */}
              <p className="text-[10px] text-white/30 max-w-xs mx-auto leading-relaxed">
                Enjoy complimentary express delivery, private access to reserve scent batches, and invitations to early product debuts.
              </p>

              <button
                id="auth-exit-button"
                onClick={onClose}
                className="w-full bg-white hover:bg-neutral-200 text-black py-3.5 rounded-lg text-xs font-display font-semibold tracking-widest uppercase transition-all shadow-md focus:outline-none"
              >
                ENTER STORE ROOM
              </button>
            </div>
          ) : (
            /* Login/Registration Forms */
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <span className="text-[9px] font-mono tracking-[0.4em] text-white/50 uppercase">
                  SALON CONVERSATIONS
                </span>
                <h4 className="text-xl font-display uppercase tracking-widest text-white font-light">
                  {isRegister ? 'JOIN VIP LOUNGE' : 'VIP MEMBER LOGIN'}
                </h4>
                <p className="text-xs text-white/40 leading-relaxed max-w-xs mx-auto font-light">
                  Unlock bespoke formulations, automated checkout, and VIP points loyalty accumulation.
                </p>
              </div>

              {/* Form elements */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Error Banner */}
                {error && (
                  <div className="bg-red-500/10 border border-red-500/35 p-3 rounded-xl flex items-center gap-2.5 text-[11px] text-red-200">
                    <ShieldAlert className="h-4.5 w-4.5 text-red-400 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Name field (Registration only) */}
                {isRegister && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest block font-medium">
                      Noble Full Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g. Saffron Vance"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#111111] border border-white/10 focus:border-white/30 text-white text-xs rounded-xl py-3 pl-10 pr-4 outline-none transition-colors"
                      />
                      <User className="absolute left-3.5 top-3.5 text-white/30 h-4.5 w-4.5" />
                    </div>
                  </div>
                )}

                {/* Email input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest block font-medium">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="vip@elevated.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#111111] border border-white/10 focus:border-white/30 text-white text-xs rounded-xl py-3 pl-10 pr-4 outline-none transition-colors"
                    />
                    <Mail className="absolute left-3.5 top-3.5 text-white/30 h-4.5 w-4.5" />
                  </div>
                </div>

                {/* Password input */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest block font-medium">
                      Password Code
                    </label>
                    {!isRegister && (
                      <button
                        type="button"
                        onClick={() => setError('Contact store salon managers to reset your VIP credential values.')}
                        className="text-[9px] font-sans text-white/40 hover:text-white transition-colors uppercase tracking-wider"
                      >
                        FORGOT?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#111111] border border-white/10 focus:border-white/30 text-white text-xs rounded-xl py-3 pl-10 pr-4 outline-none transition-colors"
                    />
                    <Lock className="absolute left-3.5 top-3.5 text-white/30 h-4.5 w-4.5" />
                  </div>
                </div>

                {/* VIP Tiers selector (Registration only) */}
                {isRegister && (
                  <div className="space-y-1.5 pt-2">
                    <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest block font-medium">
                      DESIRED VIP LEVEL BRACKET
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(['Silver', 'Chrome', 'Platinum', 'Noir'] as const).map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setSelectedTier(tier)}
                          className={`text-[9px] font-mono py-2 rounded border text-center transition-all ${
                            selectedTier === tier
                              ? 'bg-white border-white text-black font-semibold'
                              : 'bg-black/60 border-white/10 text-white/50 hover:border-white/30'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Submit Trigger - Polished Chrome Finish with shine sweep */}
                <button
                  id="auth-submit-button"
                  type="submit"
                  className="w-full relative overflow-hidden bg-white text-black hover:bg-[#D9D9D9] py-3.5 rounded-xl font-display text-xs font-semibold tracking-widest uppercase transition-all shadow-md group/submit mt-6"
                >
                  {/* shine sweep decoration */}
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover/submit:animate-shine-once" />
                  <span>{isRegister ? 'ENLIST DOSSIER' : 'ENTER SALON'}</span>
                </button>
              </form>

              {/* Swap between forms */}
              <div className="text-center pt-4 border-t border-white/5">
                <button
                  id="auth-toggle-type"
                  type="button"
                  onClick={() => {
                    setIsRegister(!isRegister);
                    setError('');
                  }}
                  className="text-xs text-white/50 hover:text-white transition-colors"
                >
                  {isRegister 
                    ? 'Already have an invitation? Enter Salon' 
                    : 'Request new VIP suite? Enlist dossier'}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
