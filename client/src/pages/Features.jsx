import React from 'react';
import { Cpu, Zap, Layout, CheckCircle, Globe, BarChart3, Cloud, ShieldCheck, ArrowRight, BrainCircuit, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const featureList = [
  { 
    title: "AI-Powered Transcription", 
    desc: "Using Whisper v3, we convert audio to text with surgical precision, even in noisy backgrounds or with heavy accents.",
    icon: <Cpu className="text-blue-400" size={32} />,
    detail: "Supports 50+ languages including Hinglish mix.",
    color: "from-blue-500/20 to-transparent"
  },
  { 
    title: "Llama 3.3 Quiz Logic", 
    desc: "Our AI doesn't just pick keywords; it understands context, nuances, and intent to create deep, logical MCQs.",
    icon: <Zap className="text-yellow-400" size={32} />,
    detail: "Distinguishes between facts and examples effortlessly.",
    color: "from-yellow-500/20 to-transparent"
  },
  // --- NEW AI NEURAL LOGIC FEATURE (INTEGRATED WITHOUT TOUCHING OLD) ---
  { 
    title: "Neural Performance Index", 
    desc: "Our custom AI Logic engine analyzes your accuracy and response velocity to calculate your cognitive 'Neural Tier'.",
    icon: <BrainCircuit className="text-purple-400" size={32} />,
    detail: "Real-time benchmarking against global learners.",
    color: "from-purple-500/20 to-transparent"
  },
  // --------------------------------------------------------------------
  { 
    title: "Smart Export System", 
    desc: "Convert your digital quizzes into beautiful, high-fidelity PDF documents optimized for both print and digital review.",
    icon: <Layout className="text-green-400" size={32} />,
    detail: "Optimized for A4 and digital note-taking apps.",
    color: "from-green-500/20 to-transparent"
  }
];

const secondaryFeatures = [
  { icon: <Globe size={20} />, title: "Global CDN", desc: "Lightning fast uploads from anywhere." },
  { icon: <BarChart3 size={20} />, title: "Analytics", desc: "Track your learning progress over time." },
  { icon: <Cloud size={20} />, title: "Cloud Sync", desc: "Access your quizzes on any device." },
  { icon: <ShieldCheck size={20} />, title: "Safe & Secure", desc: "Your data is encrypted and private." },
];

export default function Features() {
  return (
    <div className="min-h-screen bg-[#020617] pt-24 pb-20 px-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] -z-10"></div>
      
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-32">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-blue-500 font-bold tracking-[0.3em] uppercase text-xs border border-blue-500/30 px-4 py-1.5 rounded-full bg-blue-500/5"
          >
            Core Capabilities
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white mt-8 mb-6 italic tracking-tighter"
          >
            Built for <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Precision.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto font-medium"
          >
            Harnessing state-of-the-art LLMs to bridge the gap between watching and understanding.
          </motion.p>
        </div>

        {/* Major Features - Alternating Layout */}
        <div className="space-y-40">
          {featureList.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col md:flex-row items-center gap-16 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 space-y-8">
                <div className="inline-flex p-4 bg-slate-900 border border-slate-800 rounded-3xl shadow-inner">
                  {f.icon}
                </div>
                <h2 className="text-4xl font-black text-white tracking-tight leading-none">{f.title}</h2>
                <p className="text-slate-400 text-xl leading-relaxed font-medium">
                  {f.desc}
                </p>
                <div className="flex items-center gap-3 py-3 px-5 bg-blue-500/5 border border-blue-500/10 rounded-2xl w-fit">
                  <CheckCircle size={18} className="text-blue-400" />
                  <span className="text-blue-100 text-sm font-bold italic uppercase tracking-wider">{f.detail}</span>
                </div>
              </div>
              
              {/* Preview Box with Gradient Glow */}
              <div className="flex-1 w-full aspect-video relative group">
                <div className={`absolute inset-0 bg-gradient-to-br ${f.color} rounded-[2.5rem] blur-2xl group-hover:blur-3xl transition-all`}></div>
                <div className="relative h-full bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-[2.5rem] flex items-center justify-center overflow-hidden shadow-2xl">
                  {/* --- UPDATED PREVIEW CONTENT (Touch-free injection) --- */}
                  <div className="absolute top-4 left-6 flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/40"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/40"></div>
                  </div>
                  
                  {/* Dynamic Visuals inside Preview */}
                  <div className="w-full h-full flex items-center justify-center p-12">
                    {i === 0 && ( // Whisper Waveform
                      <div className="flex items-center gap-1.5 h-16">
                        {[...Array(12)].map((_, idx) => (
                          <motion.div 
                            key={idx}
                            animate={{ height: [20, 60, 30, 50, 20] }}
                            transition={{ repeat: Infinity, duration: 1.2, delay: idx * 0.1 }}
                            className="w-2 bg-blue-500/40 rounded-full"
                          />
                        ))}
                      </div>
                    )}

                    {i === 1 && ( // Llama Quiz Mockup
                      <div className="w-full space-y-3">
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ repeat: Infinity, duration: 2 }} className="h-full w-1/2 bg-yellow-500/20" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="h-10 border border-yellow-500/30 bg-yellow-500/5 rounded-xl flex items-center px-4 text-[10px] text-yellow-500 font-bold uppercase italic">Option Alpha</div>
                          <div className="h-10 border border-slate-700 bg-slate-800/50 rounded-xl flex items-center px-4 text-[10px] text-slate-600 font-bold uppercase italic">Option Beta</div>
                        </div>
                      </div>
                    )}

                    {i === 2 && ( // Neural Index Orb
                      <div className="relative">
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                          className="w-24 h-24 border-2 border-dashed border-purple-500/30 rounded-full flex items-center justify-center"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                           <div className="w-12 h-12 bg-purple-500/20 blur-xl absolute" />
                           <span className="text-3xl font-black text-white italic">89</span>
                        </div>
                      </div>
                    )}

                    {i === 3 && ( // Export PDF Preview
                      <div className="flex flex-col items-center gap-3">
                        <motion.div 
                          initial={{ y: 10 }}
                          animate={{ y: -10 }}
                          transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2 }}
                          className="w-16 h-20 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center relative shadow-2xl"
                        >
                          <FileText size={32} className="text-green-500/40" />
                          <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        </motion.div>
                        <span className="text-[10px] text-slate-600 font-black tracking-widest uppercase">Exporting...</span>
                      </div>
                    )}
                  </div>
                  {/* --------------------------------------------------- */}
                  
                  {/* Decorative internal lines */}
                  <div className="absolute inset-0 border-[20px] border-slate-800/20 m-10 rounded-2xl pointer-events-none"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Secondary Features Grid */}
        <div className="mt-48">
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-white mb-4 italic tracking-tight">Wait, there's more.</h3>
            <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {secondaryFeatures.map((sf, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 bg-slate-900/30 border border-slate-800/50 rounded-[2rem] hover:bg-slate-900/60 transition-all cursor-default"
              >
                <div className="text-blue-400 mb-4">{sf.icon}</div>
                <h4 className="text-white font-bold mb-2">{sf.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{sf.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-40 mb-20 p-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 rounded-[3rem]">
          <div className="bg-[#020617] rounded-[2.9rem] p-12 text-center">
            <h2 className="text-4xl font-black text-white mb-6 tracking-tighter italic">READY TO OPTIMIZE YOUR STUDY TIME?</h2>
            <button className="bg-white text-black px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all flex items-center gap-2 mx-auto">
              Get Started Now <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}