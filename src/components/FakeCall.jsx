import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, PhoneOff, User } from 'lucide-react';

const FakeCall = ({ isOpen, onClose, callerName = "Home", delay = 0 }) => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setActive(true), delay * 60000);
      return () => clearTimeout(timer);
    } else {
      setActive(false);
    }
  }, [isOpen, delay]);

  if (!active) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        className="fixed inset-0 z-[100] bg-slate-900 flex flex-col items-center justify-between py-24 px-10"
      >
        <div className="flex flex-col items-center space-y-6">
          <div className="w-32 h-32 bg-slate-800 rounded-full flex items-center justify-center border-4 border-slate-700">
            <User size={64} className="text-slate-500" />
          </div>
          <div className="text-center">
            <h2 className="text-3xl font-bold">{callerName}</h2>
            <p className="text-slate-400 mt-2 text-lg">Incoming Call...</p>
          </div>
        </div>

        <div className="w-full flex justify-around items-center max-w-md">
          <div className="flex flex-col items-center space-y-3">
            <button 
              onClick={onClose}
              className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center shadow-2xl shadow-red-900/50"
            >
              <PhoneOff size={32} />
            </button>
            <span className="text-sm font-medium">Decline</span>
          </div>

          <div className="flex flex-col items-center space-y-3">
            <button 
              className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-900/50 animate-bounce"
            >
              <Phone size={32} />
            </button>
            <span className="text-sm font-medium">Accept</span>
          </div>
        </div>

        {/* Fake interface icons */}
        <div className="grid grid-cols-3 gap-12 opacity-50">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-12 h-12 bg-white/10 rounded-full" />
            <span className="text-[10px]">Message</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="w-12 h-12 bg-white/10 rounded-full" />
            <span className="text-[10px]">Remind Me</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="w-12 h-12 bg-white/10 rounded-full" />
            <span className="text-[10px]">Speaker</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FakeCall;
