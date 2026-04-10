import React from 'react';
import { ArrowRightCircle, Lock, CheckCircle2, Sparkles, Zap, Target, BrainCircuit, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { analyzePerformance } from '../utils/aiLogic.js';

export default function Roadmap() {
  // --- INJECTED AI CONTEXT (BINA PURANI LOGIC CHEDE) ---
  // Note: Real app mein ye data aap global state ya localStorage se uthayenge
  const mockNeuralIndex = localStorage.getItem('lastNeuralIndex') || 65; 
  // ---------------------------------------------------

  const steps = [
    { 
      title: "React Fundamentals", 
      status: "Completed", 
      desc: "Hooks, Props, and State Management basics mastered via Neural Link.",
      icon: <CheckCircle2 className="text-green-500" size={20} />,
      gradient: "from-green-500/10 to-transparent"
    },
    { 
      title: "Advanced Patterns", 
      status: "Current", 
      desc: "Deep dive into HOCs, Render Props, and custom optimization hooks.",
      icon: <Zap className="text-blue-500 animate-pulse" size={20} />,
      gradient: "from-blue-500/10 to-transparent"
    },
    { 
      title: "System Architecture", 
      status: "Locked", 
      desc: "Scalable frontend structures, Micro-frontends, and Performance Auditing.",
      icon: <Lock className="text-slate-600" size={20} />,
      gradient: "from-slate-800/10 to-transparent"
    },
    { 
      title: "Neural Integration", 
      status: "Locked", 
      desc: "Connecting AI models to edge-side React components for real-time inference.",
      icon: <Target className="text-slate-700" size={20} />,
      gradient: "from-slate-800/10 to-transparent"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto py-16 px-6 relative">
      {/* Background Cyber-Grid Decor */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-20 opacity-20" />

      {/* NEW: AI Neural Status Header (Integrated without touching old header logic) */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3 text-blue-400 font-black text-[10px] uppercase tracking-[0.4em] mb-4"
          >
            <Sparkles size={14} /> Mission Sequence Established
          </motion.div>
          <h2 className="text-6xl font-black text-white italic uppercase tracking-tighter leading-none mb-4">
            Neural <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500">Roadmap</span>
          </h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs max-w-xl leading-relaxed">
            AI has analyzed your performance. Following this trajectory will optimize your development efficiency by 40%.
          </p>
        </div>

        {/* Dynamic AI Score Widget */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-slate-900/60 border border-blue-500/20 p-6 rounded-[2rem] backdrop-blur-xl flex items-center gap-6 shadow-2xl"
        >
          <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
            <BrainCircuit size={32} className="animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
               <Activity size={12} className="text-blue-500" />
               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Cognitive Index</span>
            </div>
            <div className="text-3xl font-black text-white italic tracking-tighter">{mockNeuralIndex}<span className="text-blue-500 text-sm ml-1">PX</span></div>
          </div>
        </motion.div>
      </div>
      
      <div className="relative border-l-2 border-slate-800/60 ml-6 space-y-16">
        {steps.map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="relative pl-12 group"
          >
            {/* Pulsing Connector Node */}
            <div className={`absolute -left-[11px] top-0 w-5 h-5 rounded-full z-10 border-4 border-[#020617] transition-all duration-500 ${
              step.status === 'Completed' ? 'bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.4)]' : 
              step.status === 'Current' ? 'bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)] scale-125' : 
              'bg-slate-800'
            }`} />

            <motion.div 
              whileHover={{ x: 10, scale: 1.01 }}
              className={`bg-slate-900/40 border border-slate-800/60 p-8 rounded-[3rem] backdrop-blur-xl transition-all duration-500 relative overflow-hidden group-hover:border-blue-500/30
                ${step.status === 'Current' ? 'ring-1 ring-blue-500/20 shadow-[0_20px_40px_rgba(0,0,0,0.4)]' : ''}
              `}
            >
              {/* Internal Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-2 ${
                    step.status === 'Completed' ? 'text-green-500' : 
                    step.status === 'Current' ? 'text-blue-500' : 'text-slate-600'
                  }`}>
                    {step.icon} {step.status}
                  </span>
                  <span className="text-slate-800 font-black text-4xl italic tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">0{i+1}</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-black text-white mb-3 uppercase italic tracking-tight">{step.title}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 max-w-2xl">
                  {step.desc}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                   <div className="flex -space-x-2">
                      {[1, 2, 3].map(user => (
                        <div key={user} className="w-6 h-6 rounded-full border-2 border-slate-900 bg-slate-800 text-[8px] flex items-center justify-center font-black text-slate-400">
                           U{user}
                        </div>
                      ))}
                      <span className="text-[9px] text-slate-600 ml-4 font-bold flex items-center tracking-widest uppercase">+1.2k OTHERS</span>
                   </div>
                   
                   {step.status === 'Locked' ? (
                     <div className="flex items-center gap-2 text-slate-700 font-black text-[10px] uppercase tracking-widest">
                       Locked Sequence <Lock size={14} />
                     </div>
                   ) : (
                     <button className="flex items-center gap-3 px-6 py-2.5 bg-white text-black rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-blue-50 transition-all active:scale-90">
                       Initiate Session <ArrowRightCircle size={16} />
                     </button>
                   )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Decorative Final Terminal */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-20 p-10 bg-blue-600/5 border border-blue-500/20 rounded-[3rem] text-center"
      >
        <p className="text-blue-400 font-black text-xs uppercase tracking-[0.5em] mb-2 italic">Neural Master Status</p>
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
          Complete current modules to unlock "System Architecture" phase.
        </p>
      </motion.div>
    </div>
  );
}