import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Sparkles, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 px-4 mt-auto relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Section */}
        <div className="col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-4 group">
            <div className="bg-blue-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
              <Sparkles className="text-white" size={20} />
            </div>
            <span className="text-xl font-black text-white tracking-tighter uppercase italic">Quiz.AI</span>
          </Link>
          <p className="text-slate-500 text-sm leading-relaxed font-medium">
            Advanced artificial intelligence for converting video content into structured educational assessments.
          </p>
        </div>

        {/* Product Links */}
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px]">Product</h4>
          <ul className="space-y-4 text-sm text-slate-500 font-medium">
            <li><Link to="/dashboard" className="hover:text-blue-400 transition-colors">Quiz Generator</Link></li>
            <li><Link to="/history" className="hover:text-blue-400 transition-colors">Content Library</Link></li>
            <li><Link to="/features" className="hover:text-blue-400 transition-colors">Platform Features</Link></li>
          </ul>
        </div>

        {/* Support & Legal Links */}
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px]">Support</h4>
          <ul className="space-y-4 text-sm text-slate-500 font-medium">
            <li><Link to="/docs" className="hover:text-blue-400 transition-colors">Documentation</Link></li>
            <li><Link to="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link></li>
            <li><Link to="/support" className="hover:text-blue-400 transition-colors">Contact Support</Link></li>
          </ul>
        </div>

        {/* Newsletter Section */}
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px]">Newsletter</h4>
          <p className="text-slate-500 text-xs mb-4 font-medium italic">Subscribe for Llama 3.3 updates & API releases.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Work email" 
              className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500 w-full transition-all placeholder:text-slate-700 font-medium"
            />
            <button className="bg-blue-600 p-2 rounded-xl hover:bg-blue-500 transition-all hover:scale-105 flex items-center justify-center min-w-[40px] shadow-lg shadow-blue-600/20">
              <ArrowRight className="text-white" size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-600 text-[9px] font-black uppercase tracking-[0.3em]">
          Copyright 2026 Quiz.AI — Architected with Llama 3.3
        </p>
        <div className="flex gap-8 text-slate-500">
          <Github size={16} className="hover:text-white cursor-pointer transition-colors" />
          <Twitter size={16} className="hover:text-white cursor-pointer transition-colors" />
          <Linkedin size={16} className="hover:text-white cursor-pointer transition-colors" />
        </div>
      </div>
    </footer>
  );
}