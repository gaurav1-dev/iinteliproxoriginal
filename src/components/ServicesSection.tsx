"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import type { ViewMode, ServiceItem } from "./services/servicesData";
import { VIEW_MODE_STORAGE_KEY } from "./services/servicesData";
import ViewModeSwitcher from "./services/ViewModeSwitcher";
import SpiralView from "./services/SpiralView";
import GridView from "./services/GridView";
import PerformanceView from "./services/PerformanceView";
import ServiceModal from "./services/ServiceModal";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getDefaultMode(): ViewMode {
  // Check localStorage first
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(VIEW_MODE_STORAGE_KEY);
    if (saved === "spiral" || saved === "grid" || saved === "performance") {
      return saved;
    }
    // Default based on device width
    return window.innerWidth >= 768 ? "spiral" : "grid";
  }
  return "spiral";
}

// ─── Services Section Orchestrator ────────────────────────────────────────────

export default function ServicesSection() {
  const [viewMode, setViewMode] = useState<ViewMode>("spiral"); // SSR-safe default
  const [displayedMode, setDisplayedMode] = useState<ViewMode>("spiral");
  const [transitioning, setTransitioning] = useState(false);
  const [fadePhase, setFadePhase] = useState<"in" | "out">("in");
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [initialized, setInitialized] = useState(false);

  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Initialize from localStorage on mount (client only)
  useEffect(() => {
    const mode = getDefaultMode();
    setViewMode(mode);
    setDisplayedMode(mode);
    setInitialized(true);
  }, []);

  // Handle mode change with transition
  const handleModeChange = useCallback((newMode: ViewMode) => {
    if (newMode === viewMode || transitioning) return;

    // Persist preference
    localStorage.setItem(VIEW_MODE_STORAGE_KEY, newMode);

    // Start transition
    setTransitioning(true);
    setFadePhase("out");
    setViewMode(newMode);

    // Clear any existing timer
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
    }

    // After fade-out completes, swap the displayed mode and fade in
    transitionTimerRef.current = setTimeout(() => {
      setDisplayedMode(newMode);
      setFadePhase("in");

      // After fade-in completes, clear transitioning flag
      transitionTimerRef.current = setTimeout(() => {
        setTransitioning(false);
      }, 350);
    }, 350);
  }, [viewMode, transitioning]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const openModal = useCallback((svc: ServiceItem) => setSelectedService(svc), []);
  const closeModal = useCallback(() => setSelectedService(null), []);

  // Don't render until client-side initialization is complete (prevents flash)
  if (!initialized) {
    return (
      <section
        id="services"
        className="relative min-h-[80vh] w-full flex items-center justify-center bg-black"
      >
        <span className="w-6 h-6 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
      </section>
    );
  }

  return (
    <>
      <section
        id="services"
        className="relative w-full flex flex-col items-center bg-black overflow-hidden py-24 z-15"
        style={{
          minHeight: displayedMode === "spiral" ? "105vh" : "auto",
        }}
      >
        {/* ─── Section Header ─── */}
        <div
          className={`w-full px-6 md:px-24 mb-8 z-20 max-w-7xl mx-auto
                      ${displayedMode === "spiral" ? "absolute top-16 left-0 right-0 text-left" : "relative text-left"}`}
        >
          <h2 className="text-sm font-bold tracking-widest text-cyan-400 uppercase mb-3">
            Our Capabilities
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-purple-400">
            The Intelligent Service Ecosystem
          </h3>
          <p className="text-white/50 text-sm md:text-base font-light leading-relaxed mt-4 max-w-xl">
            {displayedMode === "spiral"
              ? "Hover a card to lock orbit focus. Click any node to explore that service in full detail."
              : displayedMode === "grid"
                ? "Browse our full service portfolio. Click any card to explore details."
                : "Lightweight view for fast browsing. Click any service to learn more."}
          </p>

          {/* ─── View Mode Switcher ─── */}
          <div className="mt-6">
            <ViewModeSwitcher
              currentMode={viewMode}
              onModeChange={handleModeChange}
            />
          </div>
        </div>

        {/* ─── View Container with Fade Transitions ─── */}
        <div
          className="w-full transition-opacity duration-350 ease-out"
          style={{
            opacity: fadePhase === "out" ? 0 : 1,
            transition: "opacity 350ms ease-out",
          }}
        >
          {displayedMode === "spiral" && (
            <SpiralView
              isActive={displayedMode === "spiral" && !transitioning}
              onSelectService={openModal}
            />
          )}

          {displayedMode === "grid" && (
            <GridView
              isActive={displayedMode === "grid"}
              onSelectService={openModal}
            />
          )}

          {displayedMode === "performance" && (
            <PerformanceView
              isActive={displayedMode === "performance"}
              onSelectService={openModal}
            />
          )}
        </div>
      </section>

      {/* Service Modal — rendered at root level to escape stacking contexts */}
      <ServiceModal service={selectedService} onClose={closeModal} />
    </>
  );
}
