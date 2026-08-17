import React, { useState, useEffect } from 'react';
import { Player, PlayerId } from '../../types';
import { Modal } from '../ui/Modal';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { Shield, Lock, Mail, UserCheck, ArrowRight, AlertCircle, CheckCircle2, KeyRound, Sparkles } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  players: Player[];
  currentUser?: { id: string; email?: string; playerId?: PlayerId } | null;
  onSignIn: (email: string, pass: string) => Promise<{ user?: any; error: string | null }>;
  onSignUp: (
    email: string,
    pass: string
  ) => Promise<{ user?: any; session?: any; requiresEmailConfirmation?: boolean; error: string | null }>;
  onClaimPlayer: (playerId: PlayerId, claimCode: string) => Promise<{ success: boolean; error: string | null }>;
  onResetPassword: (email: string) => Promise<{ error: string | null }>;
  initialPlayerId?: PlayerId;
  defaultMode?: 'signin' | 'signup' | 'claim';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  players,
  currentUser = null,
  onSignIn,
  onSignUp,
  onClaimPlayer,
  onResetPassword,
  initialPlayerId = 'dev',
  defaultMode = 'signin',
}) => {
  const [mode, setMode] = useState<'signin' | 'signup' | 'claim' | 'forgot'>(defaultMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [claimCode, setClaimCode] = useState('');
  const [selectedPlayerId, setSelectedPlayerId] = useState<PlayerId>(initialPlayerId);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // If user is authenticated but hasn't claimed a player, default to claim tab
  useEffect(() => {
    if (isOpen) {
      setError(null);
      setSuccess(null);
      if (currentUser && !currentUser.playerId) {
        setMode('claim');
      } else if (!currentUser && mode === 'claim') {
        setMode('signin');
      }
    }
  }, [isOpen, currentUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // 1. FORGOT PASSWORD
    if (mode === 'forgot') {
      if (!email.trim()) {
        setError('Please enter your email address.');
        return;
      }
      setIsLoading(true);
      const res = await onResetPassword(email.trim());
      setIsLoading(false);
      if (res.error) {
        setError(res.error);
      } else {
        setSuccess('Password reset link has been sent to your email.');
      }
      return;
    }

    // 2. CLAIM PLAYER (Authenticated Session Required)
    if (mode === 'claim') {
      if (!claimCode.trim()) {
        setError('Please enter your private one-time Claim Code.');
        return;
      }
      setIsLoading(true);
      const res = await onClaimPlayer(selectedPlayerId, claimCode.trim());
      setIsLoading(false);
      if (res.error) {
        setError(res.error);
      } else {
        setSuccess(`🔥 Successfully claimed ${selectedPlayerId.toUpperCase()}! Entering arena...`);
        setTimeout(() => {
          onClose();
        }, 1000);
      }
      return;
    }

    // 3. VALIDATE EMAIL & PASSWORD FOR SIGNIN / SIGNUP
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    // 4. SIGN IN
    if (mode === 'signin') {
      setIsLoading(true);
      const res = await onSignIn(email.trim(), password);
      setIsLoading(false);
      if (res.error) {
        setError(res.error);
      } else {
        if (res.user?.playerId || currentUser?.playerId) {
          setSuccess('Signed in successfully! Entering arena...');
          setTimeout(() => {
            onClose();
          }, 800);
        } else {
          setSuccess('Signed in! Please claim your player profile below.');
          setMode('claim');
        }
      }
      return;
    }

    // 5. SIGN UP
    if (mode === 'signup') {
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      setIsLoading(true);
      const res = await onSignUp(email.trim(), password);
      setIsLoading(false);

      if (res.error) {
        setError(res.error);
      } else if (res.requiresEmailConfirmation) {
        // CASE B: Email confirmation required
        setSuccess('✉️ Account created! Please check your email to confirm your account, then sign in to claim your player profile.');
        setMode('signin');
      } else if (res.session) {
        // CASE A: User has immediate session
        setSuccess('Account created and signed in! Now select your player and enter your one-time claim code.');
        setMode('claim');
      } else {
        setSuccess('Account created! Please sign in.');
        setMode('signin');
      }
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2 text-white font-black">
          <Shield className="w-5 h-5 text-cyan-400" />
          <span>
            {mode === 'signin'
              ? 'ARENA PLAYER SIGN IN'
              : mode === 'signup'
              ? 'CREATE ARENA ACCOUNT'
              : mode === 'claim'
              ? 'CLAIM PLAYER IDENTITY'
              : 'RESET PASSWORD'}
          </span>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Mode Selector Tabs */}
        {mode !== 'forgot' && (
          <div className="flex rounded-xl bg-slate-950/80 p-1 border border-slate-800">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setError(null);
                setSuccess(null);
              }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mode === 'signin'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign In
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError(null);
                setSuccess(null);
              }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mode === 'signup'
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Create Account
            </button>

            {currentUser && (
              <button
                type="button"
                onClick={() => {
                  setMode('claim');
                  setError(null);
                  setSuccess(null);
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  mode === 'claim'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Claim Player
              </button>
            )}
          </div>
        )}

        {/* Current User Logged In Banner */}
        {currentUser && (
          <div className="px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-slate-400">Signed in as:</span>
              <span className="font-mono font-bold text-white truncate max-w-[180px]">
                {currentUser.email || 'Authenticated User'}
              </span>
            </div>
            {currentUser.playerId && (
              <span className="px-2 py-0.5 rounded-lg bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[10px] uppercase">
                {currentUser.playerId}
              </span>
            )}
          </div>
        )}

        {/* Alerts */}
        {error && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2 animate-fade-in">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* ========================================================= */}
          {/* MODE: CLAIM PLAYER                                        */}
          {/* ========================================================= */}
          {mode === 'claim' && (
            <>
              <div>
                <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1.5">
                  Select Player Profile to Claim
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {players.map((p) => {
                    const isSelected = p.id === selectedPlayerId;
                    const isAlreadyClaimed = Boolean(p.authUserId && p.authUserId !== currentUser?.id);
                    return (
                      <button
                        type="button"
                        key={p.id}
                        disabled={isAlreadyClaimed}
                        onClick={() => setSelectedPlayerId(p.id)}
                        className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border text-center transition-all ${
                          isAlreadyClaimed
                            ? 'opacity-40 bg-slate-900/40 border-slate-800 cursor-not-allowed'
                            : isSelected
                            ? 'bg-purple-500/20 text-purple-200 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                            : 'bg-slate-900/90 text-slate-400 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <PlayerAvatar player={p} size="sm" showRing={isSelected} />
                        <span className="text-xs font-bold">{p.name}</span>
                        <span className="text-[9px] text-slate-500 font-mono leading-none truncate max-w-full">
                          {isAlreadyClaimed ? 'Claimed' : p.role.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Claim Secret Code Input */}
              <div>
                <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                  Private One-Time Claim Code
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your secret invite token..."
                    value={claimCode}
                    onChange={(e) => setClaimCode(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-purple-500"
                  />
                </div>
                <p className="mt-1 text-[10px] text-slate-500 font-mono">
                  Each player has a unique private code. This code will expire immediately after claim.
                </p>
              </div>
            </>
          )}

          {/* ========================================================= */}
          {/* MODES: SIGN IN, SIGN UP, FORGOT                           */}
          {/* ========================================================= */}
          {mode !== 'claim' && (
            <>
              {/* Email Input */}
              <div>
                <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="player@dsa-arena.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Password Input */}
              {mode !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-mono font-bold text-slate-400 uppercase">
                      Password
                    </label>
                    {mode === 'signin' && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setError(null);
                          setSuccess(null);
                        }}
                        className="text-[10px] text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              )}

              {/* Confirm Password (Sign Up only) */}
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 ${
                mode === 'claim'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                  : 'bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-green hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]'
              }`}
            >
              {isLoading ? (
                <span>PROCESSING...</span>
              ) : mode === 'signin' ? (
                <>
                  <span>Sign In & Enter Arena</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : mode === 'signup' ? (
                <>
                  <span>Create Supabase Account</span>
                  <UserCheck className="w-4 h-4" />
                </>
              ) : mode === 'claim' ? (
                <>
                  <span>Claim Profile & Link Account</span>
                  <Sparkles className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Send Reset Email</span>
                  <KeyRound className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Bottom helper */}
        <div className="text-center pt-2 text-[11px] text-slate-500">
          {mode === 'forgot' ? (
            <button
              type="button"
              onClick={() => setMode('signin')}
              className="text-cyan-400 hover:underline font-semibold"
            >
              ← Back to Sign In
            </button>
          ) : mode === 'signin' ? (
            <span>
              Need an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError(null);
                  setSuccess(null);
                }}
                className="text-cyan-400 hover:underline font-semibold"
              >
                Create one now
              </button>
            </span>
          ) : mode === 'signup' ? (
            <span>
              Already created an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError(null);
                  setSuccess(null);
                }}
                className="text-cyan-400 hover:underline font-semibold"
              >
                Sign In
              </button>
            </span>
          ) : (
            <span>
              Switch to{' '}
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="text-cyan-400 hover:underline font-semibold"
              >
                Sign In
              </button>
            </span>
          )}
        </div>
      </div>
    </Modal>
  );
};
