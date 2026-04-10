import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, History, Settings, Zap, Crown, 
  LogOut, LifeBuoy, Monitor, Sparkles, HelpCircle,
  Trophy, BarChart3, Map // NEW ICONS FOR NEW PAGES
} from 'lucide-react';
import { UserButton, useUser, useClerk } from '@clerk/clerk-react';
import { motion } from 'framer-motion';

export default function Sidebar() {
  const { user } = useUser();
  const { signOut } = useClerk();

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/analytics', icon: BarChart3, label: 'Performance' }, // NEW PAGE LINK
    { path: '/leaderboard', icon: Trophy, label: 'Leaderboard' }, // NEW PAGE LINK
    { path: '/roadmap', icon: Map, label: 'AI Roadmap' },        // NEW PAGE LINK
    { path: '/quiz-view', icon: Monitor, label: 'QuizView' }, // Added Back
    { path: '/features', icon: Sparkles, label: 'Features' },   // Added Back
    { path: '/how-it-works', icon: HelpCircle, label: 'How It Works' }, // Added Back
    { path: '/history', icon: History, label: 'My Library' },
    { path: '/support', icon: LifeBuoy, label: 'Support' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="w-64 bg-[#020617] border-r border-white/5 flex flex-col h-full relative z-50">
      {/* Brand Logo */}
      <div className="p-8">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 text-blue-400 font-black text-2xl tracking-tighter italic cursor-default"
        >
          <Zap fill="currentColor" size={28} className="drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" /> 
          QUIZ.AI
        </motion.div>
      </div>
      
      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              relative group flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all duration-300
              ${isActive 
                ? 'bg-blue-600 text-white shadow-[0_10px_20px_rgba(37,99,235,0.2)]' 
                : 'text-slate-500 hover:bg-white/5 hover:text-slate-200'}
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon size={18} strokeWidth={isActive ? 3 : 2} />
                <span className="relative z-10">{item.label}</span>
                
                {/* Active Indicator Dot - Error Free Version */}
                {isActive && (
                  <motion.div 
                    layoutId="activeTab" 
                    className="absolute left-2 w-1 h-5 bg-white rounded-full" 
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Pro Plan Card */}
      <div className="px-4 mb-6 mt-4">
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-black border border-white/10 rounded-[2rem] p-5 shadow-2xl">
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-600/10 blur-3xl rounded-full" />
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 bg-yellow-400/10 rounded-lg">
              <Crown size={14} className="text-yellow-400" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">Pro Plan</span>
          </div>
          <p className="text-[10px] text-slate-500 mb-4 font-bold leading-relaxed">
            UNLIMITED AI GENERATIONS & <br/>LLAMA 3.3 PRO ACCESS.
          </p>
          <button className="w-full bg-white text-black py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-50 transition-all active:scale-95">
            Upgrade
          </button>
        </div>
      </div>

      {/* User Profile Section */}
      <div className="p-4 border-t border-white/5 bg-white/[0.02] backdrop-blur-xl flex items-center justify-between group">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="border-2 border-blue-600/20 rounded-full p-0.5">
            <UserButton 
              appearance={{
                elements: {
                  avatarBox: "w-8 h-8"
                }
              }}
              afterSignOutUrl="/" 
            />
          </div>
          <div className="flex flex-col overflow-hidden text-left">
            <span className="text-[11px] font-black text-white uppercase tracking-tight truncate">
              {user?.firstName || 'Explorer'}
            </span>
            <span className="text-[9px] text-blue-500 font-black uppercase tracking-widest italic">
              Free Tier
            </span>
          </div>
        </div>
        
        <button 
          onClick={() => signOut()}
          className="p-2.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all active:scale-90"
          title="Logout"
        >
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  );
}