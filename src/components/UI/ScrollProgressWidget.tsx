'use client';

import { useState, useEffect } from 'react';

export function ScrollProgressWidget() {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (height > 0) {
        const scrolled = (winScroll / height) * 100;
        setScrollPercentage(Math.round(scrolled));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden md:block mix-blend-difference text-white select-none pointer-events-none">
      <div className="font-mono-swiss text-[10px] flex items-center gap-3 writing-mode-vertical rotate-180 tracking-widest uppercase">
        <span>DATA_STREAM</span>
        <span className="w-12 h-[1px] bg-white"></span>
        <span className="font-bold text-[#b62226]">{scrollPercentage}%</span>
      </div>
    </div>
  );
}
