import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Target, Users, Zap, ShieldCheck, Globe } from 'lucide-react';

const coreValues = [
  {
    icon: <BrainCircuit className="text-blue-400" size={28} />,
    title: "Neural Accuracy",
    desc: "Leveraging Llama 3.3 Pro to understand context beyond just keywords."
  },
  {
    icon: <Target className="text-purple-400" size={28} />,
    title: "Precision Learning",
    desc: "Designed to eliminate fluff and focus on core academic concepts."
  },
  {
    icon: <Zap className="text-cyan-400" size={28} />,
    title: "Instant Synthesis",
    desc: "From hour-long lectures to structured quizzes in under 60 seconds."
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#020617] text-white py-20 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[10%] left-[-10%] w-[400px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-blue-500 font-black tracking-[0.3em] uppercase text-[11px] mb-4">Our Vision</h2>
            <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mb-8 leading-none">
              REDEFINING <br /> <span className="text-slate-500">KNOWLEDGE</span> <br /> RETENTION.
            </h1>
            <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-xl">
              Quiz.AI was born out of a simple problem: Information overload. We build tools that 
              help students and professionals convert passive watching into active learning using 
              state-of-the-art Large Language Models.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="aspect-square bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 rounded-[4rem] flex items-center justify-center backdrop-blur-3xl relative overflow-hidden group">
              <BrainCircuit size={150} className="text-blue-500/50 group-hover:text-blue-400 transition-colors duration-700" strokeWidth={1} />
              {/* Floating Tech Badges */}
              <div className="absolute top-10 left-10 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl font-black text-[10px] tracking-widest uppercase">Llama 3.3</div>
              <div className="absolute bottom-20 right-10 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl font-black text-[10px] tracking-widest uppercase">Whisper v3</div>
            </div>
          </motion.div>
        </div>

        {/* Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {coreValues.map((val, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-10 bg-slate-900/30 border border-slate-800 rounded-[3rem] hover:border-blue-500/30 transition-all group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform">{val.icon}</div>
              <h3 className="text-xl font-black italic uppercase mb-4 tracking-tight">{val.title}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="bg-blue-600 rounded-[3.5rem] p-12 md:p-20 flex flex-wrap justify-around gap-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
          <div className="relative z-10">
            <h4 className="text-5xl font-black italic tracking-tighter">99.8%</h4>
            <p className="text-blue-100 font-bold uppercase tracking-widest text-[10px] mt-2">Accuracy Rate</p>
          </div>
          <div className="relative z-10">
            <h4 className="text-5xl font-black italic tracking-tighter">2M+</h4>
            <p className="text-blue-100 font-bold uppercase tracking-widest text-[10px] mt-2">Quizzes Generated</p>
          </div>
          <div className="relative z-10">
            <h4 className="text-5xl font-black italic tracking-tighter">&lt;1ms</h4>
            <p className="text-blue-100 font-bold uppercase tracking-widest text-[10px] mt-2">Latency</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}