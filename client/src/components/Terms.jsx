import React from 'react';
import { Scale, AlertCircle } from 'lucide-react';

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#020617] text-white pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Scale size={32} className="text-slate-600" />
          <h1 className="text-6xl font-black italic tracking-tighter uppercase">Terms</h1>
        </div>

        <div className="space-y-10">
          <section className="p-10 border-2 border-dashed border-slate-800 rounded-[3rem]">
            <h3 className="text-red-500 font-black uppercase text-[10px] tracking-widest mb-4 flex items-center gap-2">
              <AlertCircle size={14} /> Crucial Notice
            </h3>
            <p className="text-slate-300 text-sm leading-7">
              By using Quiz.AI, you acknowledge that AI-generated quizzes may occasionally contain "hallucinations." Users are advised to cross-reference important academic facts.
            </p>
          </section>

          <div className="grid gap-8">
            <div className="space-y-2">
              <h2 className="text-white font-bold uppercase tracking-tight italic">Acceptable Use</h2>
              <p className="text-slate-500 text-sm leading-7 font-medium">You may not use this platform to generate quizzes for copyrighted commercial movies or restricted government content. We monitor API patterns for abuse.</p>
            </div>

            <div className="space-y-2">
              <h2 className="text-white font-bold uppercase tracking-tight italic">Termination</h2>
              <p className="text-slate-500 text-sm leading-7 font-medium">Violation of our "Neural Scraping" policy (automated harvesting of AI responses) will result in an immediate IP-level ban without refund.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}