"use client";

// ─── WhatsApp Lead System Helper ──────────────────────────────────────────────

export const PRIMARY_WA_NUMBER = "916392979131"; // Format for WhatsApp link: country code + number without symbols
export const PRIMARY_PHONE_DISPLAY = "+91 63929 79131";
export const SECONDARY_PHONE_DISPLAY = "+91 86048 13888";

export const PRIMARY_EMAIL = "gauravwork9991@gmail.com";
export const SECONDARY_EMAIL = "gauravdev11@outlook.com";
export const TEAM_EMAIL = "vsrivastava315@gmail.com";

export const BUSINESS_LOCATION = "Hazratganj, Lucknow, Uttar Pradesh, India";

export interface ContactLeadData {
  name: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  budget?: string;
  message: string;
}

export interface AppointmentLeadData {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
}

/**
 * Formats a WhatsApp link and handles redirection (mobile app vs desktop fallback)
 */
export function getWhatsAppLink(message: string): string {
  const encodedText = encodeURIComponent(message);
  return `https://api.whatsapp.com/send?phone=${PRIMARY_WA_NUMBER}&text=${encodedText}`;
}

/**
 * Triggers redirecting to WhatsApp
 */
export function redirectToWhatsApp(message: string, onFallback?: () => void) {
  const isMobile = typeof navigator !== "undefined" && 
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  
  const encodedText = encodeURIComponent(message);
  
  if (isMobile) {
    // Try to open WhatsApp app directly via deep link
    const appUrl = `whatsapp://send?phone=${PRIMARY_WA_NUMBER}&text=${encodedText}`;
    const fallbackUrl = `https://api.whatsapp.com/send?phone=${PRIMARY_WA_NUMBER}&text=${encodedText}`;
    
    const start = Date.now();
    window.location.href = appUrl;
    
    // Fallback to web URL if the app didn't open within 500ms
    setTimeout(() => {
      if (Date.now() - start < 1000) {
        window.open(fallbackUrl, "_blank");
      }
    }, 500);
  } else {
    // Desktop: use WhatsApp Web
    const webUrl = `https://web.whatsapp.com/send?phone=${PRIMARY_WA_NUMBER}&text=${encodedText}`;
    const win = window.open(webUrl, "_blank");
    if (!win && onFallback) {
      onFallback();
    }
  }
}

/**
 * Saves lead data locally (mocking a database/backend store)
 */
export function storeLeadLocally(type: "contact" | "appointment" | "cta", data: any) {
  try {
    if (typeof window !== "undefined") {
      const existing = localStorage.getItem("inteliprox_leads");
      const leads = existing ? JSON.parse(existing) : [];
      leads.push({
        id: Math.random().toString(36).substr(2, 9),
        type,
        timestamp: new Date().toISOString(),
        data,
      });
      localStorage.setItem("inteliprox_leads", JSON.stringify(leads));
      
      // Also log tracking event
      console.log(`[Tracking] Lead captured: ${type}`, data);
    }
  } catch (e) {
    console.error("Failed to store lead data", e);
  }
}

/**
 * Builds the template for a standard project inquiry
 */
export function buildContactMessage(data: ContactLeadData): string {
  return `Hello iinteliprox Team,

I would like to discuss a project.

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Company: ${data.company || "N/A"}
Service Interested In: ${data.service}
Budget: ${data.budget || "N/A"}

Project Details:
${data.message}

Please contact me regarding the next steps.

Thank you.`;
}

/**
 * Builds the template for an appointment consultation booking
 */
export function buildAppointmentMessage(data: AppointmentLeadData): string {
  return `Hello iinteliprox Team,

I would like to schedule a consultation.

Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email}
Service: ${data.service}
Preferred Date: ${data.date}
Preferred Time: ${data.time}

Please confirm my appointment.

Thank you.`;
}

/**
 * Builds the template for direct CTA clicks (e.g. from buttons on specific services)
 */
export function buildDirectCTAMessage(serviceName?: string, actionName?: string): string {
  const serviceLine = serviceName ? `\nService Interested In: ${serviceName}` : "";
  const actionLine = actionName ? ` (Action: ${actionName})` : "";
  
  return `Hello iinteliprox Team,

I would like to discuss a project${actionLine}.${serviceLine}

Please contact me regarding the next steps.

Thank you.`;
}
