import React from 'react';
import { Check, X, Sparkles, Zap, ShieldCheck } from 'lucide-react';

const plans = [
  {
    name: "Starter",
    price: "0",
    desc: "Perfect for students and casual learners.",
    features: [
      { text: "3 Quizzes per month", active: true },
      { text: "Up to 10 min video length", active: true },
      { text: "Basic PDF Export", active: true },
      { text: "AI Question Variety", active: false },
      { text: "Priority Support", active: false },
    ],
    buttonText: "Current Plan",
    highlight: false,
    icon: <Zap size={24} className="text-slate-400" />
  },
  {
    name: "Pro",
    price: "19",
    desc: "For creators and power users who need more.",
    features: [
      { text: "Unlimited Quizzes", active: true },
      { text: "Up to 2 hour video length", active: true },
      { text: "Premium PDF Styling", active: true },
      { text: "Multiple AI Models", active: true },
      { text: "Priority Email Support", active: true },
    ],
    buttonText: "Upgrade to Pro",
    highlight: true,
    icon: <Sparkles size={24} className="text-blue-400" />
  },
  {
    name: "Enterprise",
    price: "49",
    desc: "Custom solutions for teams and organizations.",
    features: [
      { text: "Unlimited Everything", active: true },
      { text: "Bulk Video Processing", active: true },
      { text: "Custom Branding", active: true },
      { text: "API Access", active: true },
      { text: "24/7 Dedicated Support", active: true },
    ],
    buttonText: "Contact Sales",
    highlight: false,
    icon: <ShieldCheck size={24} className="text-purple-400" />
  }
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-[#020617] pt-24 pb-20 px-6 text-white">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header Section */}
        <div className="mb-20">
          <h1 className="text-5xl md:text-6xl font-black mb-6 italic tracking-tighter leading-tight">
            Simple <span className="text-blue-500">Plans.</span> <br /> No Hidden Fees.
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto font-medium">
            Transform your learning workflow with our AI-driven assessment tools.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative flex flex-col p-8 rounded-[2.5rem] border transition-all duration-300 hover:-translate-y-2
                ${plan.highlight 
                  ? 'bg-slate-900 border-blue-500/50 shadow-2xl shadow-blue-500/10 scale-105 z-10' 
                  : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'}
              `}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-black uppercase px-4 py-1 rounded-full tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-slate-800 rounded-2xl border border-slate-700">{plan.icon}</div>
                <div className="text-right">
                  <span className="text-4xl font-black">${plan.price}</span>
                  <span className="text-slate-500 text-sm font-bold">/mo</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-2 text-left">{plan.name}</h3>
              <p className="text-slate-400 text-sm text-left mb-8 leading-relaxed font-medium">
                {plan.desc}
              </p>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-3">
                    {feature.active ? (
                      <Check size={18} className="text-blue-500 flex-shrink-0" />
                    ) : (
                      <X size={18} className="text-slate-700 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${feature.active ? 'text-slate-200' : 'text-slate-600'}`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <button 
                className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all
                  ${plan.highlight 
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30' 
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'}
                `}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto text-left">
          <h2 className="text-3xl font-black mb-12 text-center italic uppercase tracking-tighter">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 gap-4">
            {[
              { q: "Can I cancel my Pro subscription?", a: "Yes, you can cancel anytime from your settings dashboard. You'll retain access until the end of your billing cycle." },
              { q: "What video formats are supported?", a: "We support MP4, MKV, and MOV files. Direct YouTube and Vimeo links are currently in beta for Pro users." },
              { q: "Is there a limit on PDF exports?", a: "Starter users get 3 exports per month, while Pro and Enterprise users have unlimited exports." }
            ].map((faq, fIdx) => (
              <div key={fIdx} className="p-8 bg-slate-900/30 border border-slate-800/50 rounded-3xl hover:border-slate-700 transition-colors">
                <h4 className="font-bold mb-3 text-lg text-blue-400">{faq.q}</h4>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}