"use client";
import React, { useRef, useEffect, useState } from "react";
import type { ServiceItem } from "./servicesData";
import {
  redirectToWhatsApp,
  storeLeadLocally,
  buildDirectCTAMessage,
} from "./whatsappLead";

// ─── Service Modal Component ──────────────────────────────────────────────────

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

function ServiceModal({ service, onClose }: ServiceModalProps) {
  const [visible, setVisible] = useState(false);
  const [animating, setAnimating] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFocusRef = useRef<HTMLButtonElement>(null);

  // Open/close animation state machine
  useEffect(() => {
    if (service) {
      setAnimating(true);
      // Give browser a paint cycle before triggering transition
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      // Focus the close button for accessibility
      setTimeout(() => firstFocusRef.current?.focus(), 50);
    } else {
      setVisible(false);
      const t = setTimeout(() => setAnimating(false), 400);
      return () => clearTimeout(t);
    }
  }, [service]);

  // Escape key handler
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (service) window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [service, onClose]);

  // Prevent body scroll while open
  useEffect(() => {
    if (service) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [service]);

  if (!animating && !service) return null;

  const svc = service;

  return (
    <div
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-[9999] flex items-end md:items-center justify-center"
      style={{ isolation: "isolate" }}
    >
      {/* Dimming Overlay */}
      <div
        className="absolute inset-0 bg-black/70 transition-opacity duration-300 ease-out"
        style={{ opacity: visible ? 1 : 0 }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div
        ref={dialogRef}
        className="relative z-10 w-full md:w-[min(90vw,860px)] max-h-[90vh] md:max-h-[85vh]
                   bg-[#090912] border border-white/10 rounded-t-3xl md:rounded-3xl
                   flex flex-col overflow-hidden
                   shadow-[0_0_80px_rgba(6,182,212,0.08),0_40px_80px_rgba(0,0,0,0.8)]"
        style={{
          transform: visible ? "translateY(0) scale(1)" : "translateY(60px) scale(0.96)",
          opacity: visible ? 1 : 0,
          transition: "transform 0.38s cubic-bezier(0.34,1.56,0.64,1), opacity 0.32s ease",
          willChange: "transform, opacity",
        }}
      >
        {!svc ? (
          // Error state — service data missing
          <div className="flex flex-col items-center justify-center h-64 gap-4 p-8">
            <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01M21 12A9 9 0 113 12a9 9 0 0118 0z" />
            </svg>
            <p className="text-white/60 text-center">Unable to load service details. Please try again.</p>
            <button onClick={onClose} className="px-5 py-2 rounded-xl bg-cyan-500/20 text-cyan-400 text-sm font-semibold hover:bg-cyan-500/30 transition-colors">
              Close
            </button>
          </div>
        ) : (
          <>
            {/* ─── Header ─── */}
            <div className="flex-shrink-0 px-6 pt-6 pb-4 border-b border-white/[0.06]">
              {/* Drag handle — mobile only */}
              <div className="mx-auto w-10 h-1 rounded-full bg-white/20 mb-5 md:hidden" />

              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${svc.color} p-3 text-black flex items-center justify-center shadow-lg flex-shrink-0`}>
                    {svc.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-widest text-cyan-400 uppercase mb-1">Service</p>
                    <h2 id="modal-title" className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
                      {svc.name}
                    </h2>
                    <p className="text-white/40 text-sm mt-0.5">{svc.tagline}</p>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  ref={firstFocusRef}
                  onClick={onClose}
                  aria-label="Close service details"
                  className="flex-shrink-0 w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10
                             flex items-center justify-center text-white/50 hover:text-white
                             transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* ─── Scrollable Body ─── */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 space-y-8
                            scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">

              {/* Short description */}
              <p className="text-white/70 text-sm md:text-base leading-relaxed">{svc.desc}</p>

              {/* Long description */}
              <div
                className="p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
                style={{ animationDelay: "50ms" }}
              >
                <p className="text-white/60 text-sm leading-relaxed">{svc.detail.longDesc}</p>
              </div>

              {/* Two-column grid: Features + Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Features */}
                <div className="p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
                  <h3 className="text-sm font-bold tracking-widest text-cyan-400 uppercase mb-4">Features</h3>
                  <ul className="space-y-2.5">
                    {svc.detail.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-white/70 text-sm">
                        <svg className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefits */}
                <div className="p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
                  <h3 className="text-sm font-bold tracking-widest text-purple-400 uppercase mb-4">Benefits</h3>
                  <ul className="space-y-2.5">
                    {svc.detail.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-white/70 text-sm">
                        <svg className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Process Steps */}
              <div className="p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
                <h3 className="text-sm font-bold tracking-widest text-white/40 uppercase mb-5">Our Process</h3>
                <div className="flex flex-col gap-0">
                  {svc.detail.process.map((step, idx) => (
                    <div key={step.step} className="flex items-start gap-3">
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${svc.color} flex items-center justify-center
                                        text-xs font-bold text-black shadow-lg`}>
                          {step.step}
                        </div>
                        {idx < svc.detail.process.length - 1 && (
                          <div className="w-px h-6 bg-white/10 mt-1" />
                        )}
                      </div>
                      <div className="pb-6">
                        <p className="text-white/80 text-sm font-medium mt-1">{step.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ─── CTA Footer ─── */}
            <div className="flex-shrink-0 px-6 py-5 border-t border-white/[0.06] bg-black/30
                            flex flex-col sm:flex-row gap-3">
              <button
                onClick={(e) => {
                  storeLeadLocally("cta", { service: svc.name, action: "Book Strategy Call" });
                  redirectToWhatsApp(buildDirectCTAMessage(svc.name, "Book Strategy Call"));
                  onClose();
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl cursor-pointer
                            bg-gradient-to-r ${svc.color} text-black font-bold text-sm tracking-wide
                            hover:brightness-110 transition-all duration-200
                            focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-black`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book Strategy Call
              </button>
              <button
                onClick={(e) => {
                  storeLeadLocally("cta", { service: svc.name, action: "Get Proposal" });
                  redirectToWhatsApp(buildDirectCTAMessage(svc.name, "Get Proposal"));
                  onClose();
                }}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl cursor-pointer
                           border border-white/10 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm tracking-wide
                           transition-all duration-200
                           focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-black"
              >
                Get Proposal
              </button>
              <button
                onClick={(e) => {
                  storeLeadLocally("cta", { service: svc.name, action: "Start Project" });
                  redirectToWhatsApp(buildDirectCTAMessage(svc.name, "Start Project"));
                  onClose();
                }}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl cursor-pointer
                           border border-white/10 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm tracking-wide
                           transition-all duration-200
                           focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-black"
              >
                Start Project
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default React.memo(ServiceModal);
