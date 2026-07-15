import React from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ProcessStep {
  step: number;
  label: string;
}

export interface ServiceDetail {
  longDesc: string;
  features: string[];
  benefits: string[];
  process: ProcessStep[];
}

export interface ServiceItem {
  id: string;
  name: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
  tagline: string;
  detail: ServiceDetail;
}

export type ViewMode = "spiral" | "grid" | "performance";

// ─── Constants ────────────────────────────────────────────────────────────────

export const VIEW_MODE_STORAGE_KEY = "inteliprox-view-mode";

// ─── Service Data ─────────────────────────────────────────────────────────────

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "svc-1",
    name: "AI Automation",
    desc: "Deploy custom generative AI models and workflow automations to slash manual overhead.",
    tagline: "Work smarter. Scale faster.",
    color: "from-cyan-400 to-blue-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    detail: {
      longDesc:
        "Our AI Automation service integrates large language models and intelligent workflow engines directly into your business operations. Whether you need to automate document processing, customer communications, or internal approvals, we build robust pipelines that work 24/7 without human intervention. Ideal for SMEs and enterprises looking to eliminate repetitive tasks, accelerate decision-making, and free up talent for high-value work.",
      features: [
        "Workflow Automation",
        "CRM Integration",
        "Email & Calendar Automation",
        "Document Parsing & Classification",
        "API Integrations",
        "Analytics Dashboard",
        "AI Chatbots",
        "Custom Trigger Logic",
      ],
      benefits: [
        "Save 20+ hours per week per team member",
        "Reduce manual data entry errors by 95%",
        "Accelerate lead follow-up response time",
        "Lower operational costs significantly",
        "Scale operations without adding headcount",
      ],
      process: [
        { step: 1, label: "Discovery & Audit" },
        { step: 2, label: "Planning & Architecture" },
        { step: 3, label: "Development & Integration" },
        { step: 4, label: "Testing & QA" },
        { step: 5, label: "Deployment & Training" },
        { step: 6, label: "Optimization & Support" },
      ],
    },
  },
  {
    id: "svc-2",
    name: "Chatbot Development",
    desc: "High-intelligence conversational assistants trained on custom business knowledge.",
    tagline: "Always-on AI support for your brand.",
    color: "from-purple-500 to-indigo-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    detail: {
      longDesc:
        "We build AI-powered chatbots trained on your proprietary data — FAQs, product catalogs, support docs, and CRM records. These assistants handle customer queries, qualify leads, book appointments, and escalate complex issues to your team seamlessly. Deployed on websites, WhatsApp, Messenger, or any API endpoint, they deliver consistent, on-brand responses around the clock.",
      features: [
        "Custom Knowledge Base Training",
        "Multi-platform Deployment (Web, WhatsApp, FB Messenger)",
        "Lead Qualification Flows",
        "Appointment Booking Integration",
        "Escalation to Human Agent",
        "Sentiment Analysis",
        "Conversation Analytics",
        "Multilingual Support",
      ],
      benefits: [
        "Handle 80% of queries without human involvement",
        "Instant 24/7 customer responses",
        "Increase qualified leads by up to 40%",
        "Reduce support ticket volume dramatically",
        "Deliver consistent on-brand experience",
      ],
      process: [
        { step: 1, label: "Knowledge Audit" },
        { step: 2, label: "Conversational Design" },
        { step: 3, label: "Model Training" },
        { step: 4, label: "Platform Integration" },
        { step: 5, label: "UAT & Refinement" },
        { step: 6, label: "Live & Continuous Improvement" },
      ],
    },
  },
  {
    id: "svc-3",
    name: "CRM Automation",
    desc: "Seamless synchronization, lead routing, and customer lifecycle triggers.",
    tagline: "Your CRM working at full capacity, automatically.",
    color: "from-blue-400 to-cyan-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    detail: {
      longDesc:
        "Stop losing deals because of manual CRM updates. We automate the full customer lifecycle — from lead capture and enrichment to deal-stage triggers, follow-up sequences, and win/loss reporting. Compatible with HubSpot, Salesforce, Zoho, GoHighLevel, and custom CRM platforms.",
      features: [
        "Lead Auto-Capture & Enrichment",
        "Deal Stage Automation",
        "Follow-up Email & SMS Sequences",
        "Cross-platform CRM Sync",
        "Pipeline Health Dashboards",
        "Task & Activity Auto-Logging",
        "Slack / Teams Notifications",
        "Abandoned Lead Re-engagement",
      ],
      benefits: [
        "Zero leads fall through the cracks",
        "Sales team focuses on closing, not admin",
        "Real-time pipeline visibility",
        "Shorten average sales cycle by 30%",
        "Improve CRM data accuracy to near 100%",
      ],
      process: [
        { step: 1, label: "CRM Audit & Gap Analysis" },
        { step: 2, label: "Automation Mapping" },
        { step: 3, label: "Workflow Build" },
        { step: 4, label: "Data Migration & Sync" },
        { step: 5, label: "Team Onboarding" },
        { step: 6, label: "Ongoing Monitoring" },
      ],
    },
  },
  {
    id: "svc-4",
    name: "WhatsApp Automation",
    desc: "Scale customer outreach and support workflows via high-conversion WhatsApp bots.",
    tagline: "Reach customers where they already are.",
    color: "from-emerald-400 to-teal-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    detail: {
      longDesc:
        "WhatsApp has a 98% open rate — higher than email, SMS, or any social channel. We build automated WhatsApp funnels that nurture leads, confirm bookings, send order updates, collect feedback, and re-engage churned customers using the official WhatsApp Business API, ensuring full compliance and deliverability.",
      features: [
        "WhatsApp Business API Integration",
        "Broadcast Campaign Management",
        "Automated Lead Nurture Sequences",
        "Order & Appointment Confirmations",
        "Interactive Button Flows",
        "CRM Sync on Every Interaction",
        "Media & Catalog Sharing",
        "GDPR-Compliant Opt-in Management",
      ],
      benefits: [
        "98% message open rate vs 20% email",
        "Cut support response time to under 60 seconds",
        "Increase repeat purchase rate by 35%",
        "Automate appointment reminders — reduce no-shows by 50%",
        "One unified inbox for your whole team",
      ],
      process: [
        { step: 1, label: "API Setup & Verification" },
        { step: 2, label: "Flow Design" },
        { step: 3, label: "Template Approval" },
        { step: 4, label: "CRM & Tool Integration" },
        { step: 5, label: "Test Campaigns" },
        { step: 6, label: "Scale & Optimize" },
      ],
    },
  },
  {
    id: "svc-5",
    name: "Custom AI Solutions",
    desc: "Predictive intelligence engines, classification models, and bespoke cognitive nodes.",
    tagline: "AI built specifically for your business problem.",
    color: "from-fuchsia-500 to-purple-600",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    detail: {
      longDesc:
        "When off-the-shelf AI tools don't fit your unique use case, we engineer custom solutions from the ground up. Our data scientists and ML engineers build classification systems, forecasting models, computer vision pipelines, and intelligent recommendation engines trained on your proprietary datasets — giving you a genuine competitive edge.",
      features: [
        "Custom ML Model Training",
        "Predictive Analytics Engine",
        "Computer Vision Systems",
        "Natural Language Processing Pipelines",
        "Recommendation Engines",
        "Anomaly Detection",
        "Model API Endpoints",
        "Continuous Model Retraining",
      ],
      benefits: [
        "Genuine AI IP owned entirely by your business",
        "Models that improve over time with your data",
        "Predict churn, demand, and opportunities accurately",
        "Reduce fraud and compliance risk automatically",
        "Outperform competitors still relying on manual analysis",
      ],
      process: [
        { step: 1, label: "Problem Framing" },
        { step: 2, label: "Data Collection & Cleaning" },
        { step: 3, label: "Model Selection & Training" },
        { step: 4, label: "Evaluation & Tuning" },
        { step: 5, label: "API Deployment" },
        { step: 6, label: "Monitoring & Retraining" },
      ],
    },
  },
  {
    id: "svc-6",
    name: "Web Development",
    desc: "State-of-the-art websites engineered with Next.js, Framer, and visual animations.",
    tagline: "Your online presence, engineered to convert.",
    color: "from-cyan-500 to-purple-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    detail: {
      longDesc:
        "We build blazing-fast, visually stunning websites and web apps using Next.js, TypeScript, and modern design systems. Every site we deliver is optimised for Core Web Vitals, conversion rate, and SEO from day one. Whether you need a marketing site, SaaS product, or e-commerce platform, we architect for performance and scale.",
      features: [
        "Next.js & React Architecture",
        "SEO-first Technical Foundation",
        "Conversion-optimised Landing Pages",
        "Framer Motion Animations",
        "CMS Integration (Sanity, Contentful)",
        "E-commerce (Shopify, Custom)",
        "Analytics & Heatmap Setup",
        "Performance Audits & Optimisation",
      ],
      benefits: [
        "Sub-2s page load times globally",
        "Rank higher in search with technical SEO baked in",
        "Increase conversion rates with proven UX patterns",
        "Full CMS control — update content without a developer",
        "Scales seamlessly from 100 to 1M monthly visitors",
      ],
      process: [
        { step: 1, label: "Discovery & Wireframing" },
        { step: 2, label: "UI Design" },
        { step: 3, label: "Development" },
        { step: 4, label: "Content Integration" },
        { step: 5, label: "Testing & QA" },
        { step: 6, label: "Launch & Handover" },
      ],
    },
  },
  {
    id: "svc-7",
    name: "Mobile App Dev",
    desc: "Fluid native iOS and Android apps connected to smart cloud databases.",
    tagline: "App experiences users love and return to.",
    color: "from-pink-500 to-rose-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    detail: {
      longDesc:
        "We develop cross-platform and native mobile applications for iOS and Android that feel premium, perform fast, and connect seamlessly to your backend systems. From MVP to full-scale product, our mobile team handles design, engineering, App Store submission, and post-launch iteration.",
      features: [
        "React Native & Expo Development",
        "iOS & Android App Store Submission",
        "Push Notification Systems",
        "Offline-first Architecture",
        "Firebase / Supabase Backend",
        "In-app Payments (Stripe, RevenueCat)",
        "Deep Linking & Analytics",
        "OTA Updates",
      ],
      benefits: [
        "Launch on both platforms with a single codebase",
        "Reduce mobile development cost by 50%",
        "Native-like performance and UX",
        "Built-in analytics to understand user behaviour",
        "Scales with your user base from day one",
      ],
      process: [
        { step: 1, label: "Concept & Scoping" },
        { step: 2, label: "UX Wireframes" },
        { step: 3, label: "UI Design" },
        { step: 4, label: "App Development" },
        { step: 5, label: "Beta Testing" },
        { step: 6, label: "Store Launch & Iteration" },
      ],
    },
  },
  {
    id: "svc-8",
    name: "Search Engine Optimization",
    desc: "Command Google visibility and authority through programmatic SEO architectures.",
    tagline: "Own your category in search results.",
    color: "from-amber-400 to-orange-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    detail: {
      longDesc:
        "We deploy programmatic and technical SEO strategies that systematically grow your organic search visibility. From technical audits and site architecture to content cluster strategies and link building, we build sustainable traffic that compounds over time — reducing your dependency on paid ads.",
      features: [
        "Technical SEO Audit & Fixes",
        "Keyword Research & Content Strategy",
        "On-page Optimisation",
        "Programmatic SEO Page Generation",
        "Link Building & Digital PR",
        "Core Web Vitals Optimisation",
        "Schema Markup Implementation",
        "Monthly Reporting Dashboard",
      ],
      benefits: [
        "Reduce paid ad spend while growing traffic",
        "Rank page 1 for high-intent commercial keywords",
        "Build domain authority that protects against competitors",
        "Drive compounding organic traffic month over month",
        "High ROI channel with long-term payoff",
      ],
      process: [
        { step: 1, label: "Site Audit" },
        { step: 2, label: "Keyword Mapping" },
        { step: 3, label: "On-page Fixes" },
        { step: 4, label: "Content Production" },
        { step: 5, label: "Link Acquisition" },
        { step: 6, label: "Reporting & Scaling" },
      ],
    },
  },
  {
    id: "svc-9",
    name: "Google Ads Campaigns",
    desc: "High-intent customer acquisition using programmatic campaign bidding algorithms.",
    tagline: "Pay only for customers who are ready to buy.",
    color: "from-sky-400 to-indigo-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
    detail: {
      longDesc:
        "We manage Google Search, Shopping, Display, and YouTube ad campaigns with a performance-first approach — every dollar tracked, every click attributed. Our team combines creative strategy with data-driven bid management to lower your cost-per-acquisition and maximise return on ad spend.",
      features: [
        "Google Search & Shopping Campaigns",
        "YouTube & Display Advertising",
        "Conversion Tracking Setup",
        "Smart Bidding Strategy",
        "Ad Copywriting & A/B Testing",
        "Landing Page Alignment",
        "Competitor & Keyword Analysis",
        "Weekly Performance Reporting",
      ],
      benefits: [
        "Reduce wasted ad spend by 40%+",
        "Lower cost-per-lead month over month",
        "Reach customers actively searching for your solution",
        "Full transparency — every dollar accounted for",
        "Scale budgets confidently with proven ROI",
      ],
      process: [
        { step: 1, label: "Account Audit" },
        { step: 2, label: "Strategy & Campaign Build" },
        { step: 3, label: "Tracking Configuration" },
        { step: 4, label: "Launch & Monitor" },
        { step: 5, label: "Optimisation Cycles" },
        { step: 6, label: "Scale & Expand" },
      ],
    },
  },
  {
    id: "svc-10",
    name: "Meta Ads Scaling",
    desc: "Advanced social advertising using creative matrix funnels and AI attribution.",
    tagline: "Turn social scrollers into paying customers.",
    color: "from-blue-600 to-indigo-600",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    detail: {
      longDesc:
        "We run high-performing Facebook and Instagram ad campaigns using creative matrix testing, audience segmentation, and advanced retargeting funnels. Our approach combines strong creative production with rigorous data analysis to find your winning combinations and scale them profitably.",
      features: [
        "Facebook & Instagram Campaigns",
        "Creative Matrix Testing",
        "Custom & Lookalike Audience Targeting",
        "Full-funnel Retargeting",
        "Video & Static Ad Production",
        "Pixel & CAPI Setup",
        "Catalogue & Dynamic Ads",
        "Creative Performance Analysis",
      ],
      benefits: [
        "Find winning creatives faster with systematic testing",
        "Grow ROAS while scaling ad spend",
        "Reach new audiences identical to your best customers",
        "Recover abandoned carts and warm audiences",
        "Full creative and data support in one package",
      ],
      process: [
        { step: 1, label: "Account & Pixel Audit" },
        { step: 2, label: "Audience Research" },
        { step: 3, label: "Creative Production" },
        { step: 4, label: "Campaign Launch" },
        { step: 5, label: "Testing & Iteration" },
        { step: 6, label: "Scale Profitable Campaigns" },
      ],
    },
  },
  {
    id: "svc-11",
    name: "Lead Gen Engines",
    desc: "Always-on systems extracting, validating, and qualifying target customer list pools.",
    tagline: "A full pipeline of qualified prospects, on demand.",
    color: "from-violet-500 to-fuchsia-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
    detail: {
      longDesc:
        "Our lead generation engines combine outbound automation, data enrichment, and qualification scoring to deliver a steady stream of ready-to-buy prospects directly into your CRM. We build the infrastructure, write the sequences, and hand you the results — so your sales team only speaks to qualified leads.",
      features: [
        "Automated Prospect List Building",
        "Email & LinkedIn Outreach Sequences",
        "Lead Scoring & Qualification",
        "Data Enrichment (Company, Contact, Intent)",
        "Multi-channel Follow-up Cadences",
        "CRM Auto-population",
        "A/B Tested Messaging",
        "Weekly Lead Delivery Reports",
      ],
      benefits: [
        "100+ qualified leads delivered monthly",
        "Reduce sales team prospecting time by 80%",
        "Higher quality conversations — not cold lists",
        "Predictable top-of-funnel growth",
        "Lower cost-per-qualified-lead vs. paid ads",
      ],
      process: [
        { step: 1, label: "ICP Definition" },
        { step: 2, label: "Data Sourcing" },
        { step: 3, label: "Sequence Copywriting" },
        { step: 4, label: "Campaign Launch" },
        { step: 5, label: "Lead Qualification" },
        { step: 6, label: "CRM Handoff & Iteration" },
      ],
    },
  },
  {
    id: "svc-12",
    name: "BI & Data Analytics",
    desc: "Visualize performance metrics via integrated, real-time executive dashboards.",
    tagline: "Turn your data into decisions.",
    color: "from-teal-400 to-cyan-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h-2a2 2 0 00-2-2z" />
      </svg>
    ),
    detail: {
      longDesc:
        "We connect your siloed data sources — CRM, ad platforms, e-commerce, ERP, and custom databases — into unified, real-time dashboards that give executives and team leads instant clarity on what's working. Built on Looker Studio, Power BI, Metabase, or custom Next.js dashboards.",
      features: [
        "Multi-source Data Integration",
        "Real-time Executive Dashboards",
        "Custom KPI Tracking",
        "Automated Reporting Emails",
        "Predictive Revenue Modelling",
        "Cohort & Funnel Analysis",
        "Google Analytics 4 Migration",
        "Data Warehouse Setup",
      ],
      benefits: [
        "Make data-driven decisions in minutes, not weeks",
        "Identify underperforming channels instantly",
        "Eliminate manual reporting hours every week",
        "Spot growth opportunities hidden in your data",
        "Align teams around a single source of truth",
      ],
      process: [
        { step: 1, label: "Data Audit & Source Mapping" },
        { step: 2, label: "KPI Definition" },
        { step: 3, label: "Data Pipeline Build" },
        { step: 4, label: "Dashboard Design" },
        { step: 5, label: "Testing & Validation" },
        { step: 6, label: "Team Training & Handover" },
      ],
    },
  },
  {
    id: "svc-13",
    name: "Conversion Funnels",
    desc: "Architecting high-yielding conversion journeys to convert cold traffic into buyers.",
    tagline: "Turn clicks into customers, systematically.",
    color: "from-rose-500 to-amber-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
      </svg>
    ),
    detail: {
      longDesc:
        "We design and build end-to-end conversion funnels that systematically move visitors through awareness, consideration, and decision stages. From lead magnets and opt-in pages to upsell sequences and abandoned cart flows, every element is designed with conversion psychology at its core.",
      features: [
        "Funnel Strategy & Mapping",
        "Landing Page Design & Development",
        "Lead Magnet Creation",
        "Email Nurture Sequences",
        "Upsell & Cross-sell Flows",
        "Abandoned Cart Recovery",
        "A/B Testing Framework",
        "Conversion Rate Optimisation",
      ],
      benefits: [
        "Increase conversion rates by 2–5x",
        "Reduce cost-per-acquisition across all channels",
        "Nurture cold leads into buyers automatically",
        "Maximise revenue per visitor",
        "Build an asset that generates revenue 24/7",
      ],
      process: [
        { step: 1, label: "Customer Journey Mapping" },
        { step: 2, label: "Funnel Architecture" },
        { step: 3, label: "Copy & Design" },
        { step: 4, label: "Tech Stack Integration" },
        { step: 5, label: "Traffic Testing" },
        { step: 6, label: "Iterate & Scale" },
      ],
    },
  },
  {
    id: "svc-14",
    name: "Brand Engineering",
    desc: "Unifying mission statements, visual styles, and copy assets into market leaders.",
    tagline: "Build a brand that demands attention.",
    color: "from-orange-400 to-pink-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    detail: {
      longDesc:
        "Brand engineering goes beyond logo design. We develop your complete brand identity — positioning, messaging framework, visual system, and content voice — and systematically apply it across every customer touchpoint. The result is a brand that commands premium pricing and breeds fierce customer loyalty.",
      features: [
        "Brand Strategy & Positioning",
        "Visual Identity System",
        "Brand Voice & Messaging Framework",
        "Logo & Asset Design",
        "Brand Guidelines Document",
        "Social Media Templates",
        "Pitch Deck & Sales Collateral",
        "Brand Audit & Competitive Analysis",
      ],
      benefits: [
        "Justify premium pricing with a premium brand",
        "Consistent look and feel across all platforms",
        "Build immediate trust with prospects",
        "Stand out clearly from competitors",
        "Create a brand customers are proud to recommend",
      ],
      process: [
        { step: 1, label: "Brand Audit & Research" },
        { step: 2, label: "Strategy & Positioning" },
        { step: 3, label: "Identity Design" },
        { step: 4, label: "Asset Production" },
        { step: 5, label: "Guidelines & Handover" },
        { step: 6, label: "Implementation Support" },
      ],
    },
  },
  {
    id: "svc-15",
    name: "UI/UX Design Systems",
    desc: "Premium web and mobile interface experiences built for absolute user retention.",
    tagline: "Interfaces that delight and convert.",
    color: "from-purple-400 to-pink-500",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    detail: {
      longDesc:
        "We create comprehensive UI/UX design systems that bring consistency, accessibility, and delight to every screen of your product. From user research and information architecture to high-fidelity prototypes and developer handoff, we bridge the gap between beautiful design and measurable business outcomes.",
      features: [
        "User Research & Journey Mapping",
        "Information Architecture",
        "Wireframes & Prototypes",
        "Design System & Component Library",
        "Figma / Framer Delivery",
        "Accessibility Compliance (WCAG 2.1)",
        "Usability Testing",
        "Developer Handoff & Support",
      ],
      benefits: [
        "Reduce development rework by 60%",
        "Consistent UX that builds user trust",
        "Faster product iteration with a shared design language",
        "Higher app store ratings and NPS scores",
        "Accessible to all users — wider addressable market",
      ],
      process: [
        { step: 1, label: "Discovery & Research" },
        { step: 2, label: "Information Architecture" },
        { step: 3, label: "Wireframing" },
        { step: 4, label: "Visual Design" },
        { step: 5, label: "Prototype & Test" },
        { step: 6, label: "Handoff & Iterate" },
      ],
    },
  },
];
