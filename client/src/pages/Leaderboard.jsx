import React, { useEffect, useRef, useState } from 'react';
import { Trophy, Medal, Crown, Star, TrendingUp, ShieldCheck, Zap, Camera, Power } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Leaderboard() {
  // --- REAL CAMERA LOGIC (WITH ON/OFF CONTROL) ---
  const videoRef = useRef(null);
  const [isCamOn, setIsCamOn] = useState(true);

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsCamOn(false);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCamOn(true);
      }
    } catch (err) {
      console.error("Camera access denied bhyii:", err);
    }
  };

  useEffect(() => {
    if (isCamOn) startCamera();
    return () => stopCamera(); 
  }, []);

  const handleToggle = () => {
    if (isCamOn) stopCamera();
    else startCamera();
  };
  // --------------------------------------------------

  const leaders = [
    { name: "Aryan Tech", score: 9850, rank: 1, accuracy: 98, status: "Grandmaster" },
    { name: "Neural Ninja", score: 9200, rank: 2, accuracy: 94, status: "Elite" },
    { name: "Logic Ghost", score: 8900, rank: 3, accuracy: 91, status: "Expert" },
    { name: "User_882", score: 7500, rank: 4, accuracy: 85, status: "Striver" },
    { name: "Cyber Phoenix", score: 6200, rank: 5, accuracy: 78, status: "Striver" },
  ];

  const containerVars = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  };

  const itemVars = {
    hidden: { y: 30, opacity: 0, scale: 0.95 },
    visible: { 
      y: 0, 
      opacity: 1, 
      scale: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-16 px-6 relative overflow-hidden">
      {/* --- CYBER GRID BACKGROUND --- */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] -z-20" />
      
      {/* --- ZINDA BACKGROUND ELEMENTS --- */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] animate-pulse -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 blur-[120px] animate-bounce-slow -z-10" />

      {/* --- LIVE CAMERA PROCTORING MODULE --- */}
      <div className="flex justify-center mb-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative p-[1px] bg-gradient-to-r from-blue-500/50 to-purple-500/50 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.15)]"
        >
          <div className="bg-slate-950/90 backdrop-blur-xl px-6 py-4 flex items-center gap-6 rounded-[1.7rem]">
            <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-blue-500/30 bg-black flex items-center justify-center">
              {isCamOn ? (
                <>
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    muted 
                    className="w-full h-full object-cover grayscale contrast-125"
                  />
                  <motion.div 
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-[1px] bg-blue-400 shadow-[0_0_10px_#60a5fa] z-10"
                  />
                </>
              ) : (
                <div className="text-slate-700 font-black text-[10px] uppercase">Offline</div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 text-blue-400 mb-1">
                <Camera size={14} className={isCamOn ? "animate-pulse" : ""} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Live Identity Link</span>
              </div>
              <h3 className="text-white font-black text-sm italic uppercase">{isCamOn ? "Proctoring Active" : "Neural Link Cut"}</h3>
              <button 
                onClick={handleToggle}
                className={`mt-2 flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase transition-all ${
                  isCamOn ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'
                }`}
              >
                <Power size={10} /> {isCamOn ? "Turn Off" : "Turn On"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Header Section */}
      <div className="text-center mb-20 relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 mb-6"
        >
          <span className="flex items-center gap-2 text-blue-400 text-[9px] font-black uppercase tracking-[0.4em]">
            <Zap size={12} fill="currentColor" className="animate-pulse" /> Neural Combat Arena
          </span>
        </motion.div>
        
        <h2 className="text-6xl md:text-7xl font-black text-white italic uppercase tracking-tighter mb-4 drop-shadow-2xl">
          Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Rankings</span>
        </h2>
        <p className="text-slate-500 font-bold uppercase tracking-[0.5em] text-xs">Synchronizing Player Data...</p>
      </div>

      {/* Rankings List */}
      <motion.div 
        variants={containerVars}
        initial="hidden"
        animate="visible"
        className="space-y-6 relative"
      >
        {leaders.map((u, i) => (
          <motion.div 
            variants={itemVars}
            key={i} 
            whileHover={{ scale: 1.02, x: 10 }}
            className={`relative group flex flex-col md:flex-row items-center justify-between p-1 bg-gradient-to-r transition-all duration-500 rounded-[2.5rem]
              ${i === 0 ? 'from-yellow-500/20 via-slate-900/80 to-slate-900/80 p-[2px] shadow-[0_0_30px_rgba(234,179,8,0.1)] border border-yellow-500/20' : 
                i === 1 ? 'from-slate-400/20 via-slate-900/80 to-slate-900/80 border border-slate-700/50' : 
                'from-slate-800/40 via-slate-900/80 to-slate-900/80 border border-white/5'}
            `}
          >
            <div className="flex flex-1 items-center gap-8 p-6 w-full">
              {/* Rank Badge */}
              <div className="relative">
                <span className={`text-3xl font-black italic w-16 block text-center ${
                  i === 0 ? 'text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]' : 
                  i === 1 ? 'text-slate-300' : 
                  i === 2 ? 'text-orange-400' : 'text-slate-700'
                }`}>
                  {i === 0 ? <Crown size={32} className="mx-auto animate-bounce" /> : `#${i + 1}`}
                </span>
              </div>

              {/* Avatar & Info */}
              <div className="relative">
                <div className={`w-16 h-16 rounded-[1.5rem] bg-slate-950 border-2 flex items-center justify-center font-black text-2xl text-white shadow-2xl transition-transform group-hover:rotate-12 ${
                  i === 0 ? 'border-yellow-500/50' : 'border-slate-800'
                }`}>
                  {u.name[0]}
                </div>
                {i === 0 && <ShieldCheck className="absolute -top-2 -right-2 text-blue-400 bg-slate-950 rounded-full" size={20} />}
              </div>

              <div className="flex-1 text-left">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="font-black text-xl text-white uppercase tracking-tight">{u.name}</h4>
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border ${
                    i === 0 ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' : 'bg-white/5 text-slate-400 border-white/5'
                  }`}>
                    {u.status}
                  </span>
                </div>
                
                {/* Accuracy Visualizer */}
                <div className="flex items-center gap-4">
                  <div className="w-full max-w-[200px] bg-slate-800/50 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${u.accuracy}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className={`h-full rounded-full ${
                        i === 0 ? 'bg-yellow-500' : 'bg-blue-500'
                      }`}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">{u.accuracy}% ACCURACY</span>
                </div>
              </div>
            </div>

            {/* Score Section */}
            <div className="px-10 py-6 text-center md:text-right border-t md:border-t-0 md:border-l border-white/5 w-full md:w-auto">
              <div className="flex flex-col">
                <span className="text-3xl font-black text-white italic tracking-tighter flex items-center justify-center md:justify-end gap-2">
                  {u.score.toLocaleString()} 
                  <TrendingUp size={18} className="text-green-500" />
                </span>
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">Total Intelligence XP</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Footer Decor */}
      <p className="mt-20 text-center text-slate-800 text-[10px] font-black uppercase tracking-[1em] animate-pulse">
        System Protocol: Rankings Updated Every 60 Seconds
      </p>
    </div>
  );
}