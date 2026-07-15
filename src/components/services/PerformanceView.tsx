"use client";
import React, { useCallback } from "react";
import { SERVICES_DATA } from "./servicesData";
import type { ServiceItem } from "./servicesData";

// ─── Performance View ─────────────────────────────────────────────────────────

interface PerformanceViewProps {
  isActive: boolean;
  onSelectService: (svc: ServiceItem) => void;
}

function PerformanceView({ isActive, onSelectService }: PerformanceViewProps) {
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
        className="grid gap-4"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        }}
      >
        {SERVICES_DATA.map((svc) => (
          <div
            key={svc.id}
            role="button"
            aria-label={`Explore ${svc.name} service details`}
            tabIndex={0}
            onClick={() => handleClick(svc)}
            onKeyDown={(e) => handleKeyDown(e, svc)}
            className="perf-card group relative p-5 rounded-xl cursor-pointer select-none
                       transition-colors duration-150
                       hover:bg-white/[0.06]
                       focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
          >
            <div className="flex items-start gap-4">
              {/* Icon — simplified, no shadow */}
              <div
                className={`w-9 h-9 rounded-lg bg-gradient-to-r ${svc.color} p-2 text-black
                            flex items-center justify-center flex-shrink-0`}
              >
                {svc.icon}
              </div>

              <div className="flex-1 min-w-0">
                {/* Title */}
                <h4 className="text-white font-semibold text-sm tracking-wide mb-1 flex items-center gap-1">
                  {svc.name}
                  <svg
                    className="w-3 h-3 opacity-0 group-hover:opacity-60 transition-opacity"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </h4>

                {/* Description — truncated to 2 lines */}
                <p className="text-white/35 text-xs leading-relaxed line-clamp-2">
                  {svc.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default React.memo(PerformanceView);
