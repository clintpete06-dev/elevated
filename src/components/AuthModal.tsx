import React, { useState, useEffect } from 'react';
import { X, Mail, ShieldAlert, Award, Calendar, Sparkles, Send, CheckCircle, ArrowRight, Lock, Eye } from 'lucide-react';
import { sendSignInLinkToEmail } from 'firebase/auth';
import { auth } from '../lib/firebase';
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
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [animState, setAnimState] = useState<'enter' | 'active' | 'leave'>('active');

  useEffect(() => {
    if (isOpen) {
      setAnimState('enter');
      requestAnimationFrame(() => setAnimState('active'));
      setSent(false);
      setEmail('');
      setError('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (sent) {
      setAnimState('active');
    }
  }, [sent]);

  if (!isOpen) return null;

  const handleSendMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const actionCodeSettings = {
        url: window.location.origin + '/',
        handleCodeInApp: true,
      };

      await sendSignInLinkToEmail(auth, email, actionCodeSettings);
      localStorage.setItem('elevated_magic_email', email);
      setAnimState('leave');
      setTimeout(() => {
        setSent(true);
        setAnimState('enter');
        requestAnimationFrame(() => setAnimState('active'));
      }, 300);
    } catch (err: any) {
      const message = err.code === 'auth/invalid-email'
        ? 'Please provide a valid email address.'
        : err.code === 'auth/too-many-requests'
        ? 'Too many requests. Please wait a moment.'
        : 'Failed to send invitation. Please contact salon concierge.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const fadeClass = animState === 'enter' ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-500"
        onClick={onClose}
      />

      <div className="flex items-center justify-center min-h-screen p-4 sm:p-6">
        <div className={`relative w-full max-w-md transition-all duration-500 ease-out ${fadeClass}`}>

          {currentUser ? (
            /* ── VIP PROFILE ── */
            <div className="bg-[#0d0d0d] rounded-[32px] overflow-hidden border border-white/10 shadow-2xl p-6 sm:p-10">
              <button
                id="auth-close-button"
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-1.5 text-white/50 hover:text-white hover:bg-white/5 rounded-full transition-colors focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center space-y-6 py-2">
                <div className="relative inline-block">
                  <div className="mx-auto h-18 w-18 bg-gradient-to-br from-white/10 to-white/5 rounded-full border border-white/20 flex items-center justify-center font-display text-3xl text-white font-light shadow-silver-glow">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-white text-black rounded-full p-1 shadow-lg">
                    <Award className="h-3.5 w-3.5" />
                  </div>
                </div>

                <div>
                  <h4 className="text-2xl font-display uppercase tracking-widest text-white font-light">
                    Welcome Back
                  </h4>
                  <p className="text-xs text-[#EAEAEA]/60 font-mono tracking-wide mt-1">
                    {currentUser.email}
                  </p>
                </div>

                <div className="glass-premium border border-white/10 p-5 rounded-2xl text-left space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono tracking-widest text-[#C0C0C0] uppercase font-semibold">
                      VIP MANIFESTO
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-white/30" />
                  </div>

                  <h5 className="text-lg font-display uppercase font-bold text-white">
                    {currentUser.name}
                  </h5>

                  <div className="grid grid-cols-3 gap-3 border-t border-white/5 pt-4">
                    <div>
                      <span className="text-[8px] font-mono text-white/40 uppercase block">STATUS</span>
                      <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider block mt-0.5">
                        {currentUser.vipTier}
                      </span>
                    </div>
                    <div>
                      <span className="text-[8px] font-mono text-white/40 uppercase block">POINTS</span>
                      <span className="text-[11px] font-mono font-bold text-white block mt-0.5">
                        {currentUser.points}
                      </span>
                    </div>
                    <div>
                      <span className="text-[8px] font-mono text-white/40 uppercase block">MEMBER</span>
                      <span className="text-[11px] font-mono text-white/60 block mt-0.5 truncate">
                        {currentUser.joinedDate}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-[10px] text-white/30 leading-relaxed max-w-xs mx-auto">
                  Complimentary express delivery, private reserve access, and early product debuts.
                </p>

                <button
                  id="auth-exit-button"
                  onClick={onClose}
                  className="w-full bg-white hover:bg-neutral-200 text-black py-3.5 rounded-xl text-xs font-display font-semibold tracking-widest uppercase transition-all shadow-md"
                >
                  ENTER STORE ROOM
                </button>
              </div>
            </div>

          ) : sent ? (
            /* ── MAGIC LINK SENT ── */
            <div className="bg-[#0d0d0d] rounded-[32px] overflow-hidden border border-white/10 shadow-2xl p-6 sm:p-10">
              <button
                id="auth-close-button"
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-1.5 text-white/50 hover:text-white hover:bg-white/5 rounded-full transition-colors focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center space-y-8 py-6">
                <div className="relative">
                  <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center">
                    <div className="relative">
                      <Mail className="h-8 w-8 text-white/70" />
                      <div className="absolute -top-1 -right-1">
                        <div className="h-3 w-3 bg-white rounded-full flex items-center justify-center">
                          <CheckCircle className="h-3 w-3 text-black" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-0.5">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="h-1 w-6 rounded-full bg-white/20 animate-pulse"
                        style={{ animationDelay: `${i * 0.3}s`, animationDuration: '1.5s' }}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-[9px] font-mono tracking-[0.35em] text-[#C0C0C0] uppercase font-semibold block">
                    MAGIC LINK DISPATCHED
                  </span>
                  <h4 className="text-2xl font-display uppercase tracking-widest text-white font-light leading-tight">
                    Check Your<br />Correspondence
                  </h4>
                  <p className="text-[13px] text-white/40 leading-relaxed max-w-sm mx-auto font-light">
                    A secure entry link has been sent to{' '}
                    <span className="text-white font-medium">{email}</span>.
                    No password needed — just click and you're in.
                  </p>
                </div>

                <div className="glass-premium border border-white/5 rounded-xl p-4 text-left max-w-xs mx-auto space-y-2">
                  <div className="flex items-center gap-2 text-[10px] text-white/40 font-mono uppercase tracking-wider">
                    <Lock className="h-3 w-3" />
                    <span>One-time passkey</span>
                    <span className="text-white/20 mx-1">·</span>
                    <span>Expires in 60 min</span>
                  </div>
                  <div className="h-px bg-white/5" />
                  <div className="flex items-center gap-2 text-[10px] text-white/40 font-mono uppercase tracking-wider">
                    <Eye className="h-3 w-3" />
                    <span>No password to remember</span>
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <p className="text-[10px] text-white/30 font-light leading-relaxed max-w-xs mx-auto">
                    Didn't receive it? Check your spam folder or send again.
                  </p>

                  <button
                    onClick={() => { setSent(false); setEmail(''); setAnimState('active'); }}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono text-white/40 hover:text-white transition-colors uppercase tracking-wider underline underline-offset-4 decoration-white/20 hover:decoration-white/60"
                  >
                    SEND TO A DIFFERENT ADDRESS
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>

          ) : (
            /* ── EMAIL INPUT ── */
            <div className="bg-[#0d0d0d] rounded-[32px] overflow-hidden border border-white/10 shadow-2xl p-6 sm:p-10 relative">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

              <button
                id="auth-close-button"
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-1.5 text-white/50 hover:text-white hover:bg-white/5 rounded-full transition-colors focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-8">
                <div className="text-center space-y-3">
                  <div className="mx-auto w-14 h-14 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center mb-2">
                    <Sparkles className="h-6 w-6 text-white/60" />
                  </div>
                  <span className="block text-[9px] font-mono tracking-[0.4em] text-[#C0C0C0] uppercase font-semibold">
                    ELEVATED SALON
                  </span>
                  <h4 className="text-2xl font-display uppercase tracking-widest text-white font-light leading-tight">
                    Member Access
                  </h4>
                  <p className="text-[13px] text-white/40 leading-relaxed max-w-sm mx-auto font-light">
                    Enter your email and we'll send you a secure link. No passwords, no friction — just pure luxury.
                  </p>
                </div>

                <form onSubmit={handleSendMagicLink} className="space-y-5">
                  {error && (
                    <div className="bg-red-500/10 border border-red-500/35 p-3 rounded-xl flex items-center gap-2.5 text-[11px] text-red-200 animate-fade-in">
                      <ShieldAlert className="h-4 w-4 text-red-400 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest block font-medium">
                      Email Address
                    </label>
                    <div className="relative group">
                      <input
                        type="email"
                        placeholder="vip@elevated.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoFocus
                        className="w-full bg-[#111111] border border-white/10 focus:border-white/40 text-white text-sm rounded-xl py-3.5 pl-11 pr-4 outline-none transition-colors placeholder:text-white/20"
                      />
                      <Mail className="absolute left-3.5 top-3.5 text-white/30 h-5 w-5 group-focus-within:text-white/50 transition-colors" />
                    </div>
                  </div>

                  <button
                    id="auth-send-magic-link"
                    type="submit"
                    disabled={loading}
                    className="w-full relative overflow-hidden bg-white hover:bg-neutral-200 text-black py-4 rounded-xl font-display text-xs font-semibold tracking-widest uppercase transition-all shadow-md disabled:opacity-50 flex items-center justify-center gap-2.5 group"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded-full border-2 border-black/30 border-t-black animate-spin" />
                        <span>DISPATCHING</span>
                      </span>
                    ) : (
                      <>
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span>SEND MAGIC LINK</span>
                      </>
                    )}
                  </button>
                </form>

                <div className="flex items-center gap-3 text-[10px] text-white/20">
                  <div className="h-px flex-1 bg-white/5" />
                  <span className="font-mono uppercase tracking-wider">secure · passwordless</span>
                  <div className="h-px flex-1 bg-white/5" />
                </div>

                <div className="flex justify-center gap-4 text-[10px] font-mono text-white/25">
                  <span className="hover:text-white/50 transition-colors cursor-pointer">TERMS</span>
                  <span className="hover:text-white/50 transition-colors cursor-pointer">PRIVACY</span>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
