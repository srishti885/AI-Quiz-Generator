import React from 'react';
import { SignIn, SignUp } from "@clerk/clerk-react";
import { motion } from 'framer-motion';
import { Zap, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AuthPage({ mode }) {
  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center relative overflow-hidden px-6">
      {/* Background Candy */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />

      <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        
        {/* Left Side: Branding & Hype */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:block"
        >
          <Link to="/" className="flex items-center gap-2 mb-12 group">
            <Zap fill="#3b82f6" className="text-blue-500 group-hover:scale-110 transition-transform" size={40} />
            <span className="text-3xl font-black italic tracking-tighter text-white">QUIZ.AI</span>
          </Link>
          
          <h1 className="text-6xl font-black italic tracking-tighter leading-none mb-8">
            STEP INTO THE <br />
            <span className="text-blue-500 uppercase">Future</span> OF <br />
            LEARNING.
          </h1>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20 text-blue-400">
                <Sparkles size={20} />
              </div>
              <p className="text-slate-400 font-medium">Llama 3.3 Powered Assessment Engine</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20 text-blue-400">
                <Zap size={20} />
              </div>
              <p className="text-slate-400 font-medium">Instant Video-to-Quiz Synthesis</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Clerk Component */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative group">
            {/* Glow effect behind the card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            
            <div className="relative bg-slate-950 border border-slate-800 rounded-[2rem] overflow-hidden shadow-2xl">
              {mode === "signin" ? (
                <SignIn 
                  appearance={clerkTheme} 
                  routing="path" 
                  path="/sign-in" 
                  signUpUrl="/sign-up"
                />
              ) : (
                <SignUp 
                  appearance={clerkTheme} 
                  routing="path" 
                  path="/sign-up" 
                  signInUrl="/sign-in"
                />
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Custom Clerk Theme to match your UI
const clerkTheme = {
  elements: {
    formButtonPrimary: 'bg-blue-600 hover:bg-blue-500 border-0 text-[11px] font-black uppercase tracking-widest h-12 transition-all shadow-lg shadow-blue-600/20',
    card: 'bg-transparent shadow-none border-0',
    headerTitle: 'text-white font-black italic tracking-tight text-2xl uppercase',
    headerSubtitle: 'text-slate-500 font-medium text-sm',
    socialButtonsBlockButton: 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:border-slate-700 font-bold rounded-xl transition-all',
    formFieldLabel: 'text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1',
    formFieldInput: 'bg-slate-900 border-slate-800 text-white rounded-xl focus:ring-blue-500 focus:border-blue-500 p-3 font-medium transition-all',
    footerActionText: 'text-slate-500 font-medium',
    footerActionLink: 'text-blue-500 hover:text-blue-400 font-black uppercase text-[10px] tracking-widest',
    dividerLine: 'bg-slate-800',
    dividerText: 'text-slate-600 font-black uppercase text-[10px]',
    identityPreviewText: 'text-white font-bold',
    userButtonPopoverCard: 'bg-slate-950 border border-slate-800 rounded-2xl',
  }
};