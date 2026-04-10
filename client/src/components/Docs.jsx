import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Terminal, Cpu, Zap, Search } from 'lucide-react';

export default function Docs() {
  return (
    <div className="min-h-screen bg-[#020617] text-white pt-32 pb-20 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-blue-600/10 blur-[120px] -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <header className="mb-16">
          <div className="flex items-center gap-3 text-blue-500 mb-4">
            <BookOpen size={24} />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Engine v1.0</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-6">Documentation</h1>
          <p className="text-slate-500 text-lg font-medium">Master the art of AI-driven assessment generation.</p>
        </header>

        <div className="space-y-20">
          <section>
            <h3 className="text-xl font-bold mb-6 italic border-l-4 border-blue-600 pl-4">The Workflow</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Ingestion", desc: "Paste any YouTube link or upload raw MP4/MP3 files directly to our secure cloud.", icon: <Terminal size={20}/> },
                { title: "Neural Sync", desc: "Whisper v3 processes the audio to create a frame-accurate transcript.", icon: <Cpu size={20}/> }
              ].map((item, i) => (
                <div key={i} className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] hover:border-slate-700 transition-all">
                  <div className="text-blue-500 mb-4">{item.icon}</div>
                  <h4 className="font-black uppercase tracking-tight mb-2 italic">{item.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-blue-600/5 border border-blue-500/20 p-10 rounded-[3rem]">
            <h3 className="text-white font-black italic uppercase mb-4 flex items-center gap-2">
              <Zap size={20} className="text-yellow-400 fill-yellow-400" /> Pro Tip
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              For best results, ensure the lecture audio has minimal background noise. Our Llama 3.3 model performs best with clear, structured academic content.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}