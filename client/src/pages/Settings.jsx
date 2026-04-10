import React, { useState } from 'react'; // Added useState for logic
import { useUser, useClerk } from '@clerk/clerk-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Mail, Shield, Bell, Trash2, 
  LogOut, ChevronRight, Zap, Globe, 
  CreditCard, Smartphone, ShieldCheck, Upload, CheckCircle // Added CheckCircle icon
} from 'lucide-react';

export default function Settings() {
  const { user } = useUser();
  const { signOut } = useClerk();

  // --- LOGIC FOR KYC (Hidden inside existing component) ---
  const [kycStatus, setKycStatus] = useState('Not Verified');
  const [isVerifying, setIsVerifying] = useState(false);

  const startVerification = () => {
    setIsVerifying(true);
    setKycStatus('Verifying...');
    setTimeout(() => {
      setIsVerifying(false);
      setKycStatus('Verified');
    }, 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      initial="hidden" animate="visible" variants={containerVariants}
      className="max-w-5xl mx-auto space-y-8 pb-20"
    >
      {/* Header with Glass Effect */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-8">
        <div>
          <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase leading-none">Settings</h1>
          <p className="text-slate-500 mt-2 font-medium text-sm tracking-wide">Configure your AI workspace and account security.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-1.5 bg-blue-500/5 border border-blue-500/20 rounded-full">
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest text-nowrap">Pro Account Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: Profile & Identity */}
        <motion.div variants={itemVariants} className="md:col-span-2 space-y-6">
          <div className="bg-slate-900/40 border border-slate-800 rounded-[2rem] p-8 flex items-center justify-between group hover:border-slate-700 transition-all">
            <div className="flex items-center gap-6">
              <div className="relative group/avatar">
                <img src={user?.imageUrl} alt="profile" className="w-20 h-20 rounded-[1.5rem] object-cover ring-2 ring-slate-800" />
                <div className="absolute inset-0 bg-black/40 rounded-[1.5rem] opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center transition-all cursor-pointer">
                  <span className="text-[10px] font-bold text-white uppercase">Change</span>
                </div>
              </div>
              <div>
                <h2 className="text-xl font-black text-white tracking-tight">{user?.fullName}</h2>
                <div className="flex items-center gap-2 text-slate-500 mt-1">
                  <Mail size={14} />
                  <span className="text-sm font-medium italic">{user?.primaryEmailAddress?.emailAddress}</span>
                </div>
              </div>
            </div>
            <button className="bg-white text-black px-5 py-2 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-xl shadow-white/5 active:scale-95">
              Edit
            </button>
          </div>

          {/* Quick Settings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/40 border border-slate-800 rounded-[2rem] p-6 space-y-4">
              <div className="p-3 bg-blue-500/10 rounded-2xl w-fit border border-blue-500/20 text-blue-400">
                <Shield size={20} />
              </div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider italic">Two-Factor Auth</h4>
              <p className="text-slate-500 text-xs font-medium">Add an extra layer of security to your account.</p>
              <button className="text-blue-500 text-xs font-black uppercase tracking-tighter hover:underline flex items-center gap-1">Enable <ChevronRight size={14} /></button>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-[2rem] p-6 space-y-4">
              <div className="p-3 bg-purple-500/10 rounded-2xl w-fit border border-purple-500/20 text-purple-400">
                <Zap size={20} />
              </div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider italic">API Usage</h4>
              <p className="text-slate-500 text-xs font-medium">Monitor your Llama 3.3 model consumption.</p>
              <button className="text-purple-500 text-xs font-black uppercase tracking-tighter hover:underline flex items-center gap-1">View API <ChevronRight size={14} /></button>
            </div>
          </div>

          {/* --- NEW KYC VERIFICATION SECTION --- */}
          <motion.div variants={itemVariants} className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 border border-blue-500/20 rounded-[2rem] p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
               <ShieldCheck size={120} className="text-blue-400" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-500 rounded-lg text-white">
                  <ShieldCheck size={18} />
                </div>
                <h3 className="text-white font-black text-lg uppercase tracking-tighter italic">Identity Verification (KYC)</h3>
              </div>
              <p className="text-slate-400 text-sm max-w-md mb-6 font-medium">
                Verify your identity to increase daily generation limits and enable 1-click quiz exports.
              </p>
              <div className="flex flex-wrap gap-4">
                {kycStatus !== 'Verified' ? (
                  <button 
                    onClick={startVerification}
                    disabled={isVerifying}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95 shadow-lg shadow-blue-600/20"
                  >
                    {isVerifying ? <Zap size={14} className="animate-spin" /> : <Upload size={14} />} 
                    {isVerifying ? 'Processing...' : 'Start Verification'}
                  </button>
                ) : (
                  <div className="flex items-center gap-2 px-6 py-3 bg-green-500/20 border border-green-500/30 text-green-500 rounded-xl font-black text-[10px] uppercase tracking-[0.2em]">
                    <CheckCircle size={14} /> Identity Secured
                  </div>
                )}
                
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl text-[10px] font-black uppercase text-slate-500 tracking-widest">
                   Status: <span className={kycStatus === 'Verified' ? "text-green-500" : "text-amber-500"}>{kycStatus}</span>
                </div>
              </div>
            </div>
          </motion.div>
          {/* --- END KYC SECTION --- */}

        </motion.div>

        {/* Right Column: Sidebar Settings */}
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="bg-slate-900/40 border border-slate-800 rounded-[2rem] p-2">
            <div className="p-6 pb-2">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 italic">Preferences</h4>
              <div className="space-y-4 font-bold text-xs text-slate-300">
                <div className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/40 transition-all cursor-pointer">
                  <span className="flex items-center gap-3"><Bell size={16} /> Notifications</span>
                  <div className="w-8 h-4 bg-blue-600 rounded-full relative"><div className="w-3 h-3 bg-white rounded-full absolute right-1 top-0.5" /></div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/40 transition-all cursor-pointer">
                  <span className="flex items-center gap-3"><Globe size={16} /> Language</span>
                  <span className="text-slate-600 uppercase">EN-US</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/40 transition-all cursor-pointer">
                  <span className="flex items-center gap-3"><Smartphone size={16} /> Mobile Sync</span>
                  <div className="w-8 h-4 bg-slate-700 rounded-full relative"><div className="w-3 h-3 bg-white rounded-full absolute left-1 top-0.5" /></div>
                </div>
              </div>
            </div>
            <div className="p-4 pt-0">
               <button 
                onClick={() => signOut()}
                className="w-full mt-4 flex items-center justify-center gap-2 p-4 bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 rounded-2xl text-red-500 transition-all group"
              >
                <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
                <span className="font-black text-xs uppercase tracking-widest">Sign Out Session</span>
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900/40 to-slate-900/10 border border-slate-800 rounded-[2rem] p-8 text-center group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 blur-2xl -z-10 group-hover:bg-blue-500/20 transition-all" />
            <h4 className="text-white font-black text-sm uppercase tracking-tighter mb-2 italic underline underline-offset-4 decoration-blue-500">Need Help?</h4>
            <p className="text-slate-500 text-[10px] font-medium leading-relaxed mb-4">Our dedicated support team is available 24/7 for Enterprise users.</p>
            <button className="text-white text-[10px] font-black uppercase tracking-widest border-b border-white/20 hover:border-white transition-all pb-1">Contact Support</button>
          </div>
        </motion.div>
      </div>

      <p className="text-center text-slate-700 text-[9px] font-black uppercase tracking-[0.4em] pt-12">
        Quiz.ai Unified Settings Control — Secure Link v1.0
      </p>
    </motion.div>
  );
}