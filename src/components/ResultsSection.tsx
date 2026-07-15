"use client";
import React, { useState, useEffect, useRef } from "react";

interface CounterProps {
  target: number;
  suffix: string;
  duration?: number;
}

function AnimatedCounter({ target, suffix, duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const end = target;
    const totalFrames = Math.round(duration / 16);
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quad
      const current = Math.round(end * (progress * (2 - progress)));
      
      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [hasStarted, target, duration]);

  return (
    <span ref={elementRef} className="text-4xl sm:text-5xl font-extrabold text-white text-glow-cyan font-mono">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function ResultsSection() {
  return (
    <section id="results" className="relative w-full bg-black py-24 px-6 overflow-hidden z-15">
      {/* Background glow spot */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20 text-left max-w-xl">
          <h2 className="text-sm font-bold tracking-widest text-cyan-400 uppercase mb-3">
            Our Metrics
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-200">
            Engineered for Massive Value
          </h3>
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {[
            { target: 120, suffix: "+", label: "Enterprise Projects" },
            { target: 2500000, suffix: "+", label: "Leads Generated" },
            { target: 450, suffix: "+", label: "Automations Deployed" },
            { target: 18, suffix: "M+", label: "Influenced Revenue" },
          ].map((metric, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl glass-panel border border-white/5 flex flex-col items-center justify-center text-center group hover:border-cyan-500/25 transition-all duration-300"
            >
              <AnimatedCounter target={metric.target} suffix={metric.suffix} />
              <span className="text-xs sm:text-sm text-white/50 font-medium tracking-widest uppercase mt-4">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Case Studies Header */}
        <h4 className="text-lg font-bold text-white uppercase tracking-widest mb-10 text-center sm:text-left">
          Featured Proof of Concept
        </h4>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              client: "Fintech ScaleUp Inc.",
              challenge: "High customer support queues blocking account setup verification pipelines.",
              solution: "Integrated dynamic agent routers connected to custom vector search LLM engines.",
              metric: "82% Auto-Resolved",
              metricLabel: "14x verification signup speeds",
              color: "from-cyan-400 to-blue-500",
            },
            {
              client: "NexGen E-Commerce",
              challenge: "Inefficient manual bid configurations and obsolete catalog feeds syncing.",
              solution: "Deployed custom bid-adjuster triggers connected to warehouse stock APIs.",
              metric: "$3.2M Added",
              metricLabel: "Influence revenue in 6 months",
              color: "from-purple-500 to-pink-500",
            },
          ].map((caseStudy, i) => (
            <div
              key={i}
              className="relative p-8 rounded-3xl glass-panel border border-white/6 overflow-hidden flex flex-col justify-between group hover:border-white/12 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-3xl pointer-events-none"></div>

              <div>
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                  {caseStudy.client}
                </span>
                <h5 className="text-white font-bold text-xl mt-3 mb-6">
                  {caseStudy.challenge}
                </h5>
                <p className="text-white/50 text-sm font-light leading-relaxed mb-8">
                  <strong className="text-white/80 font-medium">Engineered Path:</strong> {caseStudy.solution}
                </p>
              </div>

              <div className="border-t border-white/5 pt-6 flex items-center justify-between">
                <div>
                  <span className="block text-2xl font-extrabold text-white text-glow-cyan font-mono">
                    {caseStudy.metric}
                  </span>
                  <span className="text-xs text-white/40 uppercase tracking-wide">
                    {caseStudy.metricLabel}
                  </span>
                </div>
                <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${caseStudy.color} p-2 text-black flex items-center justify-center`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
