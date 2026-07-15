"use client";
import React, { useRef, useEffect, useCallback } from "react";
import { SERVICES_DATA } from "./servicesData";
import type { ServiceItem } from "./servicesData";

// ─── Spiral View ──────────────────────────────────────────────────────────────

interface SpiralViewProps {
  isActive: boolean;
  onSelectService: (svc: ServiceItem) => void;
}

function SpiralView({ isActive, onSelectService }: SpiralViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const hoveredCardRef = useRef<string | null>(null);
  const mouseOffsetRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const dimensionsRef = useRef({ width: 1000, height: 700 });
  const prefersReducedMotion = useRef(false);

  // Check reduced motion preference
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotion.current = mql.matches;
    const handler = (e: MediaQueryListEvent) => {
      prefersReducedMotion.current = e.matches;
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // Update container dimensions on mount and resize
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        dimensionsRef.current = {
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        };
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Track section scroll to influence orbit angle
  useEffect(() => {
    if (!isActive) return;
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      const start = rect.top - viewHeight;
      const end = rect.bottom;
      const progress = Math.max(0, Math.min(1, -start / (end - start)));
      scrollProgressRef.current = progress;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isActive]);

  // ─── Centralized Orbit Animation Loop ───────────────────────────────────
  useEffect(() => {
    if (!isActive) return;

    let animFrameId: number;
    let currentAngle = 0;

    const tick = () => {
      // Reduced motion: show static placement
      if (prefersReducedMotion.current) {
        const N = SERVICES_DATA.length;
        const rx = Math.max(250, Math.min(dimensionsRef.current.width * 0.28, 420));

        SERVICES_DATA.forEach((svc, index) => {
          const card = cardRefs.current[index];
          if (!card) return;

          const baseAngle = (index / N) * Math.PI * 2;
          const cx = Math.sin(baseAngle) * rx;
          const cz = Math.cos(baseAngle);
          const verticalSpread =
            ((index - (N - 1) / 2) / N) * (dimensionsRef.current.height * 0.45);
          const cy = verticalSpread;

          const depthScale = 0.55 + (cz + 1) * 0.225;
          const depthOpacity = 0.35 + (cz + 1) * 0.3;
          const depthZIndex = Math.round((cz + 1) * 100);

          card.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${depthScale})`;
          card.style.opacity = `${depthOpacity}`;
          card.style.filter = "none";
          card.style.zIndex = `${depthZIndex}`;
        });
        return; // Don't loop — static placement
      }

      // Speed: slower when hovered for readability; ~25s full rotation at normal speed
      const speed = hoveredCardRef.current ? 0.0003 : 0.001;
      currentAngle += speed;

      const N = SERVICES_DATA.length;
      // Responsive orbit radius: smaller on mobile, capped on large screens
      const rx = Math.max(250, Math.min(dimensionsRef.current.width * 0.28, 420));
      const scrollAngleFactor = scrollProgressRef.current * Math.PI * 1.8;
      const activeHoverId = hoveredCardRef.current;
      const isAnyHovered = activeHoverId !== null;

      SERVICES_DATA.forEach((svc, index) => {
        const card = cardRefs.current[index];
        if (!card) return;

        const baseAngle = (index / N) * Math.PI * 2;
        const finalAngle = currentAngle + baseAngle + scrollAngleFactor;

        const cx = Math.sin(finalAngle) * rx + mouseOffsetRef.current.x;
        const cz = Math.cos(finalAngle);
        const verticalSpread =
          ((index - (N - 1) / 2) / N) * (dimensionsRef.current.height * 0.45);
        const cy =
          verticalSpread +
          Math.sin(finalAngle * 2.2) * 30 +
          mouseOffsetRef.current.y;

        // 3D depth effect
        const depthScale = 0.55 + (cz + 1) * 0.225;
        const depthOpacity = 0.25 + (cz + 1) * 0.35;
        const depthBlur = Math.max(0, (1 - cz) * 2.5);
        const depthZIndex = Math.round((cz + 1) * 100);

        // Hover effects
        const isHovered = activeHoverId === svc.id;
        const displayScale = isHovered
          ? depthScale * 1.28
          : isAnyHovered
            ? depthScale * 0.8
            : depthScale;
        const displayOpacity = isHovered
          ? 1.0
          : isAnyHovered
            ? depthOpacity * 0.4
            : depthOpacity;
        const displayBlur = isHovered ? 0 : depthBlur;
        const displayZIndex = isHovered ? 9999 : depthZIndex;

        card.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${displayScale})`;
        card.style.opacity = `${displayOpacity}`;
        card.style.filter = `blur(${displayBlur}px)`;
        card.style.zIndex = `${displayZIndex}`;

        if (isHovered) {
          card.style.boxShadow =
            "0 0 35px rgba(6,182,212,0.18), inset 0 0 15px rgba(255,255,255,0.05)";
          card.style.borderColor = "rgba(6,182,212,0.4)";
        } else {
          card.style.boxShadow = "none";
          card.style.borderColor = "rgba(255,255,255,0.06)";
        }
      });

      animFrameId = requestAnimationFrame(tick);
    };

    animFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameId);
  }, [isActive]);

  // Mouse parallax
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const normX = x / (rect.width / 2);
    const normY = y / (rect.height / 2);

    mouseOffsetRef.current = { x: normX * 45, y: normY * 35 };

    if (arenaRef.current) {
      const tiltX = -normY * 12;
      const tiltY = normX * 12;
      arenaRef.current.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    mouseOffsetRef.current = { x: 0, y: 0 };
    hoveredCardRef.current = null;
    if (arenaRef.current) {
      arenaRef.current.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
  }, []);

  const handleCardClick = useCallback((svc: ServiceItem) => {
    onSelectService(svc);
  }, [onSelectService]);

  const handleCardKeyDown = useCallback((e: React.KeyboardEvent, svc: ServiceItem) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelectService(svc);
    }
  }, [onSelectService]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full flex items-center justify-center overflow-hidden"
      style={{ minHeight: "650px" }}
    >
      {/* Orbit Arena */}
      <div
        ref={arenaRef}
        className="relative w-full h-[650px] md:h-[750px] max-w-7xl flex items-center justify-center transition-transform duration-500 ease-out"
        style={{ transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)" }}
      >
        {/* Orbit rings (decorative) */}
        <div className="absolute w-[68%] h-[40%] rounded-full border border-white/5 pointer-events-none -z-5 skew-y-3 transform scale-110" />
        <div className="absolute w-[50%] h-[30%] rounded-full border border-white/5 pointer-events-none -z-5 -skew-y-3 transform scale-95" />

        {/* Central AI Core */}
        <div className="relative w-28 h-28 md:w-36 md:h-36 flex items-center justify-center -z-1">
          <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-2xl animate-pulse-slow" />
          <div className="absolute w-20 h-20 md:w-28 md:h-28 border border-cyan-400/30 rounded-full animate-spin [animation-duration:15s] flex items-center justify-center">
            <div className="w-14 h-14 md:w-20 md:h-20 border border-purple-500/40 rotate-45 rounded-sm flex items-center justify-center">
              <div className="w-8 h-8 md:w-12 md:h-12 border border-cyan-400/50 -rotate-45 rounded-sm" />
            </div>
          </div>
          <div className="absolute w-4 h-4 bg-white rounded-full shadow-[0_0_25px_rgba(6,182,212,1)] glow-primary" />
          <span className="absolute bottom-[-32px] text-[10px] tracking-[0.3em] font-semibold text-cyan-300 uppercase whitespace-nowrap text-glow-cyan">
            AI NUCLEUS
          </span>
        </div>

        {/* Orbiting Service Cards */}
        {SERVICES_DATA.map((svc, index) => (
          <div
            key={svc.id}
            ref={(el) => { cardRefs.current[index] = el; }}
            role="button"
            aria-label={`Explore ${svc.name} service details`}
            tabIndex={0}
            className="absolute w-64 p-5 rounded-2xl glass-panel border border-white/8 cursor-pointer select-none
                       transition-[box-shadow,border-color] duration-300 ease-out
                       focus:ring-2 focus:ring-cyan-400 focus:outline-none group"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              margin: "-150px 0 0 -128px",
              transform: "translate3d(0, 0, 0) scale(0.1)",
              opacity: 0,
              zIndex: 1,
              willChange: "transform, opacity, filter",
            }}
            onMouseEnter={() => { hoveredCardRef.current = svc.id; }}
            onMouseLeave={() => { hoveredCardRef.current = null; }}
            onClick={() => handleCardClick(svc)}
            onKeyDown={(e) => handleCardKeyDown(e, svc)}
          >
            {/* Icon */}
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${svc.color} p-2.5 text-black mb-4 flex items-center justify-center shadow-lg`}>
              {svc.icon}
            </div>

            {/* Title */}
            <h4 className="text-white font-bold text-base tracking-wide mb-2 flex items-center gap-1">
              {svc.name}
              <svg
                className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </h4>

            {/* Description */}
            <p className="text-white/40 text-xs font-light leading-relaxed mb-4">{svc.desc}</p>

            {/* CTA hint */}
            <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 group-hover:text-white transition-colors">
              View details →
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default React.memo(SpiralView);
