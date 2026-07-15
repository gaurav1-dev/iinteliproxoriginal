"use client";
import React, { useRef, useEffect, useState, useMemo } from "react";
import type { ViewMode } from "./servicesData";

// ─── View Mode Switcher ───────────────────────────────────────────────────────

interface ViewModeSwitcherProps {
  currentMode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

const MODE_CONFIG: { mode: ViewMode; label: string; icon: string; description: string }[] = [
  { mode: "spiral", label: "Spiral", icon: "✦", description: "Immersive 3D orbital animation" },
  { mode: "grid", label: "Grid", icon: "▦", description: "Clean responsive card layout" },
  { mode: "performance", label: "Performance", icon: "⚡", description: "Lightweight, maximum speed" },
];

function ViewModeSwitcher({ currentMode, onModeChange }: ViewModeSwitcherProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  // Calculate sliding indicator position
  const activeIndex = useMemo(
    () => MODE_CONFIG.findIndex((m) => m.mode === currentMode),
    [currentMode]
  );

  useEffect(() => {
    const activeButton = buttonRefs.current[activeIndex];
    const container = containerRef.current;
    if (!activeButton || !container) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();

    setIndicatorStyle({
      left: buttonRect.left - containerRect.left,
      width: buttonRect.width,
    });
  }, [activeIndex]);

  // Recalculate on resize
  useEffect(() => {
    const handleResize = () => {
      const activeButton = buttonRefs.current[activeIndex];
      const container = containerRef.current;
      if (!activeButton || !container) return;

      const containerRect = container.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();

      setIndicatorStyle({
        left: buttonRect.left - containerRect.left,
        width: buttonRect.width,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeIndex]);

  // Keyboard navigation within the group
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let newIndex = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      newIndex = (index + 1) % MODE_CONFIG.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      newIndex = (index - 1 + MODE_CONFIG.length) % MODE_CONFIG.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      newIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      newIndex = MODE_CONFIG.length - 1;
    } else {
      return;
    }

    buttonRefs.current[newIndex]?.focus();
    onModeChange(MODE_CONFIG[newIndex].mode);
  };

  return (
    <div
      ref={containerRef}
      role="radiogroup"
      aria-label="Service section view mode"
      className="relative inline-flex items-center gap-0.5 p-1 rounded-2xl
                 bg-white/[0.04] border border-white/[0.08]
                 shadow-[0_0_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.04)]"
    >
      {/* Sliding indicator */}
      <div
        className="absolute top-1 h-[calc(100%-8px)] rounded-xl
                   bg-gradient-to-r from-cyan-500/20 to-purple-500/20
                   border border-cyan-400/20
                   shadow-[0_0_20px_rgba(6,182,212,0.1)]
                   transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                   pointer-events-none"
        style={{
          left: `${indicatorStyle.left}px`,
          width: `${indicatorStyle.width}px`,
        }}
        aria-hidden="true"
      />

      {MODE_CONFIG.map((config, index) => {
        const isActive = currentMode === config.mode;
        return (
          <button
            key={config.mode}
            ref={(el) => { buttonRefs.current[index] = el; }}
            role="radio"
            aria-checked={isActive}
            aria-label={`${config.label} view: ${config.description}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onModeChange(config.mode)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`relative z-10 flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-2.5 rounded-xl
                        text-xs sm:text-sm font-semibold tracking-wide
                        transition-all duration-300 ease-out
                        focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:ring-offset-1 focus:ring-offset-black
                        ${isActive
                ? "text-white"
                : "text-white/40 hover:text-white/70"
              }`}
          >
            <span
              className={`text-sm sm:text-base transition-all duration-300
                          ${isActive ? "scale-110 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]" : "scale-100"}`}
              aria-hidden="true"
            >
              {config.icon}
            </span>
            <span className="hidden sm:inline">{config.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default React.memo(ViewModeSwitcher);
