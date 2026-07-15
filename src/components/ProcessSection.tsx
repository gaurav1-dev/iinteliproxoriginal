"use client";
import React, { useRef, useEffect, useState } from "react";

interface ProcessStep {
  step: string;
  title: string;
  desc: string;
  color: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Infrastructure Audit",
    desc: "We analyze your existing workflows, database bottlenecks, and marketing tech stacks to find high-yield automation areas.",
    color: "border-cyan-500 text-cyan-400",
  },
  {
    step: "02",
    title: "System Architecture & Strategy",
    desc: "Our architects map out your custom data schemas, automation flow charts, API integration nodes, and client conversion tracks.",
    color: "border-blue-500 text-blue-400",
  },
  {
    step: "03",
    title: "Bespoke System Development",
    desc: "We build your custom web interfaces, spin up vector stores, train localized AI models, and write API bridge layers.",
    color: "border-purple-500 text-purple-400",
  },
  {
    step: "04",
    title: "Integration & Automation Wiring",
    desc: "We stitch the workflows together: connecting web hooks, writing CRM trigger routines, and launching autonomous bot agents.",
    color: "border-pink-500 text-pink-400",
  },
  {
    step: "05",
    title: "Stress Testing & Live Deployment",
    desc: "We trigger edge-case scenarios, run sandboxed tests on data pipelines, check latency, and deploy your live system.",
    color: "border-emerald-500 text-emerald-400",
  },
  {
    step: "06",
    title: "Continuous Machine Learning Loop",
    desc: "We monitor database metrics, optimize prompt parameters, deploy updates, and adjust campaigns for maximum ROI.",
    color: "border-amber-500 text-amber-400",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewHeight = window.innerHeight;

      // Track relative scroll progress inside this section
      const start = rect.top - viewHeight * 0.45;
      const totalHeight = rect.height;
      const relativeScroll = -start;
      const progress = Math.max(0, Math.min(1, relativeScroll / (totalHeight - viewHeight * 0.4)));

      setLineHeight(progress * 100);

      // Determine which step is currently active
      const stepIndex = Math.min(
        PROCESS_STEPS.length - 1,
        Math.floor(progress * PROCESS_STEPS.length)
      );
      setActiveStep(stepIndex);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative w-full bg-black py-24 px-6 overflow-hidden z-15"
    >
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-widest text-cyan-400 uppercase mb-3">
            How We Execute
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-purple-400">
            Our Automated Delivery Pipeline
          </h3>
        </div>

        {/* Timeline Path */}
        <div className="relative">
          {/* Background Static Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/5 -translate-x-1/2"></div>
          
          {/* Animated Glowing Active Line */}
          <div
            className="absolute left-4 md:left-1/2 top-0 w-0.5 bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent -translate-x-1/2 transition-all duration-300 ease-out"
            style={{ height: `${lineHeight}%` }}
          >
            {/* Glowing tip */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-cyan-400 rounded-full blur-sm animate-ping"></div>
          </div>

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {PROCESS_STEPS.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              const isActive = idx <= activeStep;

              return (
                <div
                  key={idx}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 top-1.5 w-6 h-6 rounded-full -translate-x-1/2 z-10 flex items-center justify-center transition-colors duration-500">
                    <div
                      className={`w-3.5 h-3.5 rounded-full border transition-all duration-500 ${
                        isActive
                          ? "bg-cyan-400 border-cyan-400 scale-125 shadow-[0_0_12px_rgba(6,182,212,1)]"
                          : "bg-black border-white/20"
                      }`}
                    ></div>
                  </div>

                  {/* Card wrapper */}
                  <div className="w-full md:w-[45%] pl-12 md:pl-0">
                    <div
                      className={`p-6 rounded-2xl glass-panel border transition-all duration-700 ease-out ${
                        isLeft ? "md:text-right" : "md:text-left"
                      } ${
                        isActive
                          ? "border-white/12 translate-y-0 opacity-100 shadow-[0_0_20px_rgba(255,255,255,0.02)]"
                          : "border-white/2 -translate-y-4 opacity-40"
                      }`}
                    >
                      {/* Step index */}
                      <span
                        className={`text-xs font-bold uppercase tracking-widest ${
                          isActive ? "text-cyan-400" : "text-white/30"
                        }`}
                      >
                        Phase {step.step}
                      </span>
                      {/* Title */}
                      <h4 className="text-white font-bold text-lg mt-2 mb-3">
                        {step.title}
                      </h4>
                      {/* Description */}
                      <p className="text-white/40 text-sm font-light leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* Empty Spacer Column for Desktop */}
                  <div className="hidden md:block w-[10%]"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
