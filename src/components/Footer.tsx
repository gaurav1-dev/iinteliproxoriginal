"use client";
import React from "react";

export default function Footer() {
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
    <footer className="relative bg-black border-t border-white/5 pt-20 pb-10 px-6 overflow-hidden z-15">
      {/* Background soft glow spots */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative w-7 h-7 flex items-center justify-center">
                <div className="absolute inset-0 border border-cyan-400 rotate-45 rounded-sm"></div>
                <div className="absolute inset-0 border border-purple-500 -rotate-45 rounded-sm"></div>
                <div className="w-1 h-1 bg-white rounded-full"></div>
              </div>
              <span className="text-lg font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-purple-400">
                IINTELIPROX
              </span>
            </div>
            <p className="text-white/50 text-sm font-light leading-relaxed mb-6">
              We design, build, and deploy custom artificial intelligence architectures and automated systems to amplify operational speed and drive exponential business scaling.
            </p>
            <div className="flex items-center space-x-4">
              {["linkedin", "twitter", "github"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-cyan-400 hover:border-cyan-400 transition-all duration-300 group"
                >
                  <span className="sr-only">{social}</span>
                  <span className="text-[10px] uppercase font-bold tracking-wider scale-90 group-hover:scale-100 transition-transform">
                    {social[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-6">
              Explore
            </h4>
            <ul className="space-y-4">
              {[
                { label: "Home", id: "hero" },
                { label: "Services", id: "services" },
                { label: "About Us", id: "about" },
                { label: "Our Process", id: "process" },
                { label: "Contact Us", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className="text-white/50 hover:text-cyan-400 text-sm font-light transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-6">
              Services
            </h4>
            <ul className="space-y-4">
              {[
                { name: "AI Automation", slug: "ai-automation" },
                { name: "Chatbot Development", slug: "chatbot-development" },
                { name: "CRM Automation", slug: "crm-automation" },
                { name: "Web Development", slug: "web-development" },
                { name: "Mobile App Dev", slug: "mobile-app-development" },
                { name: "Google & Meta Ads", slug: "google-ads" },
              ].map((svc) => (
                <li key={svc.slug}>
                  <a
                    href={`/${svc.slug}`}
                    className="text-white/50 hover:text-cyan-400 text-sm font-light transition-colors duration-200"
                  >
                    {svc.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Details */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-6">
              Headquarters
            </h4>
            <ul className="space-y-4 text-white/50 text-sm font-light leading-relaxed">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Hazratganj, Lucknow,<br />Uttar Pradesh, India</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>
                  <a href="mailto:gauravwork9991@gmail.com" className="hover:text-cyan-400 transition-colors">
                    gauravwork9991@gmail.com
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>
                  <a href="tel:+916392979131" className="hover:text-cyan-400 transition-colors">
                    +91 63929 79131
                  </a>
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-white/40 text-xs font-light">
          <p>&copy; {new Date().getFullYear()} iinteliprox. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
