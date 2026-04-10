import React from 'react';
import { ShieldCheck, EyeOff, Lock } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#020617] text-white pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-6xl font-black italic tracking-tighter uppercase mb-4">Privacy</h1>
        <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.3em] mb-12">Security Protocol v2.4</p>

        <div className="space-y-12 text-slate-400 font-medium leading-relaxed">
          <div className="p-8 bg-slate-900/30 border border-slate-800 rounded-[2.5rem] flex gap-6 items-start">
            <Lock className="text-blue-500 shrink-0" />
            <p className="text-sm">We use 256-bit encryption for all data transmissions. Your personal information is siloed and never shared with LLM training sets.</p>
          </div>

          <section className="space-y-4">
            <h2 className="text-white font-bold text-xl italic uppercase tracking-tight">1. Data Storage</h2>
            <p>We do not store your raw video files. Once the transcription and quiz generation are complete, the temporary files are purged from our RAM-only servers within 24 hours.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-white font-bold text-xl italic uppercase tracking-tight">2. User Rights</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>Right to request immediate data deletion.</li>
              <li>Right to export your quiz history in JSON/PDF format.</li>
              <li>Complete control over your Clerk-authenticated profile.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}