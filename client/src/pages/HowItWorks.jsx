import React from 'react';
import { motion } from 'framer-motion';
import { Upload, Cpu, FileText, CheckCircle, ArrowRight, Zap, Sparkles, Layers } from 'lucide-react';

const steps = [
  {
    icon: <Upload className="text-blue-400" size={32} />,
    title: "Data Ingestion",
    desc: "Paste any YouTube link or drop a video file. Our system begins by extracting high-fidelity audio streams for analysis.",
    color: "blue"
  },
  {
    icon: <Cpu className="text-indigo-400" size={32} />,
    title: "Neural Transcription",
    desc: "Whisper v3 processes the audio, converting speech to timestamped text with industry-leading accuracy in 50+ languages.",
    color: "indigo"
  },
  {
    icon: <Layers className="text-cyan-400" size={32} />,
    title: "Contextual Extraction",
    desc: "Llama 3.3 Pro scans the transcript to identify core concepts, removing fluff and focusing on high-value educational data.",
    color: "cyan"
  },
  {
    icon: <FileText className="text-purple-400" size={32} />,
    title: "Quiz Synthesis",
    desc: "Our AI generates structured MCQs, ensuring each question tests real understanding rather than simple memorization.",
    color: "purple"
  }
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-[#020617] text-white pt-24 pb-20 px-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-8"
          >
            <Sparkles size={14} /> Pipeline Architecture
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-black italic tracking-tighter mb-8 leading-none"
          >
            FROM RAW VIDEO <br /> TO <span className="text-blue-500">SMART QUIZZES.</span>
          </motion.h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
            Our multi-stage AI pipeline ensures that you get the most accurate 
            and challenging assessments from any video source.
          </p>
        </div>

        {/* Steps with Connectors */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 relative"
        >
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] backdrop-blur-xl relative overflow-hidden group"
            >
              <div className="relative z-10">
                <div className={`w-16 h-16 bg-${step.color}-500/10 rounded-2xl flex items-center justify-center border border-${step.color}-500/20 mb-8 group-hover:scale-110 transition-transform`}>
                  {step.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 italic uppercase tracking-tight">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed font-medium mb-6">
                  {step.desc}
                </p>
                <div className="flex items-center gap-2 text-[10px] font-black tracking-widest text-slate-500 uppercase">
                  Step 0{idx + 1} <ArrowRight size={12} />
                </div>
              </div>
              
              {/* Animated Background Number */}
              <span className="absolute bottom-[-20px] right-4 text-[120px] font-black text-slate-800/20 italic pointer-events-none select-none group-hover:text-blue-500/10 transition-colors">
                {idx + 1}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Technical Callout */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-32 p-12 bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/5 rounded-[3.5rem] text-center backdrop-blur-sm"
        >
          <Zap className="mx-auto text-yellow-400 mb-6" size={40} fill="currentColor" />
          <h2 className="text-3xl font-black mb-4 italic uppercase tracking-tighter">Real-Time Processing</h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-8 font-medium">
            Our distributed workers handle transcription and quiz generation in parallel, 
            meaning a 1-hour lecture becomes a quiz in under 60 seconds.
          </p>
          <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="font-black text-xs tracking-widest">WHISPER V3</span>
            <span className="font-black text-xs tracking-widest">LLAMA 3.3 PRO</span>
            <span className="font-black text-xs tracking-widest">REACT SKELETON</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}