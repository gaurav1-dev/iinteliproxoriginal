"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  PRIMARY_PHONE_DISPLAY,
  SECONDARY_PHONE_DISPLAY,
  PRIMARY_EMAIL,
  SECONDARY_EMAIL,
  TEAM_EMAIL,
  BUSINESS_LOCATION,
  storeLeadLocally,
  redirectToWhatsApp,
  buildContactMessage,
  buildAppointmentMessage,
  PRIMARY_WA_NUMBER,
} from "./services/whatsappLead";

const SERVICES_OPTIONS = [
  "AI Automation",
  "Chatbot Development",
  "CRM Automation",
  "WhatsApp Automation",
  "Custom AI Solutions",
  "Web Development",
  "Mobile App Dev",
  "Search Engine Optimization",
  "Google Ads Campaigns",
  "Meta Ads Scaling",
  "Lead Gen Engines",
  "BI & Data Analytics",
  "Conversion Funnels",
  "Brand Engineering",
  "UI/UX Design Systems",
];

const BUDGET_OPTIONS = [
  "Less than $1,000",
  "$1,000 - $3,000",
  "$3,000 - $5,000",
  "$5,000 - $10,000",
  "$10,000+",
];

export default function ContactSection() {
  // Form states
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: SERVICES_OPTIONS[0],
    budget: BUDGET_OPTIONS[0],
    message: "",
  });
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  // Booking states
  const [bookingState, setBookingState] = useState({
    name: "",
    phone: "",
    email: "",
    service: SERVICES_OPTIONS[0],
  });
  const [selectedDay, setSelectedDay] = useState<number | null>(16);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const timeSlots = ["09:00 AM", "11:00 AM", "01:30 PM", "03:00 PM", "04:30 PM"];

  // Handle Form Submission Flow
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    // Validation
    if (!formState.name.trim()) {
      setFormError("Full Name is required.");
      return;
    }
    if (!formState.email.trim() || !/\S+@\S+\.\S+/.test(formState.email)) {
      setFormError("A valid Email Address is required.");
      return;
    }
    if (!formState.phone.trim()) {
      setFormError("Phone Number is required.");
      return;
    }
    if (!formState.message.trim()) {
      setFormError("Please enter a short project description.");
      return;
    }

    setIsSubmittingForm(true);

    // Step 2: Store the lead
    storeLeadLocally("contact", formState);

    // Step 3: Show loading message, then redirect
    setTimeout(() => {
      setFormSubmitted(true);
      setIsSubmittingForm(false);
      
      const whatsappMsg = buildContactMessage(formState);
      redirectToWhatsApp(whatsappMsg);
    }, 1200);
  };

  // Handle Appointment Booking Flow
  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError("");

    // Validation
    if (!bookingState.name.trim()) {
      setBookingError("Name is required.");
      return;
    }
    if (!bookingState.phone.trim()) {
      setBookingError("Phone Number is required.");
      return;
    }
    if (!bookingState.email.trim() || !/\S+@\S+\.\S+/.test(bookingState.email)) {
      setBookingError("A valid Email Address is required.");
      return;
    }
    if (!selectedDay) {
      setBookingError("Please select a date from the calendar.");
      return;
    }
    if (!selectedTime) {
      setBookingError("Please select a time slot.");
      return;
    }

    setIsSubmittingBooking(true);

    const fullBookingData = {
      ...bookingState,
      date: `August ${selectedDay}, 2026`,
      time: selectedTime,
    };

    // Step 2: Store lead
    storeLeadLocally("appointment", fullBookingData);

    // Step 3: Show loading message, then redirect
    setTimeout(() => {
      setBookingConfirmed(true);
      setIsSubmittingBooking(false);

      const whatsappMsg = buildAppointmentMessage(fullBookingData);
      redirectToWhatsApp(whatsappMsg);
    }, 1200);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-black py-24 px-6 overflow-hidden z-15"
    >
      {/* Calm glowing spot in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-600/5 rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-cyan-400 uppercase mb-3">
            Get In Touch
          </h2>
          <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-purple-400">
            Let&apos;s Build Something Intelligent
          </h3>
          <p className="text-white/50 text-sm md:text-base font-light mt-4 max-w-2xl mx-auto">
            iinteliprox is headquartered in Lucknow, India. Fill out our contact node or lock in an architecture audit directly.
          </p>
        </div>

        {/* ─── Contact Info Cards ─── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          {/* Phone Numbers */}
          <div className="p-6 rounded-2xl glass-panel border border-white/6 flex items-start gap-4 hover:border-cyan-500/25 transition-all duration-300">
            <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div className="text-left">
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-2">Call Us</h4>
              <p className="text-white/60 text-sm">
                Primary: <a href={`tel:${PRIMARY_PHONE_DISPLAY.replace(/\s+/g, "")}`} className="hover:text-cyan-400 font-semibold">{PRIMARY_PHONE_DISPLAY}</a>
              </p>
              <p className="text-white/60 text-sm mt-1">
                Secondary: <a href={`tel:${SECONDARY_PHONE_DISPLAY.replace(/\s+/g, "")}`} className="hover:text-cyan-400">{SECONDARY_PHONE_DISPLAY}</a>
              </p>
            </div>
          </div>

          {/* Email Addresses */}
          <div className="p-6 rounded-2xl glass-panel border border-white/6 flex items-start gap-4 hover:border-purple-500/25 transition-all duration-300">
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-left">
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-2">Email Us</h4>
              <p className="text-white/60 text-xs truncate">
                Business: <a href={`mailto:${PRIMARY_EMAIL}`} className="hover:text-cyan-400 font-semibold">{PRIMARY_EMAIL}</a>
              </p>
              <p className="text-white/60 text-xs mt-1 truncate">
                Backup: <a href={`mailto:${SECONDARY_EMAIL}`} className="hover:text-cyan-400">{SECONDARY_EMAIL}</a>
              </p>
              <p className="text-white/60 text-xs mt-1 truncate">
                Team: <a href={`mailto:${TEAM_EMAIL}`} className="hover:text-cyan-400">{TEAM_EMAIL}</a>
              </p>
            </div>
          </div>

          {/* Location */}
          <div className="p-6 rounded-2xl glass-panel border border-white/6 flex items-start gap-4 hover:border-cyan-500/25 transition-all duration-300">
            <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="text-left">
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-2">Location</h4>
              <p className="text-white/60 text-sm leading-relaxed">
                {BUSINESS_LOCATION}
              </p>
              <span className="inline-block mt-2 text-[10px] uppercase font-extrabold tracking-widest text-cyan-400">
                Lucknow Core Node
              </span>
            </div>
          </div>
        </div>

        {/* ─── Forms Column Layout ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Inquiry Form Column */}
          <div className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-white/6 shadow-xl text-left relative min-h-[500px]">
              <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 glow-primary"></span>
                Inquire About a Project
              </h4>

              {isSubmittingForm ? (
                <div className="absolute inset-0 bg-black/80 rounded-3xl flex flex-col items-center justify-center p-6 text-center z-10">
                  <span className="w-10 h-10 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin mb-4" />
                  <h5 className="text-white font-bold text-lg">Validating Details</h5>
                  <p className="text-white/40 text-sm font-light mt-1">Routing package through secure pipelines...</p>
                </div>
              ) : null}

              {formSubmitted ? (
                <div className="py-16 text-center">
                  <div className="w-16 h-16 bg-cyan-500/10 text-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-cyan-500/25">
                    <svg className="w-8 h-8 text-cyan-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h5 className="text-white font-bold text-xl mb-2">Redirecting to WhatsApp</h5>
                  <p className="text-white/40 text-sm font-light">
                    If redirection fails, you can open the chat manually:
                  </p>
                  <a
                    href={`https://api.whatsapp.com/send?phone=${PRIMARY_WA_NUMBER}&text=${encodeURIComponent(buildContactMessage(formState))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                  >
                    Open Chat Directly
                  </a>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="block text-xs text-white/30 hover:text-white/50 underline mx-auto mt-6"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  {formError && (
                    <div className="p-3.5 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 text-xs font-medium">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">Company Name (Optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. Acme Corp"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">Service Interested In</label>
                      <select
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                        className="w-full bg-[#0a0a0f] border border-white/10 rounded-xl px-4 py-3 text-white/80 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                      >
                        {SERVICES_OPTIONS.map((svc) => (
                          <option key={svc} value={svc}>{svc}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">Project Budget (Optional)</label>
                      <select
                        value={formState.budget}
                        onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                        className="w-full bg-[#0a0a0f] border border-white/10 rounded-xl px-4 py-3 text-white/80 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                      >
                        {BUDGET_OPTIONS.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">Message / Details *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Detail your operational bottlenecks or scaling targets..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-sm hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all duration-300 group flex items-center justify-center gap-2"
                  >
                    Open Chat &amp; Discuss Project
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Interactive Scheduling Column */}
          <div className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-white/6 shadow-xl text-left min-h-[500px] flex flex-col justify-between relative">
              {isSubmittingBooking ? (
                <div className="absolute inset-0 bg-black/80 rounded-3xl flex flex-col items-center justify-center p-6 text-center z-10">
                  <span className="w-10 h-10 border-4 border-purple-400/30 border-t-purple-400 rounded-full animate-spin mb-4" />
                  <h5 className="text-white font-bold text-lg">Validating Slot</h5>
                  <p className="text-white/40 text-sm font-light mt-1">Creating briefing record...</p>
                </div>
              ) : null}

              <div>
                <h4 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-400 glow-secondary animate-pulse"></span>
                  Schedule Architecture Audit
                </h4>
                <p className="text-white/40 text-xs font-light mb-8">
                  Pick a slot, complete details, and launch the scheduler to sync instantly on WhatsApp.
                </p>

                {bookingConfirmed ? (
                  <div className="py-16 text-center">
                    <div className="w-16 h-16 bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-purple-500/25">
                      <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h5 className="text-white font-bold text-xl mb-2">Redirecting to WhatsApp</h5>
                    <p className="text-white/40 text-sm font-light mb-2">
                      Date: August {selectedDay}, 2026 @ {selectedTime}
                    </p>
                    <p className="text-white/30 text-xs font-light">
                      If redirection fails, you can launch the session manually:
                    </p>
                    <a
                      href={`https://api.whatsapp.com/send?phone=${PRIMARY_WA_NUMBER}&text=${encodeURIComponent(
                        buildAppointmentMessage({
                          ...bookingState,
                          date: `August ${selectedDay}, 2026`,
                          time: selectedTime || "",
                        })
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-bold text-sm rounded-xl transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                    >
                      Confirm Booking Chat
                    </a>
                    <button
                      onClick={() => setBookingConfirmed(false)}
                      className="block text-xs text-white/30 hover:text-white/50 underline mx-auto mt-6"
                    >
                      Reschedule / Book Another Slot
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookSession} className="space-y-6">
                    {bookingError && (
                      <div className="p-3.5 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 text-xs font-medium">
                        {bookingError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Name"
                          value={bookingState.name}
                          onChange={(e) => setBookingState({ ...bookingState, name: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-xs focus:outline-none focus:border-purple-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">Phone *</label>
                        <input
                          type="tel"
                          required
                          placeholder="Phone"
                          value={bookingState.phone}
                          onChange={(e) => setBookingState({ ...bookingState, phone: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-xs focus:outline-none focus:border-purple-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="Email"
                          value={bookingState.email}
                          onChange={(e) => setBookingState({ ...bookingState, email: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-xs focus:outline-none focus:border-purple-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">Select Service Segment</label>
                        <select
                          value={bookingState.service}
                          onChange={(e) => setBookingState({ ...bookingState, service: e.target.value })}
                          className="w-full bg-[#0a0a0f] border border-white/10 rounded-xl px-3.5 py-2.5 text-white/80 text-xs focus:outline-none focus:border-purple-400"
                        >
                          {SERVICES_OPTIONS.map((svc) => (
                            <option key={svc} value={svc}>{svc}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Calendar grid */}
                    <div>
                      <span className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-3">Select Day (August 2026)</span>
                      <div className="grid grid-cols-7 gap-1 bg-white/[0.02] p-3 rounded-2xl border border-white/5">
                        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                          <div key={i} className="text-center text-[10px] font-bold text-white/35 py-1 uppercase">{d}</div>
                        ))}
                        {daysInMonth.map((day) => {
                          const isWeekend = day % 7 === 1 || day % 7 === 2; // Arbitrary weekends
                          const isSelected = selectedDay === day;
                          return (
                            <button
                              key={day}
                              type="button"
                              disabled={isWeekend}
                              onClick={() => {
                                setSelectedDay(day);
                              }}
                              className={`aspect-square rounded-lg flex items-center justify-center text-xs font-semibold transition-all duration-200 ${
                                isWeekend
                                  ? "text-white/10 cursor-not-allowed"
                                  : isSelected
                                  ? "bg-purple-500 text-white font-extrabold shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                                  : "text-white/70 hover:bg-white/5 hover:text-white"
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time slots */}
                    <div>
                      <span className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-3">Select Time Slot (EST)</span>
                      <div className="flex flex-wrap gap-2">
                        {timeSlots.map((time) => {
                          const isSelected = selectedTime === time;
                          return (
                            <button
                              key={time}
                              type="button"
                              onClick={() => {
                                setSelectedTime(time);
                              }}
                              className={`px-4 py-2.5 text-xs font-medium rounded-xl border transition-all duration-200 ${
                                isSelected
                                  ? "bg-purple-500 text-white border-purple-500 font-bold shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                                  : "bg-white/5 border-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                              }`}
                            >
                              {time}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!selectedDay || !selectedTime}
                      className={`w-full py-4 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                        selectedDay && selectedTime
                          ? "bg-white text-black hover:bg-purple-400 hover:text-white hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] cursor-pointer"
                          : "bg-white/10 text-white/30 border border-white/5 cursor-not-allowed"
                      }`}
                    >
                      Confirm &amp; Open WhatsApp
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
