import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Mail, 
  LifeBuoy, 
  FileText, 
  ArrowRight, 
  Twitter, 
  Clock,
  Send
} from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

const contactMethods = [
  {
    icon: <MessageCircle size={24} className="text-blue-400" />,
    title: "Live Chat",
    status: "Online",
    desc: "Average response time: 5 minutes.",
    action: "Start Chat"
  },
  {
    icon: <Mail size={24} className="text-purple-400" />,
    title: "Email Support",
    status: "24/7",
    desc: "For complex technical issues.",
    action: "Send Email"
  },
  {
    icon: <Twitter size={24} className="text-cyan-400" />,
    title: "Twitter DM",
    status: "Active",
    desc: "Quick updates and community help.",
    action: "Message Us"
  }
];

export default function Support() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulating API call
    setTimeout(() => {
      setLoading(false);
      toast.success("Support ticket created successfully!", {
        style: {
          borderRadius: '15px',
          background: '#1e293b',
          color: '#fff',
          border: '1px solid #334155'
        },
      });
      e.target.reset();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white pt-10 pb-20 px-6 relative overflow-hidden">
      <Toaster position="top-right" />
      
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/5 blur-[120px] -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-6"
          >
            <LifeBuoy size={14} /> Customer Success
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black italic tracking-tighter uppercase mb-6"
          >
            How can we <span className="text-blue-500 font-black">help?</span>
          </motion.h1>
          <p className="text-slate-500 font-medium max-w-xl mx-auto text-sm md:text-base">
            Our technical team is on standby to help you optimize your AI-driven learning workflow.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {contactMethods.map((method, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -8, borderColor: 'rgba(59, 130, 246, 0.5)' }}
              className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-8 group transition-all"
            >
              <div className="flex justify-between items-start mb-10">
                <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700 group-hover:bg-slate-700 transition-colors">
                  {method.icon}
                </div>
                <div className="flex items-center gap-1.5 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">{method.status}</span>
                </div>
              </div>
              <h3 className="text-xl font-black mb-2 italic uppercase tracking-tight">{method.title}</h3>
              <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed">{method.desc}</p>
              <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-400 hover:text-blue-300 transition-colors">
                {method.action} <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Ticket Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-3xl font-black italic tracking-tight uppercase">Open a Ticket</h2>
            <p className="text-slate-500 font-medium leading-relaxed text-sm">
              Facing a glitch? Our engineers usually respond within 2 hours for high-priority tickets.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3 text-slate-400 text-xs font-black uppercase tracking-widest cursor-pointer hover:text-blue-400 transition-colors">
                <FileText size={18} className="text-blue-500" /> Documentation Portal
              </div>
              <div className="flex items-center gap-3 text-slate-400 text-xs font-black uppercase tracking-widest">
                <Clock size={18} className="text-blue-500" /> System Status: <span className="text-green-500">Online</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 bg-slate-900/40 border border-slate-800 rounded-[3rem] p-8 md:p-12 backdrop-blur-sm">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Topic</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer">
                    <option>Billing Issue</option>
                    <option>Technical Bug</option>
                    <option>Feature Request</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Priority</label>
                  {/* Fixed: Removed </motion.select> which caused the error */}
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer">
                    <option>Normal</option>
                    <option>Urgent</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Description</label>
                <textarea 
                  rows="4" 
                  required
                  placeholder="Tell us what's happening..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-blue-500 transition-all resize-none placeholder:text-slate-700"
                ></textarea>
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-600/10"
              >
                {loading ? "Transmitting..." : "Submit Ticket"} <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}