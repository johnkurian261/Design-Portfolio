"use client";

import React, { useState, createContext, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Zap, Flame, Eye, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChromaticContextType {
  isAuraActive: boolean;
  toggleAura: () => void;
  setAuraActive: (active: boolean) => void;
}

const ChromaticContext = createContext<ChromaticContextType>({
  isAuraActive: false,
  toggleAura: () => {},
  setAuraActive: () => {},
});

export const useChromaticAura = () => useContext(ChromaticContext);

export const ChromaticAuraProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuraActive, setAuraActive] = useState<boolean>(true); // active by default for wow effect!

  const toggleAura = () => setAuraActive((prev) => !prev);

  return (
    <ChromaticContext.Provider value={{ isAuraActive, toggleAura, setAuraActive }}>
      {children}
      {/* Global Apple Intelligence Glowing Chromatic Perimeter Border */}
      <AnimatePresence>
        {isAuraActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
          >
            {/* Multi-layered Chromatic Gradient Edge Inset */}
            <div className="absolute inset-0 p-[3px] rounded-none sm:rounded-[32px] overflow-hidden">
              {/* Animated Rotating Conic Chromatic Rainbow Aura */}
              <div className="absolute -inset-[150%] animate-spin-slow opacity-80 mix-blend-screen filter blur-[18px] sm:blur-[28px] bg-[conic-gradient(from_0deg,#ff453a,#ff9f0a,#ffd60a,#30d158,#64d2ff,#0a84ff,#bf5af2,#ff375f,#ff453a)]" />
              <div className="absolute -inset-[100%] animate-spin-reverse opacity-70 filter blur-[8px] sm:blur-[14px] bg-[conic-gradient(from_180deg,#ff375f,#bf5af2,#0a84ff,#64d2ff,#30d158,#ffd60a,#ff9f0a,#ff453a,#ff375f)]" />
              
              {/* Sharp Inner Mask that leaves only the edge border glow */}
              <div className="absolute inset-[4px] sm:inset-[8px] rounded-[24px] sm:rounded-[28px] border border-white/20 shadow-[inset_0_0_20px_rgba(255,255,255,0.15)] pointer-events-none" />
            </div>

            {/* Corner Ambient Glow Nodes */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-[#ff375f]/30 via-[#ff9f0a]/20 to-transparent rounded-full filter blur-[50px]" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#bf5af2]/30 via-[#0a84ff]/20 to-transparent rounded-full filter blur-[50px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-[#ff9f0a]/30 via-[#30d158]/20 to-transparent rounded-full filter blur-[50px]" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-[#0a84ff]/30 via-[#bf5af2]/20 to-transparent rounded-full filter blur-[50px]" />
          </motion.div>
        )}
      </AnimatePresence>
    </ChromaticContext.Provider>
  );
};

interface AppleIntelligenceButtonProps {
  className?: string;
  label?: string;
  showSubtext?: boolean;
}

export const AppleIntelligenceButton = ({
  className,
  label = "Turn On Apple Intelligence",
  showSubtext = true,
}: AppleIntelligenceButtonProps) => {
  const { isAuraActive, toggleAura } = useChromaticAura();

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      {showSubtext && (
        <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] opacity-80 text-center">
          {isAuraActive ? "✦ CHROMATIC BORDER ACTIVE" : "CLICK TO SEE THE BORDER GRADIENT"}
        </span>
      )}

      {/* Button with Chromatic Glow Frame */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={toggleAura}
        className={cn(
          "relative group px-6 py-3 rounded-full font-mono text-xs font-bold transition-all duration-300 shadow-2xl flex items-center gap-2.5 overflow-hidden cursor-pointer",
          isAuraActive
            ? "bg-black/90 text-white border border-white/40 shadow-[0_0_30px_rgba(191,90,242,0.4)]"
            : "bg-[var(--surface-container-high)] text-[var(--text-primary)] border border-[var(--border-hairline)] hover:border-white/40",
          className
        )}
      >
        {/* Animated Chromatic Border inside the button when active */}
        {isAuraActive && (
          <span className="absolute inset-0 -z-10 p-[1.5px] rounded-full overflow-hidden">
            <span className="absolute -inset-[150%] animate-spin-slow bg-[conic-gradient(from_0deg,#ff453a,#ff9f0a,#ffd60a,#30d158,#64d2ff,#0a84ff,#bf5af2,#ff375f,#ff453a)] filter blur-[2px]" />
          </span>
        )}

        {/* Shimmer light effect */}
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent ease-in-out" />

        <Sparkles
          className={cn(
            "w-4 h-4 transition-transform duration-500 group-hover:rotate-180",
            isAuraActive ? "text-[#ffd60a]" : "text-[var(--accent-red)]"
          )}
        />

        <span className="tracking-wide">
          {isAuraActive ? "Disable Apple Intelligence Aura" : label}
        </span>
      </motion.button>
    </div>
  );
};

export default AppleIntelligenceButton;
