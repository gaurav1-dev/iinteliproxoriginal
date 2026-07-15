"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import PROJECTS, { PortfolioProject } from "@/data/portfolioData";
import ProjectModal from "@/components/portfolio/ProjectModal";
import { redirectToWhatsApp } from "@/components/services/whatsappLead";

// ─── Fade-in animation variants ─────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

// ─── Individual project card ─────────────────────────────────────────────────
interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  onOpen: (p: PortfolioProject) => void;
}

function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <motion.article
      variants={itemVariants}
      className={`group relative flex flex-col ${
        isEven ? "lg:flex-row" : "lg:flex-row-reverse"
      } gap-8 lg:gap-16 items-center`}
    >
      {/* ── Image block ─────────────────────────────────────────────────── */}
      <div
        className="relative w-full lg:w-7/12 overflow-hidden rounded-2xl cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => onOpen(project)}
        style={{
          boxShadow: hovered
            ? `0 0 60px ${project.accent}44, 0 30px 80px rgba(0,0,0,0.6)`
            : "0 20px 60px rgba(0,0,0,0.5)",
          transition: "box-shadow 0.5s ease",
        }}
      >
        {/* Desktop screenshot */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/5">
          <img
            src={project.heroImage}
            alt={`${project.title} — desktop preview`}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out"
            style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }}
            loading="lazy"
          />

          {/* Hover overlay */}
          <div
            className="absolute inset-0 flex items-center justify-center transition-all duration-400"
            style={{
              background: hovered
                ? `linear-gradient(135deg, ${project.accent}33, rgba(0,0,0,0.55))`
                : "transparent",
              opacity: hovered ? 1 : 0,
            }}
          >
            <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 text-white font-semibold text-sm tracking-wide">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View Case Study
            </div>
          </div>

          {/* Mobile mockup inset */}
          <div
            className="absolute bottom-4 right-4 w-14 sm:w-20 rounded-lg overflow-hidden border-2 border-white/10 shadow-2xl transition-all duration-500"
            style={{
              transform: hovered ? "translateY(-4px) scale(1.05)" : "translateY(0) scale(1)",
              boxShadow: hovered ? `0 8px 30px ${project.accent}66` : "0 4px 20px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src={project.mobileImage}
              alt={`${project.title} — mobile preview`}
              className="w-full object-cover object-top"
              style={{ aspectRatio: "390/844" }}
              loading="lazy"
            />
          </div>

          {/* Year badge */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-white/50 text-xs font-mono">
            {project.year}
          </div>
        </div>
      </div>

      {/* ── Text block ──────────────────────────────────────────────────── */}
      <div className={`w-full lg:w-5/12 flex flex-col ${isEven ? "" : "lg:items-end lg:text-right"}`}>
        {/* Tags */}
        <div className={`flex flex-wrap gap-2 mb-4 ${isEven ? "" : "lg:justify-end"}`}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest border"
              style={{
                color: project.accent,
                borderColor: `${project.accent}40`,
                background: `${project.accent}10`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Client */}
        <p
          className="text-xs font-bold uppercase tracking-[0.3em] mb-2"
          style={{ color: `${project.accent}bb` }}
        >
          {project.client}
        </p>

        {/* Title */}
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 leading-tight">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-white/55 text-sm sm:text-base leading-relaxed mb-8">
          {project.description}
        </p>

        {/* CTA buttons */}
        <div className={`flex gap-3 flex-wrap ${isEven ? "" : "lg:justify-end"}`}>
          <button
            onClick={() => onOpen(project)}
            className="group/btn flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-300"
          >
            Case Study
            <svg
              className="w-4 h-4 transform group-hover/btn:translate-x-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-[1.03]"
            style={{
              color: project.accent,
              border: `1px solid ${project.accent}40`,
              background: `${project.accent}10`,
            }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Live Site
          </a>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Section component ────────────────────────────────────────────────────────
export default function SelectedWorkSection() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const handleStartProject = () => {
    redirectToWhatsApp(
      "Hi iinteliprox! I've seen your selected work and I'd like to discuss starting a new project. Can we connect?"
    );
  };

  return (
    <section
      id="selected-work"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 px-6 overflow-hidden"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-violet-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ── Section header ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20 sm:mb-28"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Portfolio
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Selected Work
          </h2>

          <p className="max-w-2xl mx-auto text-white/55 text-base sm:text-lg leading-relaxed">
            Websites, AI systems, automations, and digital experiences designed and developed by iinteliprox.
          </p>

          {/* Decorative divider */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-cyan-500/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-cyan-500/40" />
          </div>
        </motion.div>

        {/* ── Project list ────────────────────────────────────────────────── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col gap-24 sm:gap-32"
        >
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              onOpen={setActiveProject}
            />
          ))}
        </motion.div>

        {/* ── Bottom CTA ──────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 sm:mt-32 flex flex-col items-center gap-6 text-center"
        >
          <p className="text-white/40 text-sm uppercase tracking-widest">
            Ready to join this list?
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleStartProject}
              id="selected-work-whatsapp-cta"
              className="group flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest text-white bg-gradient-to-br from-cyan-500 to-cyan-700 hover:from-cyan-400 hover:to-cyan-600 shadow-[0_0_40px_rgba(6,182,212,0.3)] hover:shadow-[0_0_60px_rgba(6,182,212,0.5)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Start a Project
            </button>

            <button
              onClick={handleStartProject}
              id="selected-work-proposal-cta"
              className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest text-white/70 hover:text-white border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-300"
            >
              Get a Proposal
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Project Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
