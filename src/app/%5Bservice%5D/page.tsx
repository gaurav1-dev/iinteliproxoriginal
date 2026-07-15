"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Footer from "@/components/Footer";
import {
  storeLeadLocally,
  redirectToWhatsApp,
  buildContactMessage,
  buildAppointmentMessage,
  PRIMARY_WA_NUMBER,
} from "@/components/services/whatsappLead";

// Detailed custom data mapping for all 15 services
const SERVICE_DATABASE: { [key: string]: any } = {
  "ai-automation": {
    name: "AI Automation",
    tagline: "Weld Generative AI into your core operational pipeline",
    overview: "Generic AI tools cause hallucinations and data leaks. We engineer custom closed-loop generative AI workflows and agent nodes that directly call your enterprise APIs, process documents, and automate repetitive cognitive tasks with absolute reliability.",
    benefits: [
      { title: "Manual Overhead Reduction", desc: "We automate manual document indexing, routing, and data entry workflows.", metric: "90% Reduction" },
      { title: "operational Latency Slashing", desc: "API actions trigger in milliseconds instead of waiting hours for manual review.", metric: "0.2s Action Time" },
      { title: "Error Rate Minimization", desc: "Validated AI pipelines ensure accurate outputs and format standards.", metric: "99.8% Accuracy" },
      { title: "Staff Scaling Liberation", desc: "Handle 10x higher workload volume without linear headcount expansion.", metric: "10x Capacity" },
    ],
    process: [
      { phase: "01", title: "Workflow Mapping", desc: "We trace your team's manual steps, data targets, and logic paths." },
      { phase: "02", title: "API Integration", desc: "Connect data sources, databases, and third-party tools to local buffers." },
      { phase: "03", title: "Agent Engineering", desc: "Write custom prompt matrices and construct parsing checks." },
      { phase: "04", title: "Human-in-the-Loop Setup", desc: "Configure review dashboards for low-confidence outputs." },
      { phase: "05", title: "Staging Trials", desc: "Stress-test the agent loops with real historic transaction data." },
      { phase: "06", title: "Live Sync", desc: "Push to live production and monitor operational logs." },
    ],
    techStack: ["OpenAI API", "Anthropic Claude", "LangChain", "Vector DBs", "Python", "Node.js", "Zapier Developer"],
    caseStudy: {
      client: "Global Logistics Group",
      challenge: "Manual entry of 1,200 complex shipping invoices daily took 6 hours of work.",
      solution: "Deployed an automated OCR-to-vector extraction pipeline verifying items against database records.",
      metric: "15 Min Total",
      label: "Invoice processing time daily",
    },
    faqs: [
      { q: "Is our proprietary data secure with your AI?", a: "Yes. We configure private VPC endpoints and utilize zero-retention enterprise API keys, ensuring none of your data is used to train public LLM models." },
      { q: "How do you handle AI mistakes or hallucinations?", a: "We build strict programmatic output validation schemas. If an output fails formatting checks, it is auto-routed to a human review dashboard." },
      { q: "Can this connect to legacy software?", a: "Yes. We write custom API bridge adapters and database listeners to synchronize data with legacy ERP or CRM systems." },
      { q: "What is the typical ROI timeline?", a: "Most enterprises recoup their development costs within 60 to 90 days of live deployment through direct manual labor hour savings." },
    ],
  },
  "chatbot-development": {
    name: "Chatbot Development",
    tagline: "Deploy high-intelligence cognitive client assistants",
    overview: "Static, keyword-based chatbots irritate clients. We build deep-learning conversational bots trained on your custom documentation, manuals, and logs. They resolve customer queries, schedule appointments, and qualify leads with human-like empathy and precision.",
    benefits: [
      { title: "First Response Resolution", desc: "Bots resolve customer inquiries instantly 24 hours a day, 7 days a week.", metric: "Instant Reply" },
      { title: "Support Queue Deflection", desc: "Divert standard repeat questions away from human agent backlogs.", metric: "82% Deflected" },
      { title: "Direct CRM Lead Capture", desc: "Qualify leads via natural chat and insert data directly into pipelines.", metric: "24/7 Intake" },
      { title: "Customer Sat Scores", desc: "Clear, helpful assistance in 95+ languages drives user satisfaction.", metric: "4.8/5 CSAT" },
    ],
    process: [
      { phase: "01", title: "Doc Intake", desc: "Aggregate your help desks, manuals, and historical chat transcripts." },
      { phase: "02", title: "Vector Chunking", desc: "Index and convert documents into search embeddings." },
      { phase: "03", title: "Persona Design", desc: "Code the bot's communication boundaries, voice, and triggers." },
      { phase: "04", title: "API Integration", desc: "Allow the bot to check stock, look up orders, and schedule calls." },
      { phase: "05", title: "Testing Matrix", desc: "Simulate complex client dialogues to fine-tune vector search weights." },
      { phase: "06", title: "Live Deploy", desc: "Embed widget onto website, WhatsApp, or mobile app." },
    ],
    techStack: ["OpenAI Assistants", "Pinecone Vector", "Next.js", "WebSockets", "Node.js", "Tailwind CSS"],
    caseStudy: {
      client: "Aura Fintech",
      challenge: "Customer queues stretched to 45 minutes during peak hours, driving client churn.",
      solution: "Built a customized database-integrated assistant resolving account queries and password resets.",
      metric: "94s Down",
      label: "Average customer wait time",
    },
    faqs: [
      { q: "Does the bot speak multiple languages?", a: "Yes. The bot auto-detects user language and translates dynamically into 95+ languages." },
      { q: "Can a user escalate to a real human?", a: "Yes. We configure hand-off protocols that instantly ping your live support reps in Slack, Intercom, or Zendesk when requested." },
      { q: "How long does training take?", a: "We can ingest your database knowledge and train a prototype within 10 to 15 business days." },
      { q: "Is there a setup limit on knowledge size?", a: "No. Our vector DB infrastructure can query millions of pages of documentation in milliseconds." },
    ],
  },
  "crm-automation": {
    name: "CRM Automation",
    tagline: "Stitch databases and sales pipelines into automated machines",
    overview: "Sales reps waste up to 30% of their day manually copying contact fields, routing leads, and setting tasks. We engineer backend triggers and database listeners in Salesforce, HubSpot, and custom CRMs to automate data flows, keep contacts synced, and prompt reps at the exact moment of intent.",
    benefits: [
      { title: "Field Entry Elimination", desc: "Automatically extract and populate client records from emails and forms.", metric: "Zero Manual Input" },
      { title: "Lead Routing Speed", desc: "Instantly route high-value leads to active reps based on capacity.", metric: "Instant Routing" },
      { title: "Task Generation", desc: "Automate follow-up reminders and client updates.", metric: "100% Activity Sync" },
      { title: "Revenue Velocity", desc: "Speeding up deal stages leads to shorter, higher-converting sales cycles.", metric: "30% Acceleration" },
    ],
    process: [
      { phase: "01", title: "CRM Schema Mapping", desc: "Audit custom fields, properties, deal pipelines, and triggers." },
      { phase: "02", title: "Web Hook Hooks", desc: "Create endpoints to receive lead data from landing pages." },
      { phase: "03", title: "Automation Design", desc: "Build rules for lead scoring, routing, and progression." },
      { phase: "04", title: "Database Syncing", desc: "Establish two-way syncing between CRMs, Stripe, and app databases." },
      { phase: "05", title: "Rep Onboarding", desc: "Build custom templates and views to keep dashboards clean." },
      { phase: "06", title: "Launch & Audit", desc: "Go live, checking data logs for syncing discrepancies." },
    ],
    techStack: ["Salesforce API", "HubSpot API", "Zapier Developer", "Make.com", "PostgreSQL", "Node.js"],
    caseStudy: {
      client: "Apex SaaS Solutions",
      challenge: "Manual lead routing took up to 24 hours, causing hot prospects to buy elsewhere.",
      solution: "Programmed custom webhooks routing leads by region, company size, and budget instantly.",
      metric: "3m Average",
      label: "Time from lead submission to rep dial",
    },
    faqs: [
      { q: "Can you automate HubSpot and Salesforce?", a: "Yes. We hold official development access for all major CRM providers and construct native API apps." },
      { q: "How do you prevent duplicate data?", a: "We build strict email-and-domain validation checkpoints that cross-reference incoming data before creating new records." },
      { q: "Can we track offline sales?", a: "Yes. We configure webhooks to capture deal shifts from offline document signatures (e.g. DocuSign) and update fields." },
      { q: "Is training required for our team?", a: "We design our systems to run silently in the background so your sales team never has to change how they work." },
    ],
  },
  "whatsapp-automation": {
    name: "WhatsApp Automation",
    tagline: "Turn chat conversations into scalable customer engines",
    overview: "Email open rates hover at 15-20%, while WhatsApp open rates routinely exceed 90%. We engineer WhatsApp automation systems utilizing the official Meta Business Cloud API to coordinate automated lead nurture flows, broadcast campaigns, and direct checkout transactions.",
    benefits: [
      { title: "Message Open Rates", desc: "Capture customer attention where they actually look daily.", metric: "98% Open Rate" },
      { title: "Automated Responding", desc: "Bots qualify inquiries, suggest templates, and book meetings.", metric: "Instant Response" },
      { title: "Checkout Conversions", desc: "Enable purchase checkouts directly inside WhatsApp.", metric: "2.4x Funnel Growth" },
      { title: "Broadcast Outreach", desc: "Run bulk marketing templates approved by Meta policy.", metric: "100% Compliant" },
    ],
    process: [
      { phase: "01", title: "Meta Verification", desc: "Setup WhatsApp Business Manager accounts and verify numbers." },
      { phase: "02", title: "API Gateway config", desc: "Stitch webhook servers to parse Meta incoming JSON messages." },
      { phase: "03", title: "Dialogue mapping", desc: "Build branching decision trees for interactive user options." },
      { phase: "04", title: "Template approval", desc: "Design and submit text templates to Meta approval grids." },
      { phase: "05", title: "CRM connection", desc: "Direct incoming contact details straight into sales channels." },
      { phase: "06", title: "Go Live", desc: "Launch campaigns, optimize keywords, and monitor response rates." },
    ],
    techStack: ["Meta API", "Node.js", "JSON Webhooks", "CRM Syncs", "Redis", "Google Sheets API"],
    caseStudy: {
      client: "E-Commerce Footwear Co.",
      challenge: "Abandoned cart email drip campaigns only recovered 3% of lost checkouts.",
      solution: "Deployed automated WhatsApp cart-reminder flows containing single-tap checkout links.",
      metric: "22% Saved",
      label: "Abandoned checkout recovery rate",
    },
    faqs: [
      { q: "Do we need a verified business manager?", a: "Yes. We handle the entire configuration and verification file submissions with Meta on your behalf." },
      { q: "Can we send automated reminders?", a: "Yes, using pre-approved templates we can send billing alerts, shipping updates, and cart triggers." },
      { q: "Will Meta block our phone number?", a: "No. We implement Meta's official API rate guidelines and design conversational guidelines to prevent spam flags." },
      { q: "Can multiple support agents chat?", a: "Yes. We connect the API to shared team inbox interfaces like JivoChat, ManyChat, or custom portals." },
    ],
  },
  "custom-ai-solutions": {
    name: "Custom AI Solutions",
    tagline: "Build proprietary neural intelligence for your industry",
    overview: "Sometimes generic models cannot solve your problem. We design custom neural nets, fine-tune open-source models (like Llama, Mistral), build retrieval-augmented generation (RAG) databases, and construct computer vision software engineered for your specific business niche.",
    benefits: [
      { title: "Proprietary IP Creation", desc: "Own your custom model weights, data vectors, and software code.", metric: "100% Owned IP" },
      { title: "Bespoke Classification", desc: "Classify documents, data grids, or images with pinpoint logic.", metric: "Domain Specific" },
      { title: "Localized Hosting", desc: "Host model configurations on custom servers for data security.", metric: "VPC Sandboxed" },
      { title: "Operational Advantage", desc: "Analyze data patterns in ways competitors cannot mimic.", metric: "Unique Insight" },
    ],
    process: [
      { phase: "01", title: "Data Collection", desc: "Aggregate clean, structured data files for model training inputs." },
      { phase: "02", title: "Architecture Selection", desc: "Select neural net layers, RAG paths, or LLM bases." },
      { phase: "03", title: "Fine-Tuning Runs", desc: "Tune hyperparameters, model weights, and prompt vectors." },
      { phase: "04", title: "RAG Setup", desc: "Build chunk databases and connect them to real-time search indexers." },
      { phase: "05", title: "API Deployment", desc: "Wrap model parameters in high-speed JSON endpoints." },
      { phase: "06", title: "Monitoring Systems", desc: "Install dashboard telemetry checking model health and drift." },
    ],
    techStack: ["PyTorch", "Hugging Face", "Pinecone", "Docker", "AWS SageMaker", "Python", "Mistral/Llama"],
    caseStudy: {
      client: "Healthcare Diagnostics Inc.",
      challenge: "Sifting through thousands of clinical PDF logs manually took doctors 4 hours a day.",
      solution: "Engineered a local fine-tuned medical-specialist model highlighting key clinical findings.",
      metric: "92% Fast",
      label: "Decrease in clinical audit times",
    },
    faqs: [
      { q: "Do you build custom computer vision?", a: "Yes. We build OpenCV and tensor models for object detection, image classifications, and video analytics." },
      { q: "What servers do we need?", a: "We configure GPU clusters on AWS, GCP, or run efficient quantized versions on standard CPU cloud systems." },
      { q: "How do you evaluate model accuracy?", a: "We establish baseline test sets and audit models on accuracy metrics (Precision, Recall, F1 score) before deployment." },
      { q: "Can the models learn dynamically?", a: "We implement scheduled retraining scripts that automatically ingest new verified inputs to update weights." },
    ],
  },
  "web-development": {
    name: "Web Development",
    tagline: "High-performance digital products engineered to convert",
    overview: "A slow website is a broken funnel. We design and develop premium, Awwwards-inspired Next.js websites built with semantic code architectures, responsive layouts, and animations. Our platforms load instantly and represent your brand with absolute prestige.",
    benefits: [
      { title: "Lighthouse Performance Index", desc: "Optimized asset loads, clean scripts, and caching keep sites fast.", metric: "99+ Score" },
      { title: "Lead Form Conversions", desc: "Interactive UX details, typography, and CTA routes drive signups.", metric: "+32% Leads" },
      { title: "Device Scaling Adaptability", desc: "Absolute responsive styling on mobile, tablet, and 4k screens.", metric: "100% Fluid" },
      { title: "Search Index Optimization", desc: "Semantic tags, schema JSONs, and fast loads boost ranks.", metric: "SEO Native" },
    ],
    process: [
      { phase: "01", title: "Figma Prototyping", desc: "Design custom visual grids, UI tokens, and animation paths." },
      { phase: "02", title: "Architecture Setup", desc: "Configure Next.js directory, Tailwind variables, and folders." },
      { phase: "03", title: "Core Coding", desc: "Build responsive pages, fluid components, and custom hooks." },
      { phase: "04", title: "Animation Tuning", desc: "Implement GSAP, CSS orbits, and WebGL particle scenes." },
      { phase: "05", title: "API Connections", desc: "Wire forms to CRM pipelines, booking systems, and databases." },
      { phase: "06", title: "Launch Check", desc: "Audit speed tests, double-check responsive details, and push live." },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4", "GSAP", "Three.js", "Vercel"],
    caseStudy: {
      client: "Titan Asset Management",
      challenge: "Legacy WordPress website loaded slowly, causing wealthy clients to click away.",
      solution: "Created an immersive, glassmorphic Next.js site with custom 3D portfolio assets.",
      metric: "1.4s Load",
      label: "FCP speed down from 4.8 seconds",
    },
    faqs: [
      { q: "Do you use templates?", a: "No. Every interface we build is designed completely custom in Figma and hand-coded in React." },
      { q: "Will our team be able to edit text?", a: "Yes. We configure headless CMS systems (like Sanity, Strapi, or Contentful) allowing you to edit easily." },
      { q: "Are the animations responsive?", a: "Yes. We design and test animations to scale down smoothly or pause on mobile viewports for performance." },
      { q: "Do you manage domain migrations?", a: "Yes. We handle DNS routing, SSL installations, and redirect configurations to ensure zero downtime." },
    ],
  },
  "mobile-app-development": {
    name: "Mobile App Development",
    tagline: "Build native mobile products that dominate app stores",
    overview: "Users expect fluid interactions and instant responses. We develop high-fidelity native iOS and Android apps using React Native and Flutter. We build clean state management, local database caches, and push notifications to keep users engaged and active.",
    benefits: [
      { title: "Fluid Interaction Speeds", desc: "Hardware acceleration delivers smooth 120Hz frame rates.", metric: "120Hz Native" },
      { title: "App Retention Indexes", desc: "Smart push reminders and local caching keep users returning.", metric: "+45% Retention" },
      { title: "Unified Codebase Scaling", desc: "Build once for both iOS and Android to cut dev costs.", metric: "Shared Core" },
      { title: "App Store Rankings", desc: "Optimized binaries and compliance speed up approvals.", metric: "App Store Ready" },
    ],
    process: [
      { phase: "01", title: "Interface Design", desc: "Design mobile layouts, touch grids, and dark themes in Figma." },
      { phase: "02", title: "API Layer Coding", desc: "Stitch server databases to REST or GraphQL endpoints." },
      { phase: "03", title: "Front-End Coding", desc: "Develop UI views, routing stacks, and device gestures." },
      { phase: "04", title: "Push Notification Wiring", desc: "Deploy FCM and Apple Push systems for automated triggers." },
      { phase: "05", title: "Beta Flight Runs", desc: "Deploy to Apple TestFlight and Google Play internal testing." },
      { phase: "06", title: "Store Submission", desc: "Coordinate guidelines checklist and publish live to stores." },
    ],
    techStack: ["React Native", "Flutter", "TypeScript", "Redux", "Firebase", "SQLite", "Expo"],
    caseStudy: {
      client: "Pulse Delivery Network",
      challenge: "Drivers experienced frequent app freezes in remote areas, causing lost orders.",
      solution: "Developed a custom React Native app featuring a local SQLite offline cache.",
      metric: "99.99% Up",
      label: "Crash-free session rate achieved",
    },
    faqs: [
      { q: "Do you support offline capabilities?", a: "Yes. We implement local SQLite databases that store data and sync with cloud servers when connection returns." },
      { q: "How long does app store approval take?", a: "Apple typically reviews apps in 24-48 hours, while Google Play reviews can take 3-7 business days." },
      { q: "Can you publish to our accounts?", a: "Yes. We set up build pipelines that push directly to your App Store and Google Play developer consoles." },
      { q: "Do you provide app maintenance?", a: "Yes. We offer updates to support new iOS and Android OS releases and security patches." },
    ],
  },
  "seo": {
    name: "Search Engine Optimization",
    tagline: "Drive high-intent commercial search traffic on autopilot",
    overview: "Basic keyword density tricks no longer work. We engineer programmatic SEO architectures, configure clean technical site parameters, and write high-authority content maps that establish your site as an industry leader, driving qualified leads to your door.",
    benefits: [
      { title: "Organic Traffic Accrual", desc: "Steadily build organic rankings that compound in value over time.", metric: "+250% Growth" },
      { title: "Commercial Lead Values", desc: "Keywords match exactly what buyers type when ready to purchase.", metric: "High-Intent leads" },
      { title: "Customer Acquisition Costs", desc: "Organic search leads cost a fraction of paid digital ad campaigns.", metric: "Slashing CAC" },
      { title: "Domain Authority Indexes", desc: "Premium backlink networks and technical setup build domain authority.", metric: "Domain Growth" },
    ],
    process: [
      { phase: "01", title: "Technical Auditing", desc: "Verify site speeds, schema structures, and crawl budgets." },
      { phase: "02", title: "Keyword Matrix Mapping", desc: "Identify commercial queries, intent gaps, and traffic estimates." },
      { phase: "03", title: "Schema Engineering", desc: "Code structured JSON sitemaps for Google index bots." },
      { phase: "04", title: "Programmatic Landing Scaling", desc: "Build database templates generating localized target pages." },
      { phase: "05", title: "PR Backlink Network", desc: "Distribute press releases to secure authority backlinks." },
      { phase: "06", title: "Position Checking", desc: "Track keyword performance daily and refine landing pages." },
    ],
    techStack: ["Google Search Console", "Ahrefs API", "Next.js Static Paths", "Schema.org Markup", "Semrush"],
    caseStudy: {
      client: "Vault Security Vaults",
      challenge: "High ad bidding costs ($45/click) were draining the digital marketing budget.",
      solution: "Programmed 140 SEO comparison pages capturing high-intent security searches.",
      metric: "140k/mo",
      label: "Organic search visitors generated",
    },
    faqs: [
      { q: "How long until we see SEO results?", a: "Technical fixes can show index updates in 2 weeks, while ranking authority compounds over 3 to 6 months." },
      { q: "What is programmatic SEO?", a: "It is a strategy where we build dynamic database templates to automatically generate thousands of high-quality pages targetting long-tail keywords." },
      { q: "Do you build backlinks?", a: "Yes. We focus on securing natural, editorial links from reputable news outlets and industry websites." },
      { q: "Can we track exact lead source?", a: "Yes. We configure Google Analytics to tag organic traffic and trace exactly which page converted a lead." },
    ],
  },
  "google-ads": {
    name: "Google Ads Campaigns",
    tagline: "Capture buyer intent at the exact moment of search",
    overview: "Most Google campaigns burn budgets on broad, irrelevant search queries. We engineer precise keyword campaigns, write targeted ad copy, and deploy custom conversion tracking script paths. We feed accurate data to Google's bidding algorithm to drive qualified sales calls.",
    benefits: [
      { title: "Conversion Lead Scaling", desc: "Bid only on queries expressing clear intent to purchase.", metric: "Targeted Bids" },
      { title: "Lead Inflow Acceleration", desc: "Ads start showing immediately to drive qualified sales leads.", metric: "Instant Ads" },
      { title: "Ad Spend Efficiencies", desc: "Identify and block negative search terms to save ad spend.", metric: "35% Budget Saved" },
      { title: "Bidding Performance Tracking", desc: "Feed clean CRM conversion loops back to Google's AI.", metric: "Optimized ROI" },
    ],
    process: [
      { phase: "01", title: "Funnel Analysis", desc: "Review landing pages, lead forms, and sales processes." },
      { phase: "02", title: "Keyword Targeting", desc: "Filter high-intent search terms and exclude negative matches." },
      { phase: "03", title: "Ad Writing", desc: "Write ad variations and configure assets." },
      { phase: "04", title: "Conversion Wiring", desc: "Deploy Google Tag Manager to track form actions." },
      { phase: "05", title: "Bidding Strategy", desc: "Launch with target CPA constraints and scale slowly." },
      { phase: "06", title: "Budget Optimization", desc: "Prune underperforming ad copy and scale winning search categories." },
    ],
    techStack: ["Google Ads Manager", "Google Analytics 4", "Tag Manager", "Semrush", "CRM Webhooks"],
    caseStudy: {
      client: "Novus Logistics Corp.",
      challenge: "High cost-per-lead ($180) made Google ads unprofitable for their sales team.",
      solution: "Redesigned ad groups around single-intent searches and wired up real-time CRM conversion tracking.",
      metric: "$54 CPL",
      label: "Reduced cost-per-lead with 3x volume",
    },
    faqs: [
      { q: "What is your management fee?", a: "We charge a transparent flat monthly fee or a percentage of ad spend based on size and complexity." },
      { q: "Do you build the landing pages?", a: "Yes. We design and build custom, high-speed landing pages to ensure the ad traffic actually converts." },
      { q: "How do you handle budget scaling?", a: "We scale budgets gradually (10-20% increments) to avoid triggering algorithmic volatility." },
      { q: "Can we track phone calls?", a: "Yes. We deploy dynamic number insertion (DNI) to track and attribute phone calls straight back to specific keywords." },
    ],
  },
  "meta-ads": {
    name: "Meta Ads Scaling",
    tagline: "Drive high-volume customer growth across social matrices",
    overview: "Meta Ads requires a balance of creative design and system tracking. We design high-impact ad concepts (videos, product matrices), build targeted audience structures, and deploy custom CAPI conversions API servers to track data and lower acquisition costs.",
    benefits: [
      { title: "Targeted Audience Scaling", desc: "Utilize Meta's system to find your target buyers.", metric: "Audience Target" },
      { title: "Creative Performance Growth", desc: "Deploy creative testing arrays to find winning ad combinations.", metric: "Creative Testing" },
      { title: "Data Tracking Accuracy", desc: "Bypass iOS tracking limitations with server-to-server CAPI.", metric: "CAPI Connected" },
      { title: "Customer Acquisition Value", desc: "Generate a steady stream of target sales leads.", metric: "Scalable CAC" },
    ],
    process: [
      { phase: "01", title: "Creative Structuring", desc: "Design video hooks, scroll-stoppers, and static grid layouts." },
      { phase: "02", title: "CAPI Server Deployment", desc: "Spin up server-side conversion API gateways." },
      { phase: "03", title: "Audience Profiling", desc: "Configure lookalike groups and custom data lists." },
      { phase: "04", title: "Ad Matrix Launch", desc: "Deploy creative testing grids to find winning combinations." },
      { phase: "05", title: "Budget Scaling", desc: "Shift budgets to high-performing creative variables." },
      { phase: "06", title: "Creative Refresh", desc: "Deploy new hooks weekly to prevent ad fatigue." },
    ],
    techStack: ["Meta Ads Manager", "Meta Pixel API", "AWS Gateway", "Google Tag Manager", "Figma", "After Effects"],
    caseStudy: {
      client: "Solely Fit Apparel",
      challenge: "Ad account performance dropped after iOS 14 updates, increasing CAC.",
      solution: "Deployed server-side CAPI tracking and launched high-volume UGC video testing.",
      metric: "4.2x ROAS",
      label: "Return on ad spend achieved",
    },
    faqs: [
      { q: "Why do we need a Conversions API (CAPI)?", a: "Standard browser pixels are blocked by ad-blockers and privacy features. CAPI routes data directly from your server to Meta for accurate attribution." },
      { q: "Who creates the ad videos?", a: "Our creative team handles video editing, scripting, and visual design assets." },
      { q: "What is a creative testing matrix?", a: "It is a methodology where we test specific creative angles (hooks, angles, visual styles) to locate top performers." },
      { q: "What is the minimum monthly spend?", a: "We recommend a minimum starting ad budget of $3,000/month to ensure the algorithm has enough data to optimize." },
    ],
  },
};

export default function ServicePage() {
  const router = useRouter();
  const params = useParams();
  const slug = params?.service as string;

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Form states
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "Less than $1,000",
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
  });
  const [selectedDay, setSelectedDay] = useState<number | null>(16);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const service = SERVICE_DATABASE[slug] || SERVICE_DATABASE["ai-automation"];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!formState.name.trim() || !formState.email.trim() || !formState.phone.trim()) {
      setFormError("Name, Email, and Phone Number are required.");
      return;
    }

    setIsSubmittingForm(true);

    const leadData = {
      ...formState,
      service: service.name,
    };

    // Store lead
    storeLeadLocally("contact", leadData);

    setTimeout(() => {
      setFormSubmitted(true);
      setIsSubmittingForm(false);

      const whatsappMsg = buildContactMessage(leadData);
      redirectToWhatsApp(whatsappMsg);
    }, 1200);
  };

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError("");

    if (!bookingState.name.trim() || !bookingState.phone.trim() || !bookingState.email.trim() || !selectedDay || !selectedTime) {
      setBookingError("All fields, date, and time are required.");
      return;
    }

    setIsSubmittingBooking(true);

    const fullBookingData = {
      ...bookingState,
      service: service.name,
      date: `August ${selectedDay}, 2026`,
      time: selectedTime,
    };

    // Store lead
    storeLeadLocally("appointment", fullBookingData);

    setTimeout(() => {
      setBookingConfirmed(true);
      setIsSubmittingBooking(false);

      const whatsappMsg = buildAppointmentMessage(fullBookingData);
      redirectToWhatsApp(whatsappMsg);
    }, 1200);
  };

  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const timeSlots = ["09:00 AM", "11:00 AM", "01:30 PM", "03:00 PM", "04:30 PM"];

  return (
    <div className="min-h-screen bg-black text-white relative font-sans overflow-x-hidden">
      {/* Background glow grids */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-cyan-950/20 to-transparent pointer-events-none -z-10"></div>
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-slow"></div>

      {/* Floating Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 border border-cyan-400 rotate-45 rounded-sm"></div>
              <div className="absolute inset-0 border border-purple-500 -rotate-45 rounded-sm"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
            <span className="text-xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-purple-400">
              INTELLIPRO
            </span>
          </Link>
          <Link
            href="/#services"
            className="text-xs font-semibold uppercase tracking-wider text-white/50 hover:text-white flex items-center gap-2 border border-white/5 px-4 py-2 rounded-full hover:bg-white/5 transition-all duration-300"
          >
            &larr; Back to Ecosystem
          </Link>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section className="relative pt-44 pb-20 px-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass-panel border border-white/10 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-6">
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
          <span>IntelliPro Node</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-cyan-50 to-cyan-300">
          {service.name}
        </h1>
        <p className="text-xl md:text-2xl text-cyan-300 font-medium tracking-wide mb-6 uppercase text-glow-cyan">
          {service.tagline}
        </p>
        <p className="text-white/60 text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto mb-10">
          {service.overview}
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="#inquire"
            className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-cyan-400 hover:text-black transition-all duration-300 flex items-center gap-2 group hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]"
          >
            Deploy Node
            <svg className="w-4 h-4 transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </section>

      {/* 2. BENEFITS SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase mb-3">Key Output</h2>
          <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight">Direct Architectural Benefits</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.benefits.map((benefit: any, idx: number) => (
            <div key={idx} className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between hover:border-cyan-500/20 hover:shadow-[0_0_20px_rgba(6,182,212,0.05)] transition-all duration-300">
              <div>
                <span className="block text-2xl font-extrabold text-white text-glow-cyan font-mono mb-4">{benefit.metric}</span>
                <h4 className="text-white font-bold text-base mb-2">{benefit.title}</h4>
              </div>
              <p className="text-white/40 text-xs font-light leading-relaxed mt-2">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PROCESS TIMELINE */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase mb-3">Roadmap</h2>
          <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight">Delivery Roadmap</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 relative">
          {service.process.map((step: any, idx: number) => (
            <div key={idx} className="p-5 rounded-xl glass-panel border border-white/5 text-left flex flex-col justify-between group hover:border-white/10">
              <span className="text-xs font-bold text-cyan-400 font-mono">PHASE {step.phase}</span>
              <h4 className="text-white font-bold text-sm mt-3 mb-2">{step.title}</h4>
              <p className="text-white/40 text-[11px] font-light leading-relaxed mt-2">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TECHNOLOGIES GRID */}
      <section className="py-20 px-6 max-w-5xl mx-auto text-center">
        <h3 className="text-lg font-bold uppercase tracking-widest text-white/50 mb-10">Integration Ecosystem Stack</h3>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {service.techStack.map((tech: string, idx: number) => (
            <span key={idx} className="px-5 py-2.5 rounded-full border border-white/8 bg-white/5 text-white/80 font-medium text-xs tracking-wide">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* 5. CASE STUDY BOX */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-white/6 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/5 rounded-full blur-3xl"></div>
          
          <div className="lg:col-span-8 text-left">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Case Study Highlight</span>
            <h4 className="text-white font-bold text-xl sm:text-2xl mt-3 mb-4">{service.caseStudy.client}</h4>
            <p className="text-white/50 text-sm font-light leading-relaxed mb-6">
              <strong className="text-white/80 font-medium">The Obstacle:</strong> {service.caseStudy.challenge}
            </p>
            <p className="text-white/50 text-sm font-light leading-relaxed">
              <strong className="text-white/80 font-medium">The Resolution:</strong> {service.caseStudy.solution}
            </p>
          </div>
          
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/5 pt-6 lg:pt-0 lg:pl-10 text-left">
            <span className="block text-4xl sm:text-5xl font-extrabold text-white text-glow-cyan font-mono mb-2">
              {service.caseStudy.metric}
            </span>
            <span className="text-xs text-white/40 uppercase tracking-wide">
              {service.caseStudy.label}
            </span>
          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="py-20 px-6 max-w-3xl mx-auto text-left">
        <div className="text-center mb-12">
          <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase mb-3">FAQ</h2>
          <h3 className="text-2xl md:text-3xl font-extrabold">Service FAQ</h3>
        </div>
        <div className="space-y-4">
          {service.faqs.map((faq: any, idx: number) => {
            const isOpen = activeFaq === idx;
            return (
              <div key={idx} className="rounded-xl border border-white/5 overflow-hidden">
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-5 flex items-center justify-between text-left bg-white/2 hover:bg-white/4 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-white/95">{faq.q}</span>
                  <svg className={`w-4 h-4 text-cyan-400 transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-[300px] border-t border-white/5 p-5" : "max-h-0 overflow-hidden"}`}>
                  <p className="text-white/55 text-xs sm:text-sm font-light leading-relaxed">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. CONTACT & INQUIRY FORM (ID: INQUIRE) */}
      <section id="inquire" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-purple-400">
            Connect Node Pipeline
          </h3>
          <p className="text-white/40 text-xs sm:text-sm mt-3">Ready to deploy? Get in touch with us here.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Inquiry form */}
          <div className="lg:col-span-6">
            <div className="p-8 rounded-2xl glass-panel border border-white/5 text-left relative min-h-[460px]">
              <h4 className="text-base font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 glow-primary"></span>
                Inquire Node
              </h4>

              {isSubmittingForm && (
                <div className="absolute inset-0 bg-black/85 rounded-2xl flex flex-col items-center justify-center p-6 text-center z-10">
                  <span className="w-8 h-8 border-3 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin mb-4" />
                  <p className="text-white text-sm font-semibold">Redirecting you to WhatsApp...</p>
                </div>
              )}
              
              {formSubmitted ? (
                <div className="py-12 text-center">
                  <div className="w-12 h-12 bg-cyan-500/10 text-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-cyan-500/25">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h5 className="text-white font-bold mb-1">Transmission Completed</h5>
                  <p className="text-white/40 text-xs mb-4">Redirection initialized.</p>
                  <a
                    href={`https://api.whatsapp.com/send?phone=${PRIMARY_WA_NUMBER}&text=${encodeURIComponent(
                      buildContactMessage({
                        ...formState,
                        service: service.name,
                      })
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-lg transition-all"
                  >
                    Open Chat Directly
                  </a>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {formError && (
                    <div className="p-3 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 text-xs">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-xs focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-xs focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-xs focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1.5">Company Name (Optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. Acme Corp"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-xs focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1.5">Project Budget (Optional)</label>
                    <select
                      value={formState.budget}
                      onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                      className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-4 py-2.5 text-white/80 text-xs focus:outline-none focus:border-cyan-400"
                    >
                      <option value="Less than $1,000">Less than $1,000</option>
                      <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                      <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                      <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                      <option value="$10,000+">$10,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1.5">Specific inquiry details *</label>
                    <textarea
                      rows={3}
                      required
                      placeholder={`Describe requirements for ${service.name}...`}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-xs focus:outline-none focus:border-cyan-400 resize-none"
                    ></textarea>
                  </div>

                  <button type="submit" className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all">
                    Open Chat &amp; Discuss Project
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Booking Widget */}
          <div className="lg:col-span-6">
            <div className="p-8 rounded-2xl glass-panel border border-white/5 text-left flex flex-col justify-between relative min-h-[460px]">
              {isSubmittingBooking && (
                <div className="absolute inset-0 bg-black/85 rounded-2xl flex flex-col items-center justify-center p-6 text-center z-10">
                  <span className="w-8 h-8 border-3 border-purple-400/30 border-t-purple-400 rounded-full animate-spin mb-4" />
                  <p className="text-white text-sm font-semibold">Redirecting you to WhatsApp...</p>
                </div>
              )}

              <div>
                <h4 className="text-base font-bold text-white mb-1 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-400 glow-secondary animate-pulse"></span>
                  Book Audit Session
                </h4>
                <p className="text-white/40 text-[11px] font-light mb-6">Select a slot on the calendar grid.</p>

                {bookingConfirmed ? (
                  <div className="py-12 text-center">
                    <div className="w-12 h-12 bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-500/25">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h5 className="text-white font-bold mb-1">Booking Transmitted</h5>
                    <p className="text-white/40 text-xs mb-4">August {selectedDay} @ {selectedTime}</p>
                    <a
                      href={`https://api.whatsapp.com/send?phone=${PRIMARY_WA_NUMBER}&text=${encodeURIComponent(
                        buildAppointmentMessage({
                          ...bookingState,
                          service: service.name,
                          date: `August ${selectedDay}, 2026`,
                          time: selectedTime || "",
                        })
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white font-bold text-xs rounded-lg transition-all"
                    >
                      Open Chat Directly
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleBookSession} className="space-y-4">
                    {bookingError && (
                      <div className="p-3 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 text-xs">
                        {bookingError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[9px] font-bold text-white/50 uppercase tracking-widest mb-1">Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Name"
                          value={bookingState.name}
                          onChange={(e) => setBookingState({ ...bookingState, name: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-white/50 uppercase tracking-widest mb-1">Phone *</label>
                        <input
                          type="tel"
                          required
                          placeholder="Phone"
                          value={bookingState.phone}
                          onChange={(e) => setBookingState({ ...bookingState, phone: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-white/50 uppercase tracking-widest mb-1">Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="Email"
                          value={bookingState.email}
                          onChange={(e) => setBookingState({ ...bookingState, email: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-400"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-2">Select Day</span>
                      <div className="grid grid-cols-7 gap-1">
                        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                          <div key={i} className="text-center text-[9px] font-bold text-white/30">{d}</div>
                        ))}
                        {daysInMonth.map((day) => {
                          const isWeekend = day % 7 === 1 || day % 7 === 2;
                          const isSelected = selectedDay === day;
                          return (
                            <button
                              key={day}
                              type="button"
                              disabled={isWeekend}
                              onClick={() => setSelectedDay(day)}
                              className={`w-full aspect-square rounded text-[10px] font-semibold ${
                                isWeekend
                                  ? "text-white/10 cursor-not-allowed"
                                  : isSelected
                                  ? "bg-cyan-500 text-black font-extrabold"
                                  : "text-white/70 hover:bg-white/5"
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-2">Select Slot</span>
                      <div className="flex flex-wrap gap-1">
                        {timeSlots.map((time) => {
                          const isSelected = selectedTime === time;
                          return (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setSelectedTime(time)}
                              className={`px-3 py-1.5 text-[10px] font-medium rounded border ${
                                isSelected
                                  ? "bg-purple-500 border-purple-500 text-white"
                                  : "bg-white/5 border-white/5 text-white/70 hover:bg-white/10"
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
                      className={`w-full py-3 mt-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                        selectedDay && selectedTime
                          ? "bg-white text-black hover:bg-purple-400 hover:text-white"
                          : "bg-white/10 text-white/20 cursor-not-allowed"
                      }`}
                    >
                      Confirm &amp; Book Session
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
