import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, ArrowRight, ShieldCheck, Zap, Globe, Cpu, AlertCircle } from 'lucide-react';
import { account } from '../services/appwrite';
import { ID } from 'appwrite';

interface LoginViewProps {
  onLogin: () => void;
  onDemoLogin: () => void;
}

export default function LoginView({ onLogin, onDemoLogin }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (!isSignUp && email === 'architect@nexus-hr.org' && password === 'demo-password') {
      onDemoLogin();
      setIsLoading(false);
      return;
    }

    try {
      if (isSignUp) {
        // Create account
        await account.create(ID.unique(), email, password);
        // Automatically log in after signup
        await account.createEmailPasswordSession(email, password);
      } else {
        // Login
        await account.createEmailPasswordSession(email, password);
      }
      onLogin();
    } catch (error: any) {
      console.error('Auth error:', error);
      setError(error.message || 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-indigo-500 rounded-full blur-[100px]" />
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side: Brand & Features */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:block space-y-8"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-900 font-bold text-3xl shadow-2xl shadow-white/10">
              N
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white">
              NEXUS <span className="font-light text-slate-400">HR</span>
            </h1>
          </div>

          <div className="space-y-6">
            <h2 className="text-5xl font-bold text-white leading-[1.1] tracking-tight">
              The Agentic OS for <br />
              <span className="text-sky-400 italic">Strategic Talent</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-md font-medium leading-relaxed">
              Orchestrate your entire workforce with autonomous AI agents. Real-time sourcing, deterministic onboarding, and neural employee support.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-8">
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-sky-400">
                <Globe size={20} />
              </div>
              <h3 className="text-white font-bold text-sm">Global Scale</h3>
              <p className="text-slate-500 text-xs leading-relaxed">Multi-region compliance agents ensuring regional labor law adherence.</p>
            </div>
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400">
                <Cpu size={20} />
              </div>
              <h3 className="text-white font-bold text-sm">Neural Matching</h3>
              <p className="text-slate-500 text-xs leading-relaxed">Proprietary LLM layers for semantic candidate-to-culture resonance.</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Login Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="bg-white rounded-[32px] p-10 md:p-12 shadow-2xl shadow-black/50 border border-slate-200">
            <div className="mb-10 text-center lg:text-left">
              <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white font-bold text-xl">
                  N
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">NEXUS HR</h1>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Architect Portal</h3>
              <p className="text-slate-500 font-medium">Please authenticate to access Nexus Core systems.</p>
              <div className="mt-4 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsSignUp(false)}
                  className={`text-sm font-semibold px-3 py-1 rounded-full transition-colors ${!isSignUp ? 'bg-sky-100 text-sky-700' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setIsSignUp(true)}
                  className={`text-sm font-semibold px-3 py-1 rounded-full transition-colors ${isSignUp ? 'bg-sky-100 text-sky-700' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Sign Up
                </button>
              </div>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-3">
                <AlertCircle className="text-rose-500 flex-shrink-0" size={20} />
                <p className="text-rose-700 text-sm font-medium">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Identity (Email)</label>
                <div className="relative group">
                  <input 
                    required
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-300 focus:bg-white focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all text-sm outline-none font-medium"
                  />
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-sky-500 transition-colors" size={20} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Security Key (Password)</label>
                  <button type="button" className="text-[10px] font-bold text-sky-600 hover:text-sky-700 uppercase tracking-wider">Reset Tunnel</button>
                </div>
                <div className="relative group">
                  <input 
                    required
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-300 focus:bg-white focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all text-sm outline-none font-medium"
                  />
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-sky-500 transition-colors" size={20} />
                </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-4 rounded-2xl bg-slate-900 text-white font-bold text-sm shadow-xl shadow-slate-200 flex items-center justify-center gap-3 transition-all hover:bg-slate-800 hover:shadow-2xl hover:scale-[1.01] active:scale-[0.98] ${isLoading ? 'opacity-80' : ''}`}
                >
                  {isLoading ? (
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>{isSignUp ? 'Create Account' : 'Initiate Sequence'}</span>
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-10 pt-10 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">System Integrity: Verified</span>
              </div>
              <div className="flex items-center gap-4">
                <ShieldCheck className="text-slate-300" size={16} />
                <Zap className="text-slate-300" size={16} />
                <Globe className="text-slate-300" size={16} />
              </div>
            </div>
          </div>
          
          <p className="mt-6 text-center text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
            Authorized HR Architects Only • Layer 7 Encryption Active
          </p>
        </motion.div>
      </div>
    </div>
  );
}
