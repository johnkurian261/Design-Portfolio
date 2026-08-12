"use client";

import { motion, AnimatePresence } from "framer-motion";
import { GripHorizontal, Settings2, Moon, Sun, Sparkles, X } from "lucide-react";
import { useTheme } from "next-themes";
import React, { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type AnimationVariant =
  | "circle"
  | "rectangle"
  | "gif"
  | "polygon"
  | "circle-blur";

export type AnimationStart =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "center"
  | "top-center"
  | "bottom-center"
  | "bottom-up"
  | "top-down"
  | "left-right"
  | "right-left";

interface Animation {
  name: string;
  css: string;
}

const getPositionCoords = (position: AnimationStart) => {
  switch (position) {
    case "top-left":
      return { cx: "0", cy: "0" };
    case "top-right":
      return { cx: "40", cy: "0" };
    case "bottom-left":
      return { cx: "0", cy: "40" };
    case "bottom-right":
      return { cx: "40", cy: "40" };
    case "top-center":
      return { cx: "20", cy: "0" };
    case "bottom-center":
      return { cx: "20", cy: "40" };
    case "bottom-up":
    case "top-down":
    case "left-right":
    case "right-left":
    default:
      return { cx: "20", cy: "20" };
  }
};

const generateSVG = (variant: AnimationVariant, start: AnimationStart) => {
  if (variant === "circle-blur") {
    if (start === "center") {
      return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><filter id="blur"><feGaussianBlur stdDeviation="2"/></filter></defs><circle cx="20" cy="20" r="18" fill="white" filter="url(%23blur)"/></svg>`;
    }
    const coords = getPositionCoords(start);
    return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><filter id="blur"><feGaussianBlur stdDeviation="2"/></filter></defs><circle cx="${coords.cx}" cy="${coords.cy}" r="18" fill="white" filter="url(%23blur)"/></svg>`;
  }

  if (start === "center") return "";
  if (variant === "rectangle") return "";

  const coords = getPositionCoords(start);
  if (variant === "circle") {
    return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="${coords.cx}" cy="${coords.cy}" r="20" fill="white"/></svg>`;
  }
  return "";
};

const getTransformOrigin = (start: AnimationStart) => {
  switch (start) {
    case "top-left":
      return "top left";
    case "top-right":
      return "top right";
    case "bottom-left":
      return "bottom left";
    case "bottom-right":
      return "bottom right";
    case "top-center":
      return "top center";
    case "bottom-center":
      return "bottom center";
    default:
      return "center";
  }
};

export const createAnimation = (
  variant: AnimationVariant,
  start: AnimationStart = "center",
  blur = false,
  url?: string
): Animation => {
  const svg = generateSVG(variant, start);
  const transformOrigin = getTransformOrigin(start);

  if (variant === "rectangle") {
    const getClipPath = (direction: AnimationStart) => {
      switch (direction) {
        case "bottom-up":
          return {
            from: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
            to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          };
        case "top-down":
          return {
            from: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          };
        case "left-right":
          return {
            from: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
            to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          };
        case "right-left":
          return {
            from: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
            to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          };
        case "top-left":
          return {
            from: "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)",
            to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          };
        case "top-right":
          return {
            from: "polygon(100% 0%, 100% 0%, 100% 0%, 100% 0%)",
            to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          };
        case "bottom-left":
          return {
            from: "polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)",
            to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          };
        case "bottom-right":
          return {
            from: "polygon(100% 100%, 100% 100%, 100% 100%, 100% 100%)",
            to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          };
        default:
          return {
            from: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
            to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          };
      }
    };

    const clipPath = getClipPath(start);

    return {
      name: `${variant}-${start}${blur ? "-blur" : ""}`,
      css: `
       ::view-transition-group(root) {
        animation-duration: 0.65s;
        animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
      }
            
      ::view-transition-new(root) {
        animation-name: reveal-light-${start}${blur ? "-blur" : ""};
        ${blur ? "filter: blur(2px);" : ""}
      }

      ::view-transition-old(root),
      .dark::view-transition-old(root) {
        animation: none;
        z-index: -1;
      }
      .dark::view-transition-new(root) {
        animation-name: reveal-dark-${start}${blur ? "-blur" : ""};
        ${blur ? "filter: blur(2px);" : ""}
      }

      @keyframes reveal-dark-${start}${blur ? "-blur" : ""} {
        from {
          clip-path: ${clipPath.from};
          ${blur ? "filter: blur(8px);" : ""}
        }
        ${blur ? "50% { filter: blur(4px); }" : ""}
        to {
          clip-path: ${clipPath.to};
          ${blur ? "filter: blur(0px);" : ""}
        }
      }

      @keyframes reveal-light-${start}${blur ? "-blur" : ""} {
        from {
          clip-path: ${clipPath.from};
          ${blur ? "filter: blur(8px);" : ""}
        }
        ${blur ? "50% { filter: blur(4px); }" : ""}
        to {
          clip-path: ${clipPath.to};
          ${blur ? "filter: blur(0px);" : ""}
        }
      }
      `,
    };
  }

  // Polygon variant
  if (variant === "polygon") {
    const coords = getPositionCoords(start);
    return {
      name: `${variant}-${start}${blur ? "-blur" : ""}`,
      css: `
      ::view-transition-group(root) {
        animation-duration: 0.7s;
        animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
      }
      ::view-transition-new(root) {
        animation-name: polygon-reveal-${start};
      }
      ::view-transition-old(root) {
        animation: none;
        z-index: -1;
      }
      @keyframes polygon-reveal-${start} {
        0% {
          clip-path: circle(0% at ${coords.cx === "0" ? "0%" : coords.cx === "40" ? "100%" : "50%"} ${coords.cy === "0" ? "0%" : coords.cy === "40" ? "100%" : "50%"});
        }
        100% {
          clip-path: circle(150% at 50% 50%);
        }
      }
      `,
    };
  }

  // Circle or Circle-Blur variant
  const coords = getPositionCoords(start);
  return {
    name: `${variant}-${start}${blur ? "-blur" : ""}`,
    css: `
    ::view-transition-group(root) {
      animation-duration: 0.65s;
      animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
    }
    ::view-transition-new(root) {
      animation-name: circle-reveal-${start};
      ${blur ? "filter: blur(2px);" : ""}
    }
    ::view-transition-old(root) {
      animation: none;
      z-index: -1;
    }
    @keyframes circle-reveal-${start} {
      0% {
        clip-path: circle(0% at ${coords.cx === "0" ? "0%" : coords.cx === "40" ? "100%" : "50%"} ${coords.cy === "0" ? "0%" : coords.cy === "40" ? "100%" : "50%"});
        ${blur ? "filter: blur(10px);" : ""}
      }
      100% {
        clip-path: circle(150% at 50% 50%);
        ${blur ? "filter: blur(0px);" : ""}
      }
    }
    `,
  };
};

export const useThemeToggle = ({
  variant = "rectangle",
  start = "bottom-up",
  blur = false,
  gifUrl = "",
}: {
  variant?: AnimationVariant;
  start?: AnimationStart;
  blur?: boolean;
  gifUrl?: string;
} = {}) => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(resolvedTheme === "dark");
  }, [resolvedTheme]);

  const styleId = "theme-transition-styles";

  const updateStyles = useCallback((css: string, name: string) => {
    if (typeof window === "undefined") return;
    let styleElement = document.getElementById(styleId) as HTMLStyleElement;
    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.id = styleId;
      document.head.appendChild(styleElement);
    }
    styleElement.textContent = css;
  }, []);

  const toggleTheme = useCallback(() => {
    const nextMode = (theme === "dark" || resolvedTheme === "dark") ? "light" : "dark";
    setIsDark(nextMode === "dark");

    const animation = createAnimation(variant, start, blur, gifUrl);
    updateStyles(animation.css, animation.name);

    if (typeof window === "undefined") return;

    const switchTheme = () => {
      setTheme(nextMode);
    };

    if (!(document as any).startViewTransition) {
      switchTheme();
      return;
    }

    (document as any).startViewTransition(switchTheme);
  }, [theme, resolvedTheme, setTheme, variant, start, blur, gifUrl, updateStyles]);

  return {
    isDark,
    setIsDark,
    toggleTheme,
  };
};

export const ThemeToggleButton = ({
  className = "",
  variant = "rectangle",
  start = "bottom-up",
  blur = false,
  gifUrl = "",
}: {
  className?: string;
  variant?: AnimationVariant;
  start?: AnimationStart;
  blur?: boolean;
  gifUrl?: string;
}) => {
  const { isDark, toggleTheme } = useThemeToggle({
    variant,
    start,
    blur,
    gifUrl,
  });

  return (
    <button
      type="button"
      className={cn(
        "relative h-8 px-3 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-container)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--surface)] transition-all flex items-center gap-1.5 font-mono text-xs cursor-pointer select-none shadow-sm",
        className
      )}
      onClick={toggleTheme}
      aria-label="Toggle theme mode"
    >
      <motion.div
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="flex items-center justify-center"
      >
        {isDark ? (
          <Moon className="w-3 h-3 text-white" />
        ) : (
          <Sun className="w-3 h-3 text-amber-500" />
        )}
      </motion.div>
      <span className="uppercase font-bold tracking-wider text-[10px]">
        {isDark ? "DARK" : "LIGHT"}
      </span>
    </button>
  );
};

export const Skiper26Options = ({
  variant,
  start,
  blur,
  setVariant,
  setStart,
  setBlur,
}: {
  variant: AnimationVariant;
  start: AnimationStart;
  blur: boolean;
  setVariant: (v: AnimationVariant) => void;
  setStart: (s: AnimationStart) => void;
  setBlur: (b: boolean) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 font-mono text-xs">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-3 py-2 bg-[var(--surface-container-high)] border border-[var(--border-hairline)] shadow-xl hover:border-[var(--accent-red)] transition-all cursor-pointer"
          style={{ borderRadius: 0 }}
        >
          <Settings2 className="w-4 h-4 text-[var(--accent-red)]" />
          <span className="font-bold text-[var(--text-primary)] uppercase tracking-wider">
            Skiper26 Dock
          </span>
        </button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-72 bg-[var(--surface)] border border-[var(--border-hairline)] shadow-2xl p-4 space-y-3"
          style={{ borderRadius: 0 }}
        >
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[var(--accent-red)]" />
              <span className="font-bold text-[var(--text-primary)] uppercase">
                Skiper26 Transitions
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-[var(--accent-red)] hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Variant Selector */}
          <div className="space-y-1">
            <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
              Transition Variant:
            </span>
            <div className="grid grid-cols-3 gap-1">
              {(["rectangle", "circle", "polygon", "circle-blur"] as AnimationVariant[]).map((v) => (
                <button
                  key={v}
                  onClick={() => setVariant(v)}
                  className={cn(
                    "px-2 py-1 text-[10px] uppercase border transition-all text-center",
                    variant === v
                      ? "bg-[var(--accent-red)] text-white border-[var(--accent-red)] font-bold"
                      : "border-[var(--border-hairline)] bg-[var(--surface-container)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  )}
                  style={{ borderRadius: 0 }}
                >
                  {v.replace("-", " ")}
                </button>
              ))}
            </div>
          </div>

          {/* Direction Selector */}
          <div className="space-y-1">
            <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
              Origin Direction:
            </span>
            <div className="grid grid-cols-2 gap-1">
              {(
                variant === "rectangle"
                  ? ["bottom-up", "top-down", "left-right", "right-left"]
                  : ["center", "top-left", "top-right", "bottom-left"]
              ).map((dir) => (
                <button
                  key={dir}
                  onClick={() => setStart(dir as AnimationStart)}
                  className={cn(
                    "px-2 py-1 text-[10px] uppercase border transition-all text-center truncate",
                    start === dir
                      ? "bg-[var(--text-primary)] text-[var(--surface)] border-[var(--text-primary)] font-bold"
                      : "border-[var(--border-hairline)] bg-[var(--surface-container)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  )}
                  style={{ borderRadius: 0 }}
                >
                  {dir}
                </button>
              ))}
            </div>
          </div>

          {/* Blur Toggle */}
          <div className="flex items-center justify-between pt-1 border-t border-[var(--border-hairline)]">
            <span className="text-[10px] text-[var(--text-muted)] uppercase">Motion Blur:</span>
            <button
              onClick={() => setBlur(!blur)}
              className={cn(
                "px-3 py-0.5 text-[10px] font-bold border",
                blur
                  ? "bg-[var(--accent-red)] text-white border-[var(--accent-red)]"
                  : "border-[var(--border-hairline)] bg-[var(--surface-container)] text-[var(--text-muted)]"
              )}
              style={{ borderRadius: 0 }}
            >
              {blur ? "ON" : "OFF"}
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export const Skiper26 = ThemeToggleButton;
export default Skiper26;
