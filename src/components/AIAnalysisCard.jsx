import React from 'react';
import { motion } from 'framer-motion';
import { Bot, ShieldCheck, MessageSquare, ArrowRight } from 'lucide-react';

const AIAnalysisCard = ({ analysis, loading }) => {
  if (loading) {
    return (
      <div className="glass-morphism p-8 rounded-[2rem] border border-blue-500/30 animate-pulse">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-slate-800 rounded-2xl" />
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-slate-800 rounded w-1/2" />
            <div className="h-3 bg-slate-800 rounded w-1/3" />
          </div>
        </div>
        <div className="space-y-3">
          <div className="h-20 bg-slate-800 rounded-2xl" />
          <div className="h-20 bg-slate-800 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="glass-morphism p-8 rounded-[2rem] border border-slate-800 flex flex-col items-center justify-center text-center space-y-4 opacity-60">
        <div className="w-16 h-16 bg-slate-800/50 rounded-3xl flex items-center justify-center text-slate-500">
          <Bot size={32} />
        </div>
        <div>
          <h4 className="font-bold text-slate-300">Ready for Analysis</h4>
          <p className="text-xs text-slate-500 max-w-[200px] mt-1">AI will analyze context when SOS is triggered.</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-morphism p-8 rounded-[2rem] border border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.15)]"
    >
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400">
            <Bot size={28} />
          </div>
          <div>
            <h4 className="font-bold text-blue-400">Groq AI Analysis</h4>
            <p className="text-xs text-slate-400">Threat Level: <span className="text-red-400 uppercase font-bold">{analysis.threat}</span></p>
          </div>
        </div>
        <div className="px-3 py-1 bg-green-500/10 text-green-400 text-[10px] font-black uppercase tracking-tighter rounded-full border border-green-500/20">
          Live
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-slate-400 text-sm font-medium">
            <ShieldCheck size={16} />
            <span>Recommended Action</span>
          </div>
          <p className="bg-white/5 p-4 rounded-2xl text-sm leading-relaxed text-slate-200 border border-white/5">
            {analysis.action}
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-slate-400 text-sm font-medium">
            <MessageSquare size={16} />
            <span>Suggested Message</span>
          </div>
          <div className="relative">
            <p className="bg-white/5 p-4 pr-12 rounded-2xl text-sm italic text-slate-300 border border-white/5">
              "{analysis.message}"
            </p>
            <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-xl transition-colors">
              <ArrowRight size={18} className="text-blue-400" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-8">
        <button className="py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-900/20">
          Accept & Send
        </button>
        <button className="py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-bold transition-all">
          Dismiss
        </button>
      </div>
    </motion.div>
  );
};

export default AIAnalysisCard;
