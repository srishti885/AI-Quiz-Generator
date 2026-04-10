import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Search, User } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const title = location.pathname.split('/')[1] || "Home";

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between">
      <h2 className="font-bold text-slate-800 capitalize text-lg tracking-tight">
        {title}
      </h2>
      
      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search quizzes..." 
            className="bg-slate-100 border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 w-64"
          />
        </div>
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition">
          <Bell size={20} />
        </button>
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md border-2 border-white cursor-pointer">
          JD
        </div>
      </div>
    </header>
  );
}