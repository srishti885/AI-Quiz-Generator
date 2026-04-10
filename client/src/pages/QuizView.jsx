import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Download, CheckCircle2, XCircle, Trophy, Loader2, Sparkles, BrainCircuit, Timer as TimerIcon, Activity, Zap, Target } from 'lucide-react';
import { useAuth } from '@clerk/clerk-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import confetti from 'canvas-confetti';
import { analyzePerformance, getAIFeedback } from '../utils/aiLogic'; // NEW AI IMPORT

export default function QuizView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const quizRef = useRef();
  const { getToken, isLoaded, isSignedIn } = useAuth();
  
  const [quiz, setQuiz] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [aiReport, setAiReport] = useState(null); // NEW STATE FOR AI

  // --- TIMER FEATURE (BINA PURANI LOGIC LINE CHEDE) ---
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  useEffect(() => {
    if (timeLeft <= 0 || submitted || !quiz) {
      if (timeLeft === 0 && !submitted) calculateScore();
      return;
    }
    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timerInterval);
  }, [timeLeft, submitted, quiz]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };
  // ---------------------------------------------------

  useEffect(() => {
    const fetchQuiz = async () => {
      if (!isLoaded || !isSignedIn) return;
      try {
        const token = await getToken();
        const res = await axios.get(`http://localhost:5000/history`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const found = res.data.find(q => q._id === id);
        setQuiz(found);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id, isLoaded, isSignedIn, getToken]);

  const handleOptionSelect = (qIdx, selected) => {
    if (submitted) return;
    setUserAnswers({ ...userAnswers, [qIdx]: selected });
  };

  const calculateScore = () => {
    console.log("Submit Clicked - Processing Score..."); // Debug line
    let s = 0;
    quiz.questions.forEach((q, idx) => {
      if (userAnswers[idx] === q.answer) s++;
    });
    setScore(s);
    setSubmitted(true);

    // AI ANALYSIS TRIGGER (NEW LOGIC ADDED WITHOUT TOUCHING OLD)
    const report = analyzePerformance({
      correctAnswers: s,
      totalQuestions: quiz.questions.length,
      timeTaken: 600 - timeLeft
    });
    setAiReport(report);
    
    if (s >= quiz.questions.length / 2) {
      confetti({ 
        particleCount: 150, 
        spread: 70, 
        origin: { y: 0.6 }, 
        colors: ['#3b82f6', '#22d3ee', '#ffffff'],
        ticks: 200
      });
    }
  };

  const exportPDF = async () => {
    const element = quizRef.current;
    const canvas = await html2canvas(element, { 
      scale: 2,
      useCORS: true,
      backgroundColor: "#020617" 
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Quiz-${quiz.filename}.pdf`);
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-[80vh] space-y-6">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
        <BrainCircuit className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-400" size={30} />
      </div>
      <p className="text-slate-400 font-black tracking-[0.3em] uppercase text-[10px] animate-pulse">Initializing Neural Quiz Engine...</p>
    </div>
  );

  if (!quiz) return <div className="p-10 text-center text-white font-black uppercase italic tracking-widest">404 // Quiz Not Found</div>;

  return (
    <div className="max-w-5xl mx-auto pb-24 px-6 relative">
      
      {/* Floating Timer UI */}
      {!submitted && (
        <div className="sticky top-6 z-[100] flex justify-center pointer-events-none">
          <motion.div 
            initial={{ y: -100 }} animate={{ y: 0 }}
            className={`pointer-events-auto flex items-center gap-4 px-8 py-3 rounded-full border backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-500 ${timeLeft < 60 ? 'border-red-500/50 bg-red-500/10 text-red-400' : 'border-blue-500/30 bg-slate-900/80 text-blue-400'}`}
          >
            <TimerIcon size={18} className={timeLeft < 60 ? 'animate-pulse' : ''} />
            <span className="font-black tracking-[0.3em] text-sm tabular-nums">
              {formatTime(timeLeft)}
            </span>
          </motion.div>
        </div>
      )}

      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-blue-600/5 blur-[120px] -z-10" />

      {/* Navigation & Actions */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 pt-6 gap-6">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-3 text-slate-500 hover:text-white transition-all group px-4 py-2 rounded-full hover:bg-white/5"
        >
          <ChevronLeft className="group-hover:-translate-x-1 transition-transform" size={20} /> 
          <span className="font-black text-xs uppercase tracking-widest italic">Back to Vault</span>
        </button>
        
        <button 
          onClick={exportPDF}
          className="flex items-center gap-3 bg-white text-black px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-50 transition-all shadow-2xl active:scale-95"
        >
          <Download size={16} /> Export Intelligence
        </button>
      </div>

      {/* Main Quiz Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        ref={quizRef} 
        className="bg-slate-900/40 border border-slate-800/60 rounded-[3rem] overflow-hidden backdrop-blur-xl shadow-2xl mb-12"
      >
        <div className="p-10 md:p-14 border-b border-slate-800/60 relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-none italic uppercase tracking-tighter">
              {quiz.filename}
            </h1>
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-2 text-blue-400 text-[10px] font-black tracking-[0.2em] uppercase bg-blue-500/5 px-4 py-2 rounded-full border border-blue-500/20">
                <Sparkles size={12} fill="currentColor" /> Llama 3.3 Optimized
              </span>
              {submitted && (
                <span className="text-[10px] font-black text-white bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 rounded-full shadow-lg shadow-blue-600/20 uppercase tracking-widest">
                  Efficiency: {Math.round((score/quiz.questions.length)*100)}%
                </span>
              )}
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px] -z-10 rounded-full translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="p-8 md:p-14 space-y-16">
          {quiz.questions.map((q, idx) => (
            <div key={idx} className="relative group">
              <div className="flex gap-6 mb-8">
                <div className="flex-shrink-0 w-12 h-12 rounded-[1.2rem] bg-slate-900 border border-slate-800 flex items-center justify-center text-xs font-black text-blue-500 shadow-inner group-hover:border-blue-500/50 transition-colors">
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-100 leading-tight tracking-tight pt-2">{q.question}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-0 md:pl-16">
                {q.options.map((opt, i) => {
                  const isCorrect = opt === q.answer;
                  const isSelected = userAnswers[idx] === opt;
                  
                  let cardStyle = "bg-slate-900/40 border-slate-800/60 text-slate-500 hover:border-slate-600";
                  if (isSelected && !submitted) cardStyle = "bg-blue-600/10 border-blue-500 text-blue-400 ring-1 ring-blue-500/20";
                  if (submitted && isCorrect) cardStyle = "bg-green-500/10 border-green-500/40 text-green-400 font-bold ring-1 ring-green-500/20 shadow-[0_0_20px_rgba(34,197,94,0.1)]";
                  if (submitted && isSelected && !isCorrect) cardStyle = "bg-red-500/10 border-red-500/40 text-red-400";

                  return (
                    <button 
                      key={i} 
                      onClick={() => handleOptionSelect(idx, opt)}
                      disabled={submitted}
                      className={`p-5 rounded-2xl border text-left transition-all duration-500 flex items-center justify-between group/opt ${cardStyle}
                        ${!submitted && 'hover:translate-x-1 active:scale-95'}
                      `}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-2 h-2 rounded-full transition-all duration-500 ${isSelected ? 'bg-blue-500 scale-125 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-slate-700'}`} />
                        <span className="text-sm font-bold tracking-tight">{opt}</span>
                      </div>
                      {submitted && isCorrect && <CheckCircle2 size={18} className="text-green-500 shrink-0" />}
                      {submitted && isSelected && !isCorrect && <XCircle size={18} className="text-red-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
      
      {/* Action Section */}
      <div className="flex flex-col items-center mt-12 min-h-[120px] gap-8">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.button 
              key="submit-btn"
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={calculateScore} 
              disabled={Object.keys(userAnswers).length < quiz.questions.length}
              className={`px-12 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] transition-all shadow-2xl relative z-10 italic
                ${Object.keys(userAnswers).length < quiz.questions.length 
                  ? 'bg-slate-900 text-slate-600 cursor-not-allowed border border-slate-800' 
                  : 'bg-blue-600 text-white hover:bg-blue-500 hover:shadow-blue-500/40 hover:-translate-y-1 active:scale-95'}
              `}
            >
              {Object.keys(userAnswers).length < quiz.questions.length 
                ? `Syncing Data... (${Object.keys(userAnswers).length}/${quiz.questions.length})` 
                : "Finalize Transmission"}
            </motion.button>
          ) : (
            <motion.div 
              key="result-card"
              initial={{ y: 20, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }}
              className="w-full space-y-8"
            >
              {/* --- AI NEURAL INSIGHTS CARD (NEW SECTION) --- */}
              {aiReport && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 bg-slate-900/60 border border-blue-500/20 p-8 rounded-[2.5rem] backdrop-blur-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                      <BrainCircuit size={120} />
                    </div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-400">
                        <Activity size={24} />
                      </div>
                      <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-xs">Neural Evaluation Verdict</h4>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Based on Accuracy & Velocity</p>
                      </div>
                    </div>
                    <h3 className="text-4xl font-black italic tracking-tighter text-white mb-4 uppercase">
                       {aiReport.label} <span className="text-blue-500">[{aiReport.tier}]</span>
                    </h3>
                    <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xl">
                      "AI Analysis: {aiReport.recommendation} {getAIFeedback(aiReport.neuralIndex)}"
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-600 to-indigo-900 p-8 rounded-[2.5rem] shadow-2xl flex flex-col justify-center items-center text-center">
                    <Zap className="text-white mb-4 animate-pulse" size={32} fill="white" />
                    <span className="text-blue-200 text-[10px] font-black uppercase tracking-widest mb-1">Neural Index</span>
                    <span className="text-6xl font-black text-white italic tracking-tighter">{aiReport.neuralIndex}</span>
                    <span className="text-blue-200 text-[10px] font-black uppercase tracking-widest mt-2">Next: {aiReport.nextDifficulty} LVL</span>
                  </div>
                </div>
              )}

              {/* Original Result Card */}
              <div className="bg-gradient-to-b from-slate-900 to-black border border-blue-500/20 p-12 rounded-[3rem] text-center shadow-3xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />
                <Trophy className="mx-auto text-blue-500 mb-6 drop-shadow-[0_0_15px_rgba(59,130,246,0.4)]" size={64} />
                <h2 className="text-5xl font-black text-white mb-3 italic tracking-tighter uppercase">Evaluation Complete</h2>
                <p className="text-slate-500 mb-10 font-bold uppercase tracking-widest text-xs">
                  Score Matrix: <span className="text-white text-2xl ml-2">{score}/{quiz.questions.length}</span>
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <button 
                    onClick={() => window.location.reload()} 
                    className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-slate-800 hover:border-slate-600 transition-all active:scale-95"
                  >
                    Retry Sequence
                  </button>
                  <button 
                    onClick={() => navigate('/dashboard')} 
                    className="bg-white text-black px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-50 transition-all shadow-xl active:scale-95"
                  >
                    Initialize New Session
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-center text-slate-800 text-[8px] font-black uppercase tracking-[0.5em] mt-20">
        AI Evaluation System — Neural Link Verified v1.0.4
      </p>
    </div>
  );
}