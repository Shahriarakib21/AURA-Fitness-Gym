import React, { useState } from 'react';
import { Lock, Mail, User, ShieldCheck, Dumbbell } from 'lucide-react';
import { authApi } from '../utils/api';

export default function Auth({ onLogin, onBackToHome }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) return;
    if (!isLogin && (!name || !agree)) return;

    try {
      let data;
      if (isLogin) {
        data = await authApi.login(email, password);
      } else {
        data = await authApi.register(name, email, password);
      }
      onLogin(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please verify credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative grid-bg">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neonGreen/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Back button */}
      <button 
        onClick={onBackToHome}
        className="absolute top-8 left-8 text-zinc-400 hover:text-white font-bold text-sm flex items-center gap-2"
      >
        &larr; Back to Landing Page
      </button>

      {/* Main card */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        
        {/* Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-neonGreen p-2.5 rounded-xl text-black rotate-6 mb-3">
            <Dumbbell className="w-6 h-6" />
          </div>
          <h2 className="font-montserrat font-extrabold text-2xl text-white">
            AURA FITNESS
          </h2>
          <p className="text-zinc-500 text-xs mt-1">
            {isLogin ? 'Log in to track your workout volume' : 'Create an account to start tracking'}
          </p>
        </div>

        {/* Card */}
        <div className="glass-bright border border-zinc-900 rounded-3xl p-8 shadow-2xl">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg text-center mb-4">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Name (Signup only) */}
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-neonGreen" /> Full Name
                </label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-neonGreen"
                  required
                />
              </div>
            )}

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-neonGreen" /> Email Address
              </label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full bg-zinc-950 border border-zinc-850 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-neonGreen"
                required
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-neonGreen" /> Password
              </label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-950 border border-zinc-850 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-neonGreen"
                required
              />
            </div>

            {/* Agreement / Remember Me */}
            {isLogin ? (
              <div className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="accent-neonGreen rounded" />
                  <label htmlFor="remember" className="text-zinc-400">Remember session</label>
                </div>
                <a href="#" className="text-neonGreen hover:underline">Forgot password?</a>
              </div>
            ) : (
              <div className="flex items-start gap-2 text-[11px]">
                <input 
                  type="checkbox" 
                  id="agree" 
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="accent-neonGreen rounded mt-0.5" 
                  required
                />
                <label htmlFor="agree" className="text-zinc-400 leading-normal">
                  I agree to the <span className="text-neonGreen cursor-pointer hover:underline">Terms of Service</span> and <span className="text-neonGreen cursor-pointer hover:underline">Privacy Policy</span>.
                </label>
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full bg-neonGreen hover:bg-[#ccff00] text-black font-black py-3.5 px-6 rounded-xl transition-all shadow-[0_0_15px_rgba(57,255,20,0.2)] hover:shadow-[0_0_20px_rgba(57,255,20,0.45)] text-xs flex items-center justify-center gap-1.5"
            >
              <span>{isLogin ? 'Log In to AURA' : 'Create AURA Account'}</span>
              <ShieldCheck className="w-4 h-4" />
            </button>
          </form>

          {/* Toggle */}
          <div className="mt-6 pt-6 border-t border-zinc-900 text-center text-xs">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-zinc-400 hover:text-white"
            >
              {isLogin ? (
                <span>New to AURA? <strong className="text-neonGreen">Sign up instead</strong></span>
              ) : (
                <span>Already registered? <strong className="text-neonGreen">Log in here</strong></span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
