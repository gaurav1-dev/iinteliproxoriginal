"use client";
import React from "react";

interface HeroSectionProps {
  active: boolean;
}

export default function HeroSection({ active }: HeroSectionProps) {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center flex-col px-6 overflow-hidden pt-24 pb-16 z-10"
    >
      {/* Background glowing radial spots — lighter blur for GPU performance */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none -z-10 animate-pulse-slow" style={{ willChange: 'transform' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[80px] pointer-events-none -z-10 animate-pulse-slow" style={{ animationDelay: "2s", willChange: 'transform' }} />

      <div className="max-w-5xl mx-auto text-center flex flex-col items-center justify-center mt-8">
        {/* Animated badge */}
        <div
          className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass-panel border border-white/10 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-8 transition-all duration-1000 ${active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          style={{ transitionDelay: "150ms" }}
        >
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"></span>
          <span>Next-Gen Enterprise Automation</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight leading-none mb-6">
          <span
            className={`block text-white/50 tracking-wider text-sm sm:text-lg md:text-xl font-bold uppercase transition-all duration-1000 mb-3 ${active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            style={{ transitionDelay: "300ms" }}
          >
            Intelligence, in motion.
          </span>
          <span
            className={`block bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-cyan-300 transition-all duration-1000 ${active ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            style={{ transitionDelay: "450ms" }}
          >
            IINTELIPROX
          </span>
          <span
            className={`block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-200 to-purple-400 text-3xl sm:text-5xl md:text-7xl font-extrabold mt-3 tracking-wide transition-all duration-1000 ${active ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            style={{ transitionDelay: "600ms" }}
          >
            AI AUTOMATION &amp; DIGITAL GROWTH
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className={`max-w-2xl text-base sm:text-lg md:text-xl text-white/60 font-light leading-relaxed mb-10 transition-all duration-1000 ${active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          style={{ transitionDelay: "750ms" }}
        >
          We engineer intelligent workflows, custom software architectures, and marketing machines to automate operations and drive massive commercial scalability.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center gap-4 transition-all duration-1000 mb-20 ${active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          style={{ transitionDelay: "900ms" }}
        >
          <a
            href="#services"
            onClick={(e) => handleScrollTo(e, "services")}
            className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-cyan-400 hover:text-black transition-all duration-300 border border-white flex items-center justify-center gap-2 group hover:shadow-[0_0_30px_rgba(6,182,212,0.35)]"
          >
            Explore Services
            <svg
              className="w-5 h-5 transform group-hover:translate-y-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, "contact")}
            className="w-full sm:w-auto px-8 py-4 glass-panel text-white hover:text-cyan-300 hover:border-cyan-400/50 font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-2 border border-white/10"
          >
            Schedule Consultation
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </a>
        </div>

        {/* Trust Indicators / Stats Row */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-12 w-full max-w-4xl border-t border-white/10 pt-10 px-4 transition-all duration-1000 ${active ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          style={{ transitionDelay: "1050ms" }}
        >
          {[
            { value: "450+", label: "Automations Deployed" },
            { value: "99.9%", label: "System Operational Rate" },
            { value: "10x+", label: "Growth Velocity Factor" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center">
              <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-cyan-300 text-glow-cyan">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-white/50 font-medium tracking-wide mt-2 text-center uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Down arrow scroll indicator */}
      <div
        className={`absolute bottom-6 flex flex-col items-center gap-1 transition-opacity duration-1000 ${active ? "opacity-40 animate-bounce" : "opacity-0"
          }`}
        style={{ transitionDelay: "1200ms" }}
      >
        <span className="text-[10px] uppercase tracking-widest font-semibold text-white/50">Scroll to Explore</span>
        <svg
          className="w-4 h-4 text-white/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 13l-7 7-7-7m14-6l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
