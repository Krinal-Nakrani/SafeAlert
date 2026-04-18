import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Shield } from 'lucide-react';

const SOSButton = ({ onTrigger }) => {
  const [isHolding, setIsHolding] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-12">
      <div className="relative">
        {/* Pulsing rings */}
        <AnimatePresence>
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute inset-0 rounded-full border-2 border-emergency opacity-20"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{
                scale: [1, 1.5, 2],
                opacity: [0.5, 0.2, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: ring * 0.6,
                ease: "easeOut",
              }}
            />
          ))}
        </AnimatePresence>

        {/* SOS Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onTrigger}
          className="relative z-10 w-48 h-48 rounded-full bg-emergency sos-glow flex flex-col items-center justify-center text-white shadow-2xl transition-all hover:bg-emergency-dark"
          aria-label="Trigger SOS Emergency"
        >
          <AlertCircle size={64} className="mb-2" />
          <span className="text-3xl font-black tracking-widest">SOS</span>
          <span className="text-xs font-medium uppercase mt-1 opacity-80">One Tap Emergency</span>
        </motion.button>
      </div>

      <div className="flex items-center space-x-2 text-slate-400 text-sm">
        <Shield size={16} className="text-safe" />
        <span>Your security is our priority</span>
      </div>
    </div>
  );
};

export default SOSButton;
