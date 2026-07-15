"use client";
import React from "react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarInitials: string;
}

const TESTIMONIALS_DATA: Testimonial[] = [
  {
    quote: "Working with IntelliPro was a game-changer. They built a custom LLM that resolved 80% of our support tickets, giving our engineering team their time back.",
    author: "Elena Rostova",
    role: "VP of Operations",
    company: "Apex Fintech",
    avatarInitials: "ER",
  },
  {
    quote: "Our marketing systems were completely siloed from our inventory APIs. IntelliPro rebuilt the data bridge, boosting our meta ads conversion rates by 48%.",
    author: "Marcus Vance",
    role: "Director of Growth",
    company: "NexGen Retail",
    avatarInitials: "MV",
  },
  {
    quote: "Their WhatsApp bot alone saves our sales reps 18 hours per week. It qualifies leads and pushes them straight into Salesforce. Highly recommended.",
    author: "Tariq Mahmood",
    role: "Founder & CEO",
    company: "PropTech Solutions",
    avatarInitials: "TM",
  },
  {
    quote: "They don't just build sites; they construct growth engines. Our Next.js platform runs incredibly fast, ranking #1 for all our target keywords in 90 days.",
    author: "Sarah Jenkins",
    role: "Head of Marketing",
    company: "Synthetix AI",
    avatarInitials: "SJ",
  },
  {
    quote: "The programmatic lead capture pipeline they built has driven over 14,000 qualified enterprise booking calls. Our CAC dropped by 34%.",
    author: "David Chen",
    role: "Chief Revenue Officer",
    company: "SecureNet Systems",
    avatarInitials: "DC",
  },
];

export default function TestimonialsSection() {
  // Duplicate list to achieve continuous seamless loop
  const marqueeItems = [...TESTIMONIALS_DATA, ...TESTIMONIALS_DATA];

  return (
    <section className="relative w-full bg-black py-24 overflow-hidden z-15">
      {/* Background glow grids */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center md:text-left max-w-xl">
          <h2 className="text-sm font-bold tracking-widest text-cyan-400 uppercase mb-3">
            Client Reviews
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-purple-400">
            Validated Trust in Action
          </h3>
        </div>
      </div>

      {/* Infinite Horizontal Scroll Track */}
      <div className="relative w-full flex items-center justify-center py-4">
        {/* Shadow overlays on sides to fade elements */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

        {/* Marquee Scroller container */}
        <div className="flex w-max gap-8 animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
          {marqueeItems.map((item, idx) => (
            <div
              key={idx}
              className="w-[350px] sm:w-[420px] p-8 rounded-3xl glass-panel border border-white/6 flex flex-col justify-between hover:border-cyan-500/20 hover:shadow-[0_0_30px_rgba(6,182,212,0.06)] transition-all duration-300 select-none cursor-grab active:cursor-grabbing"
            >
              {/* Star review icons */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-cyan-400 fill-current shadow-cyan-500/50"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-white/70 text-sm sm:text-base font-light italic leading-relaxed mb-8 flex-grow">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Client Info */}
              <div className="border-t border-white/5 pt-6 flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-black font-extrabold text-sm shadow-md">
                  {item.avatarInitials}
                </div>
                <div>
                  <h5 className="text-white font-bold text-sm tracking-wide">
                    {item.author}
                  </h5>
                  <p className="text-white/40 text-xs font-light mt-0.5">
                    {item.role}, <span className="text-cyan-400">{item.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tailwind Custom Keyframe injection for marquee since we are not using tailwind config */}
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(calc(-50% - 16px), 0, 0);
          }
        }
      `}</style>
    </section>
  );
}
