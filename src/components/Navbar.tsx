"use client";
import React, { useEffect, useRef } from "react";

interface NavbarProps {
  visible: boolean;
}

export default function Navbar({ visible }: NavbarProps) {
  // Use a ref + direct DOM mutation to avoid a React re-render on every scroll
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled) {
        el.classList.add("bg-black/75", "backdrop-blur-md", "py-4", "border-white/5");
        el.classList.remove("bg-transparent", "py-6", "border-transparent");
      } else {
        el.classList.remove("bg-black/75", "backdrop-blur-md", "py-4", "border-white/5");
        el.classList.add("bg-transparent", "py-6", "border-transparent");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${visible ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0 pointer-events-none"
        }`}
    >
      <div
        ref={innerRef}
        className="w-full transition-all duration-300 bg-transparent py-6 border-b border-transparent"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, "hero")}
            className="flex items-center space-x-3 group"
          >
            {/* Hexagon/Diamond wireframe icon representing AI Connection */}
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 border border-cyan-400 rotate-45 rounded-sm transition-transform duration-500 group-hover:rotate-90"></div>
              <div className="absolute inset-0 border border-purple-500 -rotate-45 rounded-sm transition-transform duration-500 group-hover:rotate-45"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full glow-primary"></div>
            </div>
            <span className="text-xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-purple-400">
              IINTELIPROX
            </span>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { label: "Services", id: "services" },
              { label: "About Us", id: "about" },
              { label: "Our Process", id: "process" },
              { label: "Results", id: "results" },
              { label: "Selected Work", id: "selected-work" },
              { label: "Contact", id: "contact" },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="text-sm font-medium text-white/70 hover:text-cyan-400 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Button */}
          <div>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "contact")}
              className="relative inline-flex items-center justify-center px-5 py-2 text-sm font-medium tracking-wide text-white transition-all duration-300 rounded-full group overflow-hidden border border-white/10"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:scale-105 transition-transform duration-500 -z-10 blur-md"></div>
              <span className="relative z-10 flex items-center gap-2">
                Book a Demo
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
