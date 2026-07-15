"use client";
import React, { useCallback } from "react";
import { SERVICES_DATA } from "./servicesData";
import type { ServiceItem } from "./servicesData";

// ─── Grid View ────────────────────────────────────────────────────────────────

interface GridViewProps {
  isActive: boolean;
  onSelectService: (svc: ServiceItem) => void;
}

function GridView({ isActive, onSelectService }: GridViewProps) {
  const handleClick = useCallback(
    (svc: ServiceItem) => onSelectService(svc),
    [onSelectService]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, svc: ServiceItem) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelectService(svc);
      }
    },
    [onSelectService]
  );

  if (!isActive) return null;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div
        className="grid gap-5"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        }}
      >
        {SERVICES_DATA.map((svc, index) => (
          <div
            key={svc.id}
            role="button"
            aria-label={`Explore ${svc.name} service details`}
            tabIndex={0}
            onClick={() => handleClick(svc)}
            onKeyDown={(e) => handleKeyDown(e, svc)}
            className="group relative p-6 rounded-2xl
                       glass-panel border border-white/[0.06]
                       cursor-pointer select-none
                       transition-all duration-300 ease-out
                       hover:border-cyan-400/25
                       hover:shadow-[0_0_30px_rgba(6,182,212,0.08),0_20px_40px_rgba(0,0,0,0.4)]
                       focus:outline-none focus:ring-2 focus:ring-cyan-400/50
                       grid-card-enter"
            style={{
              animationDelay: `${index * 40}ms`,
              willChange: "transform, opacity",
            }}
          >
            {/* Hover glow overlay */}
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                         transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(6,182,212,0.04) 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            {/* Icon */}
            <div
              className={`w-11 h-11 rounded-xl bg-gradient-to-r ${svc.color} p-2.5 text-black
                          mb-5 flex items-center justify-center shadow-lg
                          transition-transform duration-300 group-hover:scale-110`}
            >
              {svc.icon}
            </div>

            {/* Title */}
            <h4 className="text-white font-bold text-base tracking-wide mb-2 flex items-center gap-1.5">
              {svc.name}
              <svg
                className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all duration-300
                           translate-x-0 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </h4>

            {/* Tagline */}
            <p className="text-cyan-400/60 text-[11px] font-semibold tracking-wider uppercase mb-3">
              {svc.tagline}
            </p>

            {/* Description */}
            <p className="text-white/40 text-sm font-light leading-relaxed mb-5">
              {svc.desc}
            </p>

            {/* CTA hint */}
            <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400/70 group-hover:text-cyan-300 transition-colors">
              Explore service →
            </span>

            {/* Bottom gradient line */}
            <div
              className={`absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r ${svc.color}
                          opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default React.memo(GridView);
