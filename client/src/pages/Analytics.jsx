import React from 'react';
import { Activity, Zap, Target, TrendingUp, BarChart, Clock, Brain } from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart as ReBarChart, Bar, Cell 
} from 'recharts';

// Mock Data for the Chart
const performanceData = [
  { day: 'Mon', score: 45, time: 2.1 },
  { day: 'Tue', score: 52, time: 1.8 },
  { day: 'Wed', score: 48, time: 2.4 },
  { day: 'Thu', score: 70, time: 1.5 },
  { day: 'Fri', score: 65, time: 1.7 },
  { day: 'Sat', score: 85, time: 1.2 },
  { day: 'Sun', score: 92, time: 1.1 },
];

export default function Analytics() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-6 relative">
      {/* Background Ambient FX */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[150px] -z-10 animate-pulse" />
      
      <div className="mb-12">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-5xl font-black text-white italic uppercase tracking-tighter mb-2"
        >
          Neural <span className="text-blue-500">Analytics</span>
        </motion.h2>
        <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px]">Biometric Performance Tracking v1.0.4</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Overall Accuracy', val: '92.4%', icon: <Target size={20}/>, color: 'text-blue-400', bg: 'bg-blue-400/10' },
          { label: 'Response Velocity', val: '0.8s', icon: <Zap size={20}/>, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
          { label: 'Neural Streak', val: '14 Days', icon: <Activity size={20}/>, color: 'text-green-400', bg: 'bg-green-400/10' },
          { label: 'IQ Progression', val: '+12.5%', icon: <TrendingUp size={20}/>, color: 'text-purple-400', bg: 'bg-purple-400/10' }
        ].map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-[2rem] backdrop-blur-xl group hover:border-blue-500/30 transition-all"
          >
            <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              {stat.icon}
            </div>
            <p className="text-slate-500 font-black text-[9px] uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-3xl font-black text-white italic tracking-tighter">{stat.val}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Performance Graph */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 bg-slate-900/40 border border-slate-800/60 p-8 rounded-[3rem] backdrop-blur-xl relative overflow-hidden"
        >
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-white font-black uppercase tracking-widest text-xs flex items-center gap-2">
                <BarChart size={14} className="text-blue-500" /> Efficiency Growth Matrix
              </h3>
            </div>
            <select className="bg-slate-800 text-slate-300 text-[10px] font-bold px-4 py-2 rounded-full border-none outline-none">
              <option>Last 7 Cycles</option>
              <option>Last 30 Cycles</option>
            </select>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" stroke="#475569" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid #1e293b', fontSize: '12px' }}
                  itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Focus Areas */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-slate-900/40 border border-slate-800/60 p-8 rounded-[3rem] backdrop-blur-xl"
        >
          <h3 className="text-white font-black uppercase tracking-widest text-xs mb-8 flex items-center gap-2">
            <Brain size={14} className="text-purple-500" /> Focus Domains
          </h3>
          
          <div className="space-y-6">
            {[
              { subject: 'React Hooks', level: 90, color: 'bg-blue-500' },
              { subject: 'System Design', level: 65, color: 'bg-purple-500' },
              { subject: 'Data Structure', level: 45, color: 'bg-indigo-500' },
              { subject: 'Node.js Architecture', level: 80, color: 'bg-green-500' },
            ].map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                  <span className="text-slate-400">{skill.subject}</span>
                  <span className="text-white">{skill.level}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={`h-full ${skill.color} rounded-full shadow-[0_0_10px_rgba(59,130,246,0.3)]`} 
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-blue-600/5 border border-blue-500/20 rounded-[2rem]">
            <p className="text-[10px] text-blue-400 font-black uppercase tracking-[.2em] mb-2 italic">AI Insight:</p>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">
              Your "System Design" node is underperforming. We recommend initiating a focused session to stabilize efficiency.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}