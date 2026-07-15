"use client";
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  lazy,
  Suspense,
} from "react";
import NeuralScene, { IntroState } from "@/components/NeuralScene";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

// ─── Lazy-loaded sections ────────────────────────────────────────────────────
// These are only ever mounted after the intro completes, so lazy-loading adds
// no perceived delay while giving the browser a much smaller initial JS parse.
const ServicesSection   = lazy(() => import("@/components/ServicesSection"));
const AboutSection      = lazy(() => import("@/components/AboutSection"));
const ProcessSection    = lazy(() => import("@/components/ProcessSection"));
const ResultsSection    = lazy(() => import("@/components/ResultsSection"));
const SelectedWorkSection = lazy(() => import("@/components/SelectedWorkSection"));
const TestimonialsSection = lazy(() => import("@/components/TestimonialsSection"));
const ContactSection    = lazy(() => import("@/components/ContactSection"));
const Footer            = lazy(() => import("@/components/Footer"));

// ─── Minimal spinner used by Suspense boundaries ─────────────────────────────
function SectionFallback() {
  return (
    <div className="w-full flex items-center justify-center py-24">
      <span className="w-6 h-6 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
    </div>
  );
}

export default function Home() {
  const [introState, setIntroState] = useState<IntroState>("scene1");

  // ─── Scroll progress as a REF, not state ─────────────────────────────────
  // Using useState here caused a React re-render on every single scroll pixel,
  // which re-rendered the NeuralScene Canvas and caused jank. A ref passes the
  // current value into the Three.js frame loop with zero renders.
  const scrollProgressRef = useRef(0);

  // Stable getter — memoised so the Canvas never unmounts due to prop change
  const getScrollProgress = useCallback(() => scrollProgressRef.current, []);

  useEffect(() => {
    if (introState !== "completed") return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current = docHeight > 0 ? scrollY / docHeight : 0;
    };

    // Passive listener — does NOT block scroll paint
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [introState]);

  const handleSkipIntro = useCallback(() => {
    setIntroState("completed");
  }, []);

  const isIntroActive = introState !== "completed";

  return (
    <div
      className={`relative w-full bg-black min-h-screen ${
        isIntroActive ? "h-screen overflow-hidden" : "h-auto overflow-y-auto"
      }`}
    >
      {/* 3D Plexus Canvas Backdrop */}
      <NeuralScene
        introState={introState}
        onStateChange={setIntroState}
        getScrollProgress={getScrollProgress}
      />

      {/* Cinematic Intro Overlay */}
      {isIntroActive && (
        <div className="absolute inset-0 flex flex-col items-center justify-between py-10 px-6 z-30 select-none pointer-events-none">
          {/* Top branding indicator */}
          <div
            className={`text-[10px] tracking-[0.4em] uppercase text-white/30 transition-all duration-1000 ${
              introState === "scene1" ? "opacity-0" : "opacity-100"
            }`}
          >
            Intelligent System Initialization
          </div>

          {/* Logo overlay for Scene 4 */}
          {introState === "scene4" && (
            <div className="flex flex-col items-center animate-fade-in text-center">
              <h2 className="text-4xl sm:text-6xl font-extrabold tracking-[0.25em] text-white text-glow-cyan leading-none">
                IINTELIPROX
              </h2>
              <span className="text-[10px] tracking-[0.35em] text-cyan-300 font-bold uppercase mt-4 animate-pulse">
                Neural Operations Core
              </span>
            </div>
          )}

          {/* Bottom controls */}
          <div className="w-full flex justify-between items-center max-w-7xl px-4 pointer-events-auto">
            {/* Progress dots */}
            <div className="flex items-center space-x-3">
              {(["scene1", "scene2", "scene3", "scene4", "scene5"] as IntroState[]).map(
                (scene, i) => (
                  <div
                    key={scene}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      introState === scene
                        ? "w-8 bg-cyan-400 glow-primary"
                        : i <
                          ["scene1", "scene2", "scene3", "scene4", "scene5"].indexOf(
                            introState,
                          )
                        ? "w-1.5 bg-cyan-400/40"
                        : "w-1.5 bg-white/10"
                    }`}
                  />
                ),
              )}
            </div>

            {/* Skip Intro */}
            <button
              onClick={handleSkipIntro}
              className="px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white/50 hover:text-white rounded-full border border-white/5 hover:border-white/15 bg-black/45 backdrop-blur-md transition-all duration-300 flex items-center gap-2 group hover:shadow-[0_0_20px_rgba(255,255,255,0.03)]"
            >
              Skip Intro
              <svg
                className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.2}
                  d="M13 5l7 7-7 7M5 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Navbar */}
      <Navbar visible={introState === "completed" || introState === "scene5"} />

      {/* Hero — visible in scene5 and completed */}
      <div
        className={`${
          isIntroActive && introState !== "scene5" ? "hidden" : "block"
        }`}
      >
        <HeroSection active={introState === "completed" || introState === "scene5"} />
      </div>

      {/* Main content — lazy loaded, only mounts after intro */}
      {introState === "completed" && (
        <main className="relative w-full z-10">
          <Suspense fallback={<SectionFallback />}>
            <ServicesSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <AboutSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <ProcessSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <ResultsSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <SelectedWorkSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <TestimonialsSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <ContactSection />
          </Suspense>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </main>
      )}

      {/* Keyframe for intro text overlay */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fadeIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}