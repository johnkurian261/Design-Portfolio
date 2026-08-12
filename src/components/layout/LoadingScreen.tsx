'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen() {
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsLoading(false), 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 60);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A0A0C] p-8 sm:p-12 text-white overflow-hidden pointer-events-none"
        >
          {/* Top Info */}
          <div className="flex items-center justify-between text-xs tracking-widest uppercase text-gray-500 font-mono">
            <span>Alex Vance Portfolio</span>
            <span>Design • AI • Dev</span>
          </div>

          {/* Center Brand typography */}
          <div className="my-auto space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-6xl md:text-8xl font-black font-display tracking-tight"
            >
              CRAFTING <span className="text-[#4F8CFF]">AESTHETICS.</span>
            </motion.h1>
            <p className="text-sm sm:text-base text-gray-400 font-mono">
              Loading interactive visual assets...
            </p>
          </div>

          {/* Bottom Counter & Progress Bar */}
          <div className="space-y-4">
            <div className="flex items-end justify-between font-mono">
              <span className="text-sm text-gray-500">System Ready</span>
              <span className="text-5xl sm:text-7xl font-bold font-display text-[#4F8CFF]">
                {Math.min(count, 100)}%
              </span>
            </div>

            {/* Progress line */}
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#4F8CFF] to-blue-300"
                style={{ width: `${Math.min(count, 100)}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
