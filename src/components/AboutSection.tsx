"use client";
import React from "react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full bg-black py-24 px-6 overflow-hidden z-15"
    >
      {/* Background glow grids */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-600/5 rounded-full blur-[160px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Story Column */}
        <div className="lg:col-span-7 text-left">
          <h2 className="text-sm font-bold tracking-widest text-cyan-400 uppercase mb-3 animate-pulse">
            Who We Are
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-100">
            Fusing Cognitive Code with Exponential Growth
          </h3>

          <div className="space-y-6 text-white/60 font-light leading-relaxed text-base md:text-lg">
            <p>
              Iinteliprox was born out of a critical market imbalance: software houses build complex architectures that marketers cannot navigate, while marketing agencies launch campaigns backed by fragile manual workflows.
            </p>
            <p>
              We bridge this divide. By welding <span className="text-cyan-300 font-medium">Artificial Intelligence</span>, <span className="text-purple-400 font-medium">Operational Automation</span>, and <span className="text-white font-medium">Growth Engineering</span> into a single, cohesive framework, we build self-sustaining business growth systems.
            </p>
            <p>
              We don&apos;t just consult; we construct. Our engineers deploy custom LLMs, configure CRM routing triggers, and launch ads programmatic funnels. The result is automated operations that function flawlessly 24/7, unlocking human capacity and driving scaling velocity.
            </p>
          </div>

          {/* Value cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
            {[
              {
                title: "Operational Autonomy",
                desc: "We replace manual, error-prone workflows with automated systems that operate instantly.",
              },
              {
                title: "Compound Scalability",
                desc: "System architectures that yield higher output without linear head-count expansion.",
              },
            ].map((value, i) => (
              <div key={i} className="p-6 rounded-2xl glass-panel border border-white/5">
                <h4 className="text-white font-bold text-base mb-2">{value.title}</h4>
                <p className="text-white/40 text-xs font-light leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Infographic Graphic Column */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center">
            {/* Pulsing Core */}
            <div className="absolute w-20 h-20 bg-white/5 rounded-full border border-white/10 flex items-center justify-center animate-pulse-slow">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full glow-primary animate-ping opacity-60"></div>
            </div>

            {/* Sphere 1: AI */}
            <div className="absolute top-4 w-40 h-40 rounded-full border border-cyan-400/20 bg-cyan-400/5 backdrop-blur-sm flex flex-col items-center justify-center p-4 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/10 group animate-float">
              <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-1">AI</span>
              <span className="text-[10px] text-white/50 text-center leading-tight">Cognitive Models &amp; LLMs</span>
            </div>

            {/* Sphere 2: Automation */}
            <div className="absolute bottom-4 left-0 w-40 h-40 rounded-full border border-purple-500/20 bg-purple-500/5 backdrop-blur-sm flex flex-col items-center justify-center p-4 transition-all duration-300 hover:border-purple-500/50 hover:bg-purple-500/10 group animate-float" style={{ animationDelay: "2s" }}>
              <span className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-1">Automation</span>
              <span className="text-[10px] text-white/50 text-center leading-tight">Workflow &amp; CRM Engines</span>
            </div>

            {/* Sphere 3: Marketing */}
            <div className="absolute bottom-4 right-0 w-40 h-40 rounded-full border border-blue-500/20 bg-blue-500/5 backdrop-blur-sm flex flex-col items-center justify-center p-4 transition-all duration-300 hover:border-blue-500/50 hover:bg-blue-500/10 group animate-float" style={{ animationDelay: "4s" }}>
              <span className="text-xs uppercase tracking-widest text-blue-400 font-bold mb-1">Marketing</span>
              <span className="text-[10px] text-white/50 text-center leading-tight">Funnel Ads &amp; Conversion</span>
            </div>

            {/* Connected glowing vector lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none -z-5" viewBox="0 0 100 100">
              {/* Lines linking spheres to the core */}
              <line x1="50" y1="50" x2="50" y2="25" stroke="rgba(255,255,255,0.1)" strokeWidth="0.7" strokeDasharray="2" />
              <line x1="50" y1="50" x2="25" y2="75" stroke="rgba(255,255,255,0.1)" strokeWidth="0.7" strokeDasharray="2" />
              <line x1="50" y1="50" x2="75" y2="75" stroke="rgba(255,255,255,0.1)" strokeWidth="0.7" strokeDasharray="2" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
