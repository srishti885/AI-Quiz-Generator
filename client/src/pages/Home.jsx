import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, CheckCircle2, Sparkles, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    // 'relative' aur 'z-0' ensure karta hai ki background piche rahega
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden selection:bg-blue-500/30 relative z-0">
      
      {/* 1. POWERFUL MOUSE SPOTLIGHT (Increased Opacity & Size) */}
      <motion.div 
        animate={{ 
          x: mousePos.x - 400, 
          y: mousePos.y - 400 
        }}
        transition={{ type: "spring", damping: 35, stiffness: 60, restDelta: 0.001 }}
        className="fixed top-0 left-0 w-[800px] h-[800px] bg-blue-500/[0.12] blur-[120px] rounded-full pointer-events-none -z-10"
      />

      {/* 2. Cyber Grid Perspective (Higher Contrast) */}
      <div className="absolute inset-0 z-[-20] overflow-hidden pointer-events-none">
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1.5px,transparent_1.5px),linear-gradient(to_bottom,#1e293b_1.5px,transparent_1.5px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_80%,transparent_100%)] opacity-30"
          style={{ transform: 'perspective(1000px) rotateX(60deg) translateY(-100px)' }}
        >
          <motion.div 
            animate={{ y: [0, 100] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="w-full h-full bg-[linear-gradient(to_bottom,transparent_0%,rgba(59,130,246,0.15)_50%,transparent_100%)]"
          />
        </div>
      </div>

      {/* 3. Floating Particles System (Added delay for organic feel) */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: Math.random() * 800 }}
          animate={{ 
            opacity: [0, 0.4, 0], 
            y: [null, -200],
            x: [null, (Math.random() - 0.5) * 150] 
          }}
          transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, ease: "linear" }}
          className="absolute w-1 h-1 bg-blue-300 rounded-full pointer-events-none -z-10"
          style={{ left: `${Math.random() * 100}%`, top: '100%' }}
        />
      ))}

      {/* Navbar (Z-50 for clickability) */}
      <nav className="max-w-7xl mx-auto px-8 py-8 flex justify-between items-center border-b border-white/5 backdrop-blur-md relative z-50">
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 text-2xl font-black tracking-tighter italic text-blue-400 cursor-pointer"
        >
          <Zap fill="currentColor" size={28} className="animate-pulse" /> QUIZ.AI
        </motion.div>
        
        <div className="hidden md:flex gap-10 text-[13px] font-bold uppercase tracking-widest text-slate-400">
          <Link to="/" className="hover:text-blue-400 transition-colors relative group">
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all group-hover:w-full" />
          </Link>
          <Link to="/about" className="hover:text-blue-400 transition-colors relative group">
            About
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all group-hover:w-full" />
          </Link>
          <Link to="/support" className="hover:text-blue-400 transition-colors relative group">
            Support
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all group-hover:w-full" />
          </Link>
        </div>
        
        <Link to="/dashboard" className="group bg-blue-600 hover:bg-blue-500 text-white px-7 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center gap-2 shadow-2xl shadow-blue-600/20 active:scale-95">
          Get Started <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-40 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.2em] text-blue-400 mb-10 shadow-inner"
        >
          <Sparkles size={14} className="animate-spin-slow" /> <span>Now integrated with Llama 3.3 Pro</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.95] mb-10 italic"
        >
          LECTURES INTO <br />
          <motion.span 
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            style={{ backgroundSize: "200% auto" }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400"
          >
            QUIZZES
          </motion.span> IN SECONDS.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.4, duration: 1 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-14 leading-relaxed font-medium"
        >
          The intelligent assessment engine for the next generation of learners. 
          Upload any lecture and watch our AI architect a perfect quiz instantly.
        </motion.p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link to="/dashboard" className="group w-full sm:w-auto px-12 py-6 bg-white text-black rounded-[2rem] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue-50 transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.1)]">
            Start Generating <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </Link>
          <button className="w-full sm:w-auto px-12 py-6 bg-slate-900/40 border border-slate-800 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-800 transition-all backdrop-blur-xl">
            <Play size={18} fill="currentColor" /> Watch Demo
          </button>
        </div>
      </section>

      {/* FINAL BACKGROUND LAYERS */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.06] pointer-events-none -z-20" />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#020617] to-transparent -z-10" />
    </div>
  );
}