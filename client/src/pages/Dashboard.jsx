import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '@clerk/clerk-react';
import { Upload, Sparkles, Zap, CheckCircle, Cpu, Loader2, Database, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("Initializing...");
  const { getToken } = useAuth();

  // Status simulation during loading
  useEffect(() => {
    if (loading) {
      const statuses = [
        "Uploading video to secure cloud...",
        "Whisper v3: Extracting audio transcript...",
        "Llama 3.3: Analyzing core concepts...",
        "Generating logical MCQs...",
        "Finalizing your genius quiz..."
      ];
      let i = 0;
      const interval = setInterval(() => {
        i = (i + 1) % statuses.length;
        setStatus(statuses[i]);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [loading]);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const token = await getToken();
      const formData = new FormData();
      formData.append('video', file);
      
      // Replace with your real backend URL
      await axios.post('http://localhost:5000/generate-quiz', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      alert("Magic Done! Check History.");
      setFile(null); // Reset after success
    } catch (err) { 
      console.error(err); 
      alert("Something went wrong. Try again.");
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      {/* Header Section */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-black text-white tracking-tight"
          >
            Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Genius</span> Quiz
          </motion.h1>
          <p className="text-slate-400 mt-2">Upload your lecture and let AI do the heavy lifting.</p>
        </div>
        <div className="hidden md:flex gap-4">
          <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50 backdrop-blur-xl">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Credits Left</p>
            <p className="text-xl font-black text-white">12 / 15</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {!loading ? (
          // --- UPLOAD STATE ---
          <motion.div 
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            
            <div className="relative bg-slate-900 border border-slate-700/50 rounded-[2rem] p-12 text-center overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
              
              <label className="cursor-pointer block space-y-6">
                <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-slate-700 group-hover:scale-110 transition-transform duration-500 shadow-2xl">
                  {file ? <CheckCircle className="text-cyan-400" size={32} /> : <Upload className="text-blue-400" size={32} />}
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">
                    {file ? file.name : "Drop your lecture video"}
                  </h3>
                  <p className="text-slate-400 max-w-xs mx-auto">MP4, MKV or MOV up to 100MB.</p>
                </div>
                
                <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} />
              </label>

              <button 
                onClick={handleUpload}
                disabled={!file}
                className={`mt-10 px-10 py-4 rounded-2xl font-black text-lg transition-all duration-300 flex items-center gap-3 mx-auto shadow-2xl 
                  ${!file ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:scale-105 hover:shadow-blue-500/25'}
                `}
              >
                <Sparkles size={20} /> Generate Quiz Now
              </button>
            </div>
          </motion.div>
        ) : (
          // --- AI SCANNING STATE ---
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative bg-slate-900 border border-blue-500/30 rounded-[2rem] p-20 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            {/* The Magic Animation */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="relative w-48 h-48 mb-10">
                {/* Rotating Rings */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-2 border-dashed border-blue-500/20 rounded-full"
                />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 border-t-2 border-cyan-400 rounded-full"
                />
                
                {/* Central Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="bg-blue-600/20 p-6 rounded-full border border-blue-500/50"
                  >
                    <BrainCircuit className="text-blue-400" size={48} />
                  </motion.div>
                </div>

                {/* Scanning Beam */}
                <motion.div 
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_15px_rgba(59,130,246,1)] z-20"
                />
              </div>

              <div className="space-y-4">
                <h3 className="text-3xl font-black text-white italic">AI IS SCANNING</h3>
                <div className="flex items-center gap-3 bg-slate-800/80 px-6 py-3 rounded-full border border-slate-700 shadow-xl">
                  <Loader2 className="animate-spin text-blue-400" size={20} />
                  <span className="text-blue-400 font-mono text-sm tracking-wider uppercase">{status}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Feature Cards Footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10">
        {[
          { title: 'Whisper v3', desc: 'Precision transcription.', icon: <Database size={20} /> },
          { title: 'Llama 3.3', desc: 'Genius MCQ logic.', icon: <Cpu size={20} /> },
          { title: 'PDF Export', icon: <CheckCircle size={20} />, desc: 'One-click download.' }
        ].map((item, i) => (
          <div key={i} className="bg-slate-800/30 border border-slate-700/50 p-6 rounded-2xl flex items-center gap-4">
            <div className="text-blue-400 bg-blue-400/10 p-3 rounded-xl">{item.icon}</div>
            <div>
              <h4 className="font-bold text-white text-sm">{item.title}</h4>
              <p className="text-xs text-slate-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}