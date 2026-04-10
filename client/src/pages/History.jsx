import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';
import { FileText, Calendar, ChevronRight, Loader2, Database } from 'lucide-react';
import { motion } from 'framer-motion';

export default function History() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { getToken, isLoaded, isSignedIn } = useAuth();

  // UseCallback taaki unnecessary re-renders na hon
  const fetchHistory = useCallback(async () => {
    if (!isLoaded || !isSignedIn) return;

    try {
      setLoading(true);
      const token = await getToken();
      
      // Token check for debugging (Optional)
      if (!token) {
        console.error("No token found!");
        return;
      }

      const res = await axios.get('http://localhost:5000/history', {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setItems(res.data);
    } catch (err) {
      console.error("History loading failed:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  }, [getToken, isLoaded, isSignedIn]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-slate-500">
        <Loader2 className="animate-spin mb-4 text-blue-500" size={40} />
        <p className="font-medium animate-pulse">Accessing your quiz vault...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="text-center py-20 bg-slate-900/50 rounded-[2.5rem] border border-dashed border-slate-700/50 backdrop-blur-xl"
      >
        <div className="bg-blue-500/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-blue-400 border border-blue-500/20">
          <Database size={32} />
        </div>
        <h3 className="text-2xl font-black text-white mb-2">Library is Empty</h3>
        <p className="text-slate-400 mb-8 max-w-xs mx-auto">Your AI-generated quizzes will appear here once you upload a lecture.</p>
        <Link to="/dashboard" className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-500 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/20">
          Create Your First Quiz
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-white tracking-tight">Recent Quizzes</h2>
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700/50">
          {items.length} Total Saved
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <motion.div 
            key={item._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Link 
              to={`/quiz/${item._id}`} 
              className="group block bg-slate-900/40 p-6 rounded-[2rem] border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/60 transition-all duration-500 relative overflow-hidden backdrop-blur-sm"
            >
              {/* Subtle Gradient Glow on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                <div className="bg-slate-800 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border border-slate-700 group-hover:scale-110 group-hover:border-blue-500/30 transition-all duration-500">
                  <FileText className="text-blue-400" size={24} />
                </div>

                <h3 className="font-bold text-white text-lg mb-2 truncate group-hover:text-blue-400 transition-colors">
                  {item.filename}
                </h3>
                
                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <Calendar size={14} />
                    {new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </div>
                  <div className="text-[10px] bg-blue-500/10 text-blue-400 px-3 py-1 rounded-lg font-black uppercase tracking-tighter border border-blue-500/20">
                    {item.questions?.length || 0} Questions
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-800 flex items-center justify-between text-sm font-bold text-blue-500 group-hover:gap-2 transition-all">
                  <span>Take Quiz</span>
                  <ChevronRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}