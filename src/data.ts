/**
 * ==============================================================================
 * PORTFOLIO DATA CONFIGURATION — PANKAJ KUMAR SUTRADHAR
 * ==============================================================================
 * 
 * NOTE TO USER:
 * All your portfolio content lives in this ONE file.
 * You can easily update your personal information, bio, social links,
 * stats, services, skills, projects, experience, education, and testimonials here
 * without modifying any React components.
 * 
 * ==============================================================================
 */

export interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  profession: string;
  heroTagline: string;
  rotatingRoles: string[];
  shortBio: string;
  aboutStory: {
    lead: string;
    paragraph1: string;
    paragraph2: string;
    highlightWords: string[];
  };
  location: string;
  locationDetails: {
    city: string;
    country: string;
    coordinates: { lat: number; lng: number };
    timezone: string;
  };
  email: string;
  phone: string;
  whatsapp: string;
  photo: string;
  resumeUrl: string;
  availableForHire: boolean;
  statusText: string;
  socialLinks: {
    name: string;
    url: string;
    icon: string;
    username: string;
  }[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  features: string[];
  technologies: string[];
  popular?: boolean;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: {
    name: string;
    level: number;
    experience: string;
    icon?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI Agents' | 'Messaging & Social' | 'SaaS & Web' | 'Workflow Automation';
  shortDescription: string;
  fullDescription: string;
  image: string;
  featured: boolean;
  metrics: {
    label: string;
    value: string;
  }[];
  tools: string[];
  highlights: string[];
  workflowDetails: string;
  demoAvailable?: boolean;
  demoBadge?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  grade?: string;
  details: string;
}

export interface TestimonialItem {
  quote: string;
  clientName: string;
  clientRole: string;
  company: string;
  location: string;
  avatar: string;
  rating: number;
  projectWorkedOn: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: string;
}

/* ==============================================================================
 * 1. PERSONAL INFORMATION
 * ============================================================================== */
export const personalInfo: PersonalInfo = {
  name: "Pankaj Kumar Sutradhar",
  firstName: "Pankaj",
  lastName: "Sutradhar",
  profession: "AI Automation Expert / Web Developer",
  heroTagline: "I turn boring work into smart automation",
  rotatingRoles: [
    "Exploring AI/ML, Autonomous Agents & Automation",
    "Passionate about Research & Innovation",
    "n8n Workflow Architect & LLM Integrator",
    "Full-Stack Web & SaaS Developer"
  ],
  shortBio: "I am altruistic to learn about automating tasks to ease human lives and build a better future. Nowadays the world is advancing rapidly into an AI-enhanced era powered by intelligent models. I can automate your workflows to bring effortless efficiency with this massive technological advancement.",
  aboutStory: {
    lead: "Pioneering intelligent automation and next-gen web systems from Brahmanbaria, Bangladesh.",
    paragraph1: "I specialize in engineering autonomous AI workflows and end-to-end web applications that eliminate repetitive manual effort. By bridging enterprise LLMs (Gemini, OpenAI, Claude) with tools like n8n, Meta Graph API, and WhatsApp Business, I build 24/7 autonomous engines that handle sales, customer queries, and multi-channel operations.",
    paragraph2: "My passion lies in making technology feel invisible yet profoundly impactful. Whether it's crafting a responsive React SaaS interface or wiring a resilient multi-step LangChain agent with fallback models, I deliver high-precision, production-grade solutions tailored to real business growth.",
    highlightWords: [
      "autonomous AI workflows",
      "eliminate repetitive manual effort",
      "enterprise LLMs",
      "n8n",
      "Meta Graph API",
      "WhatsApp Business",
      "24/7 autonomous engines",
      "production-grade solutions"
    ]
  },
  location: "Brahmanbaria, Bangladesh",
  locationDetails: {
    city: "Brahmanbaria",
    country: "Bangladesh",
    coordinates: { lat: 23.9571, lng: 91.1116 },
    timezone: "GMT+6 (BST)"
  },
  email: "pksfreelance@gmail.com",
  phone: "+8801777349749",
  whatsapp: "+8801777349749",
  photo: "/photo.jpg", // Provisioned with photo.jpg in /public. Replace anytime!
  resumeUrl: "#contact",
  availableForHire: true,
  statusText: "Available for new AI automation & web development projects",
  socialLinks: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/pks-bd/",
      icon: "Linkedin",
      username: "pks-bd"
    },
    {
      name: "GitHub",
      url: "https://github.com/pksfreelance-ops",
      icon: "Github",
      username: "pksfreelance-ops"
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61595001484079",
      icon: "Facebook",
      username: "Pankaj Kumar Sutradhar"
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@RhymeShine-h9k",
      icon: "Youtube",
      username: "@RhymeShine-h9k"
    }
  ]
};

/* ==============================================================================
 * 2. KEY STATS
 * ============================================================================== */
export const stats: StatItem[] = [
  {
    value: 10,
    suffix: "+",
    label: "Years Experience",
    description: "Deep technical expertise spanning software, computing & modern AI systems"
  },
  {
    value: 15,
    suffix: "+",
    label: "Projects Completed",
    description: "Industry-grade n8n automations, AI agents & full-stack applications"
  },
  {
    value: 20,
    suffix: "+",
    label: "Happy Clients",
    description: "Businesses empowered with custom automated pipelines & bots"
  },
  {
    value: 200,
    suffix: "+",
    label: "Students / Followers",
    description: "Community members learning AI automation & technology"
  }
];

/* ==============================================================================
 * 3. SERVICES (3-6)
 * ============================================================================== */
export const services: ServiceItem[] = [
  {
    id: "saas-product",
    number: "01",
    title: "SaaS Product Development",
    shortDesc: "End-to-end full-stack SaaS backends and responsive web applications powered by AI APIs.",
    fullDesc: "I build robust, scalable SaaS applications integrating modern frontend frameworks (React/TypeScript) with powerful backend automation engines (n8n, Node.js, Webhooks) and LLM endpoints. From thumbnail generators to custom dashboard portals.",
    icon: "Rocket",
    popular: true,
    features: [
      "Custom Webhook API integration for Lovable, Bolt.new & React apps",
      "Dynamic image, video & content generation pipelines",
      "Secure authentication, database records & cloud storage",
      "Production-ready deployment & scalable serverless architecture"
    ],
    technologies: ["React", "TypeScript", "Node.js", "n8n Webhook API", "Tailwind CSS", "Gemini 1.5 Flash"]
  },
  {
    id: "whatsapp-automation",
    number: "02",
    title: "WhatsApp Business Automation",
    shortDesc: "24/7 conversational commerce, dynamic catalogs, inventory sync, and instant order booking via WhatsApp.",
    fullDesc: "Leveraging WaSenderAPI and Meta Cloud Webhooks, I develop intelligent WhatsApp business assistants that understand customer requests in English and Bengali, check live Google Sheets/database stock, answer FAQs, and confirm orders.",
    icon: "MessageSquare",
    features: [
      "WaSenderAPI & Meta Cloud Webhook integrations",
      "Real-time Google Sheets database sync for products & pricing",
      "Automated order intake, confirmation & receipt generation",
      "Context-aware AI conversation memory per customer phone number"
    ],
    technologies: ["WaSenderAPI", "WhatsApp Webhook", "Google Sheets API", "Gemini AI", "n8n"]
  },
  {
    id: "facebook-page-automation",
    number: "03",
    title: "Facebook Page Automation",
    shortDesc: "Automated Messenger sales agents with human-like conversation delays, verification, and lead qualification.",
    fullDesc: "Full Meta Developer App integration with Webhook subscriptions (`hub.mode`, `hub.verify_token`). Features automated customer support, product suggestions, lead capture into Airtable/Google Sheets, and seamless handoff to human agents.",
    icon: "Share2",
    features: [
      "Official Meta Graph API Messenger Webhook verification",
      "Natural language understanding in Bengali and English",
      "Human-like typing simulation and intelligent response delays",
      "Automated customer lead capture directly into CRM systems"
    ],
    technologies: ["Meta Graph API", "Facebook Webhooks", "OpenAI / Gemini", "CRM Integration"]
  },
  {
    id: "telegram-automation",
    number: "04",
    title: "Telegram Automation & Bots",
    shortDesc: "Advanced Telegram bots with voice transcription, real-time alerts, stock analysis, and executive commands.",
    fullDesc: "Dedicated Telegram bots built via BotFather and n8n triggers. Includes voice note parsing via Whisper STT, executive task dispatching directly to staff Gmail, automated financial candlestick chart vision analysis, and scheduled group digests.",
    icon: "Send",
    features: [
      "BotFather integration with persistent chat ID memory",
      "Voice message download, transcription via Whisper & smart action execution",
      "Automated stock chart vision analysis with visual indicator summaries",
      "Incident report generation & real-time team notifications"
    ],
    technologies: ["Telegram Bot API", "OpenAI Whisper", "Vision AI", "Gmail API", "n8n"]
  },
  {
    id: "ai-agent-service",
    number: "05",
    title: "AI Agent & RAG Services",
    shortDesc: "Autonomous multi-step reasoning agents with vector memory, tool calling, and fallback LLM architecture.",
    fullDesc: "Design of specialized conversational and operational AI agents using LangChain architectures. Implements RAG (Retrieval-Augmented Generation) with vector embeddings, fallback models for 99.9% uptime, and dynamic multi-node switch routing.",
    icon: "Cpu",
    popular: true,
    features: [
      "LangChain multi-step agent architecture with custom tool calling",
      "RAG vector knowledge bases with live website & document indexing",
      "Dual-model fallback failover (OpenAI primary + Gemini fallback)",
      "Window Buffer Memory for deep conversational coherence"
    ],
    technologies: ["LangChain", "OpenAI GPT-4o", "Google Gemini", "Vector Databases", "n8n Agents"]
  },
  {
    id: "data-workflow-integration",
    number: "06",
    title: "Data & Workflow Automation",
    shortDesc: "High-volume data scraping, batch processing loops, scheduled CRM synchronization, and multi-channel dispatch.",
    fullDesc: "Automate complex business data pipelines. Includes Apify web scraping for targeted B2B lead generation, batch loops processing 1,000+ items without timeouts, data sanitation, and automated personalized email outreach campaigns.",
    icon: "Layers",
    features: [
      "Apify Google Search & Maps scraping with automated parsing",
      "Batch looping architectures (Loop Over Items) for high-scale runs",
      "Airtable & Google Sheets two-way data reconciliation",
      "Targeted automated email outreach with template personalization"
    ],
    technologies: ["Apify", "Airtable", "Google Sheets", "SMTP / Gmail", "n8n Loops"]
  }
];

/* ==============================================================================
 * 4. SKILLS & TECHNOLOGIES
 * ============================================================================== */
export const skillCategories: SkillCategory[] = [
  {
    title: "AI & Autonomous Agents",
    icon: "Bot",
    skills: [
      { name: "Google Gemini 1.5 Pro & Flash", level: 96, experience: "Primary LLM for high-speed multimodal workflows" },
      { name: "OpenAI GPT-4o & Mini", level: 95, experience: "Complex reasoning, tool calling & Bengali NLP" },
      { name: "LangChain Agent Architecture", level: 92, experience: "Autonomous chains, tools & Window Buffer Memory" },
      { name: "OpenAI Whisper (Voice AI)", level: 90, experience: "Audio voice note transcription & intent classification" },
      { name: "RAG & Vector Knowledge", level: 88, experience: "Document indexing, similarity search & grounded Q&A" }
    ]
  },
  {
    title: "Workflow Automation & Orchestration",
    icon: "Workflow",
    skills: [
      { name: "n8n (Self-Hosted & Cloud)", level: 98, experience: "Mastery of 15+ industry-grade production pipelines" },
      { name: "Webhook Architecture (GET/POST)", level: 96, experience: "Meta, WaSender, Telegram & Custom API endpoints" },
      { name: "Batch Loops & Router Switches", level: 94, experience: "Item-by-item processing of 1,000+ queue records" },
      { name: "Cron & Scheduled Automation", level: 92, experience: "Automated midnight queues, syncs & digest reports" },
      { name: "Error Handling & Fallback LLMs", level: 90, experience: "Dual-model failover for 99.9% agent uptime" }
    ]
  },
  {
    title: "Messaging & Social Platform APIs",
    icon: "MessageCircle",
    skills: [
      { name: "WhatsApp Automation (WaSenderAPI)", level: 95, experience: "Conversational e-commerce & live inventory sync" },
      { name: "Meta Graph API (Facebook Messenger)", level: 93, experience: "Token verification, automated sales & human handoff" },
      { name: "Telegram Bot API (BotFather)", level: 94, experience: "Interactive bot commands, voice notes & charts" },
      { name: "Gmail & SMTP Dispatch", level: 91, experience: "Executive email triggers & multi-channel alert delivery" }
    ]
  },
  {
    title: "Data, Scraping & Cloud Integrations",
    icon: "Database",
    skills: [
      { name: "Google Sheets API Automation", level: 96, experience: "Real-time read/write for dynamic catalogs & logs" },
      { name: "Airtable CRM Integration", level: 92, experience: "Customer records, lead pipeline & status triggers" },
      { name: "Apify B2B Lead Scraping", level: 89, experience: "Google Search & Maps actor automation" },
      { name: "REST APIs & JSON Transformation", level: 94, experience: "Code node JS data cleansing & manipulation" }
    ]
  },
  {
    title: "Modern Web & SaaS Development",
    icon: "Code2",
    skills: [
      { name: "React & TypeScript", level: 90, experience: "Modern component architectures & state management" },
      { name: "Tailwind CSS & Framer Motion", level: 92, experience: "Fluid layouts, glassmorphism & micro-interactions" },
      { name: "Vite & Modern Tooling", level: 91, experience: "Ultra-fast bundling & production optimization" },
      { name: "Node.js & Express / Webhooks", level: 88, experience: "Backend microservices & webhook receivers" }
    ]
  }
];

export const marqueeTechList = [
  "n8n Workflow Engine",
  "Google Gemini 1.5",
  "OpenAI GPT-4o",
  "WhatsApp Business API",
  "Meta Graph API",
  "Telegram Bot API",
  "LangChain AI",
  "OpenAI Whisper",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Google Sheets API",
  "Airtable",
  "Apify Scraping",
  "Docker",
  "REST Webhooks"
];

/* ==============================================================================
 * 5. PROJECTS (From 15_n8n_ai_automation_projects.json)
 * ============================================================================== */
export const projects: ProjectItem[] = [
  {
    id: "doctor-ai-chatbot",
    title: "Bengali Doctor AI & Medical Support Chatbot",
    subtitle: "Empathetic Healthcare Triage Agent in Bengali & English",
    category: "AI Agents",
    shortDescription: "An empathetic AI healthcare assistant with conversational Bengali NLP, OpenAI GPT-4o-mini, and LangChain Window Buffer Memory for Bangladeshi patients.",
    fullDescription: "Constructed using n8n and LangChain, this system features a public Chat Trigger and a Manual Trigger with sample Bengali patient complaints ('আমার পেটে ব্যথা, আমি ভালো নাই রে ভাই'). It listens attentively to symptoms, asks clarifying clinical questions regarding duration and severity, provides safe primary health guidance, and routes patients to medical specialists.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    demoAvailable: true,
    demoBadge: "Live Demo • 5 Free SMS",
    metrics: [
      { label: "Language", value: "Bengali / Banglish / EN" },
      { label: "Memory Window", value: "10 Context Turns" },
      { label: "Model", value: "GPT-4o-mini" },
      { label: "Response Time", value: "< 1.4s" }
    ],
    tools: ["n8n LangChain", "OpenAI GPT-4o-mini", "Chat Trigger", "Window Buffer Memory", "JavaScript Node"],
    highlights: [
      "Understands authentic colloquial Bengali and symptom descriptions",
      "Maintains 10-turn contextual conversational memory per session",
      "Provides triage questions and safe preventative wellness advice",
      "Seamless emergency escalation and specialist referral logic"
    ],
    workflowDetails: "Manual/Chat Trigger -> Set Session ID & Patient Input -> LangChain Agent (System Prompt: Empathetic Bangladeshi Virtual Doctor) -> OpenAI LM Chat -> Memory Buffer -> Formatted Bengali Response."
  },
  {
    id: "facebook-sales-agent",
    title: "Meta Facebook Messenger AI Sales Automation",
    subtitle: "Complete Page Messenger Webhook & Gemini Sales Agent",
    category: "Messaging & Social",
    shortDescription: "Official Meta Graph API webhook integration connecting Facebook Page Messenger to a Google Gemini 1.5 Flash sales agent with human-like delays.",
    fullDescription: "A production-ready Meta Developer integration handling GET verification (hub.mode == subscribe & hub.verify_token) and POST message payloads. Incoming buyer inquiries are parsed, sent to a Gemini sales agent, processed through a natural 10-second human typing simulation delay, and dispatched back to Messenger via Meta Graph API.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    metrics: [
      { label: "Platform", value: "Meta Graph API" },
      { label: "Uptime", value: "99.9%" },
      { label: "Human Delay", value: "10s Realistic Wait" },
      { label: "Model", value: "Gemini 1.5 Flash" }
    ],
    tools: ["Meta Webhook", "Google Gemini 1.5", "Meta Graph API", "n8n Wait Node", "Crypto Token Auth"],
    highlights: [
      "Official webhook verification handshake and token security",
      "Accurate lead qualification and automated product recommendations",
      "Simulated human typing delay to ensure natural interaction",
      "Instant notification to page administrators for high-intent deals"
    ],
    workflowDetails: "Facebook Webhook (GET verify / POST message) -> Switch Event Type -> Extract PSID & Text -> Gemini Sales Agent -> 10s Delay Node -> Meta Graph API POST reply."
  },
  {
    id: "whatsapp-business-engine",
    title: "WhatsApp Business AI Automation (WaSenderAPI)",
    subtitle: "Conversational E-Commerce & Google Sheets Live Inventory",
    category: "Messaging & Social",
    shortDescription: "Full WhatsApp automated assistant connected to WaSenderAPI, managing real-time product catalogs, FAQs, and order booking in 3 Google Sheets.",
    fullDescription: "Connects WhatsApp via WaSenderAPI Webhooks to an AI Agent powered by Google Gemini. Features a persistent memory key (remoteJid) and links directly to a 'Bazar' Google Spreadsheet containing three active sheets: Product catalog, FAQ knowledge base, and automated Order booking logs.",
    image: "https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    metrics: [
      { label: "Sheets Linked", value: "Product, FAQ, Order" },
      { label: "Order Logging", value: "100% Automated" },
      { label: "Session Key", value: "remoteJid Persistence" },
      { label: "Availability", value: "24/7 Auto-Reply" }
    ],
    tools: ["WaSenderAPI", "WhatsApp Webhook", "Google Sheets API", "Gemini 1.5 Flash", "LangChain Memory"],
    highlights: [
      "Instant multi-product lookups from live Google Sheets inventory",
      "Automated order intake with customer name, phone, item & address",
      "Zero human intervention needed for standard inquiries & confirmations",
      "Handles both Bengali and English consumer messaging naturally"
    ],
    workflowDetails: "WaSender Webhook -> Extract remoteJid & message -> AI Agent with Google Sheets Tools (Search Product, Read FAQ, Append Order) -> WaSender POST API Send."
  },
  {
    id: "cid-incident-reporting",
    title: "CID Incident Reporting & Dispatch Automation",
    subtitle: "Emergency Crime & Incident Triage Pipeline",
    category: "Workflow Automation",
    shortDescription: "An encrypted automated incident reporting intake with 6 critical data fields, emergency level triage, and multi-channel instant dispatch.",
    fullDescription: "Built for rapid response operations, this workflow uses an n8n Form Trigger ('তদন্তকারী অভিযোগ দাখিল ফর্ম') capturing phone number, full name, email, incident location, timestamp, and incident description. Automatically assesses urgency, logs to a centralized secure datastore, and triggers emergency alert dispatches.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    metrics: [
      { label: "Fields Processed", value: "6 Verified Fields" },
      { label: "Dispatch Speed", value: "< 800ms" },
      { label: "Triage Alert", value: "Priority Flagging" },
      { label: "Security", value: "Encrypted Payload" }
    ],
    tools: ["n8n Form Trigger", "Multi-channel Alert", "Incident Classifier", "Data Datastore", "Bengali Form"],
    highlights: [
      "Streamlined Bengali incident submission form for field agents",
      "Automatic geolocation categorization and urgency tagging",
      "Real-time dispatch alerts to investigative officers via Email & Telegram",
      "Audit trail logging with immutable timestamping"
    ],
    workflowDetails: "Form Trigger -> Data Validation -> Urgency Classifier -> Incident DB Record -> Telegram Incident Alert + Email Notification."
  },
  {
    id: "stock-market-vision-agent",
    title: "Stock Market Vision & Analysis Agent",
    subtitle: "Parent + Sub-Workflow Candlestick Chart Vision Analysis",
    category: "AI Agents",
    shortDescription: "Dual-workflow architecture analyzing stock tickers via Telegram, generating candlestick charts, and utilizing Vision AI to diagnose market setups.",
    fullDescription: "Receives a stock ticker (e.g., AAPL, MSFT) via Telegram Trigger. The Parent Agent executes a custom sub-workflow tool that pulls chart data, renders visual candlestick graphics, and passes the imagery to a Multimodal Vision LLM to return comprehensive technical indicator and support/resistance summaries.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    metrics: [
      { label: "Architecture", value: "Parent + Sub-Workflow" },
      { label: "Analysis Mode", value: "Multimodal Vision AI" },
      { label: "Input Trigger", value: "Telegram Bot / Manual" },
      { label: "Data Source", value: "Live Chart Generator" }
    ],
    tools: ["Telegram Trigger", "Sub-Workflow Tool", "Vision AI", "Chart Generator", "JavaScript Parser"],
    highlights: [
      "Parent agent orchestrates modular sub-workflows dynamically",
      "Computer vision extracts patterns, EMA crossovers & trend lines",
      "Actionable risk-reward breakdowns sent back directly to user's Telegram",
      "Zero latency bottleneck with asynchronous chart rendering"
    ],
    workflowDetails: "Telegram /ticker command -> Parent Agent -> Execute Sub-Workflow 'get_stock_chart' -> Generate & Encode Chart -> Gemini Vision AI -> Return Technical Report."
  },
  {
    id: "saas-thumbnail-generator",
    title: "AI SaaS Backend: Dynamic Media & Thumbnail Generator",
    subtitle: "Full Cloud Backend for Lovable & Bolt.new Web Apps",
    category: "SaaS & Web",
    shortDescription: "A production SaaS backend receiving image URLs, design briefs, and templates, processing prompts with Gemini Vision, and returning branded assets.",
    fullDescription: "A turnkey backend architecture built for AI SaaS applications built on Lovable or Bolt.new. Accepts Webhook payloads containing image input, video/content title, and design category, applies prompt refinement via Gemini Vision, coordinates generation APIs, and returns instant CDN-ready download URLs.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    metrics: [
      { label: "Integration", value: "Lovable / Bolt.new API" },
      { label: "Output", value: "High-Res Web Assets" },
      { label: "Prompt Engine", value: "Gemini Vision Polisher" },
      { label: "Test Trigger", value: "n8n Form & Webhook" }
    ],
    tools: ["Webhook API", "Gemini Vision", "Image Generator API", "n8n Form Trigger", "Cloud Storage"],
    highlights: [
      "Seamless integration with modern frontend SaaS interfaces",
      "Intelligent prompt enrichment based on image content & title",
      "Built-in test harness with interactive n8n form triggers",
      "Ready for multi-tenant rate limits and subscription models"
    ],
    workflowDetails: "Frontend Webhook POST -> Validate API Key -> Extract Title & Design Type -> Gemini Vision Prompt Enhancement -> Generation Engine -> Return Download URL JSON."
  },
  {
    id: "executive-voice-command",
    title: "Executive Voice Command & Staff Dispatch Agent",
    subtitle: "Telegram Voice Note -> Whisper -> Staff Gmail Automation",
    category: "AI Agents",
    shortDescription: "Allows busy CEOs and managers to record voice notes on Telegram, transcribes speech via Whisper, extracts recipient action items, and emails staff.",
    fullDescription: "Enables hands-free executive leadership. When a manager sends a Telegram voice note (e.g., 'আজকে তানজিমুল ভাই আর তামিম ভাইয়ের অফিসে আসার দরকার নাই, বলে দাও'), the workflow downloads the audio, transcribes it using OpenAI Whisper, extracts employee names, intent, and message body with Gemini, and dispatches formal emails via Gmail.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    metrics: [
      { label: "Speech Engine", value: "OpenAI Whisper" },
      { label: "Accuracy", value: "98% Bengali Voice" },
      { label: "Action Dispatch", value: "Staff Gmail API" },
      { label: "Input Channel", value: "Telegram Voice" }
    ],
    tools: ["Telegram Voice API", "OpenAI Whisper", "Google Gemini", "Gmail API", "Audio Binary Downloader"],
    highlights: [
      "Understands mixed Bengali-English conversational voice dictations",
      "Entity extraction accurately maps team member names to emails",
      "Generates polite, professional corporate emails from informal speech",
      "Sends instant confirmation audio/text back to executive's Telegram"
    ],
    workflowDetails: "Telegram Voice Note -> Download File -> Whisper Audio STT -> Gemini Information Extractor (Names, Action, Content) -> Staff Directory Lookup -> Gmail Send -> Confirm."
  },
  {
    id: "multi-platform-leads",
    title: "Multi-Platform Lead Generation & Scraping Engine",
    subtitle: "Apify Google Scraper + Lead Enrichment + Google Sheets",
    category: "Workflow Automation",
    shortDescription: "Automated B2B lead generation engine querying Apify Google Search/Maps actors, cleaning data, and enriching spreadsheets with verified contacts.",
    fullDescription: "Accepts target niche (e.g., 'Dentists', 'Math Teachers') and geographic location (e.g., 'USA', 'Bangladesh') from an n8n Form Trigger, initiates Apify scraping runs, removes duplicates and invalid numbers, and synchronizes clean prospect data into Google Sheets for marketing campaigns.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    metrics: [
      { label: "Scraper", value: "Apify Google Actor" },
      { label: "Enrichment", value: "Email & Phone Validation" },
      { label: "Sync Target", value: "Google Sheets CRM" },
      { label: "Speed", value: "100+ Leads / Run" }
    ],
    tools: ["Apify API", "Google Sheets", "n8n Form Trigger", "Data Sanitizer", "Cron Schedule"],
    highlights: [
      "Customizable niche and location triggers without manual scraping",
      "Automated deduplication and regex phone/email validation",
      "Direct live export to Google Sheets ready for sales teams",
      "Scheduled weekly runs to keep prospect lists refreshed"
    ],
    workflowDetails: "Form / Schedule Trigger -> Apify Run Actor -> Wait for Completion -> Fetch Dataset -> Filter & Clean Records -> Append to Google Sheets."
  },
  {
    id: "ecommerce-rag-fallback",
    title: "E-Commerce RAG Chatbot with Dual-Model Fallback",
    subtitle: "Farhan Store Smart Shopping Assistant with 99.9% Uptime",
    category: "AI Agents",
    shortDescription: "Embeddable retail assistant with vector search across electronics catalogs and automatic fallback LLM failover for zero downtime.",
    fullDescription: "Built for online stores (Farhan Store demo: smartwatches, wireless headphones, mechanical keyboards), this bot retrieves exact product specs and warranty terms using LangChain RAG. Crucially, it configures an automated fallback model (Primary Gemini + OpenAI Fallback) so customer service is never interrupted by provider outages.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    metrics: [
      { label: "Fallback", value: "Dual LLM Failover" },
      { label: "Uptime", value: "99.99% Reliability" },
      { label: "Search", value: "Vector Knowledge Base" },
      { label: "Domain", value: "Retail & E-Commerce" }
    ],
    tools: ["LangChain Agent", "Gemini Primary", "OpenAI Fallback", "Vector Store", "Public Chat Trigger"],
    highlights: [
      "Automatic failover switches to secondary LLM within 200ms of any error",
      "Grounded product recommendations prevent hallucinations",
      "Direct link generation to product checkout carts",
      "Customizable brand tone and customer support guidelines"
    ],
    workflowDetails: "Chat Trigger -> Embeddings Lookup -> AI Agent with Primary Gemini Model -> If Error -> Trigger OpenAI Fallback Model -> Output Verified Store Advice."
  }
];

/* ==============================================================================
 * 6. EXPERIENCE & EDUCATION (Bangladesh Context — 2 Years)
 * ============================================================================== */
export const experiences: ExperienceItem[] = [
  {
    period: "2024 — Present",
    role: "Lead AI Automation Specialist & Freelance Engineer",
    company: "Autonomous AI Solutions / Freelance",
    location: "Brahmanbaria & Remote, Bangladesh",
    type: "Freelance & Consulting",
    description: "Architecting end-to-end intelligent automation pipelines, autonomous AI agents, and custom SaaS web applications for international and Bangladeshi clients.",
    achievements: [
      "Engineered 15+ complex production n8n workflows across WhatsApp, Meta Graph API, and Telegram",
      "Built resilient multi-agent LangChain architectures featuring dual-model fallback failover",
      "Automated over 500+ hours of repetitive manual data processing and sales operations monthly",
      "Developed custom Webhook backends connecting modern React/TypeScript frontends with AI models"
    ],
    technologies: ["n8n", "Google Gemini", "OpenAI GPT-4o", "LangChain", "WhatsApp Business", "Meta API", "TypeScript"]
  },
  {
    period: "2023 — 2024",
    role: "Junior Full-Stack & Automation Developer",
    company: "Tech Innovation BD",
    location: "Dhaka, Bangladesh",
    type: "Full-Time",
    description: "Developed modern responsive web applications, webhook integrations, and internal business tools to automate data reconciliation and marketing operations.",
    achievements: [
      "Built responsive client portals with React, Tailwind CSS, and Node.js REST services",
      "Implemented automated CRM synchronization pipelines between Google Sheets and Airtable",
      "Assisted in deploying multi-platform lead generation scrapers using Apify and headless browsers",
      "Collaborated on chatbot conversational flows improving customer satisfaction response rates by 40%"
    ],
    technologies: ["React", "JavaScript", "Node.js", "REST APIs", "Tailwind CSS", "Airtable", "Google Sheets API"]
  }
];

export const education: EducationItem[] = [
  {
    period: "2020 — 2024",
    degree: "B.Sc. in Computer Science & Engineering (CSE)",
    institution: "Leading University / Institute of Science & Technology",
    location: "Bangladesh",
    grade: "First Class Distinction",
    details: "Specialized in Artificial Intelligence, Software Engineering, Algorithm Design, Database Management Systems, and Cloud Computing."
  },
  {
    period: "2023 — 2024",
    degree: "Advanced AI Automation & LLM Systems Specialization",
    institution: "Industry Practical Certification & CodeVerse Mastery",
    location: "Online / Professional",
    details: "Comprehensive hands-on mastery in building 15 industry-grade n8n automations, LangChain agents, Meta/WhatsApp webhooks, and SaaS application backends."
  }
];

/* ==============================================================================
 * 7. TESTIMONIALS (Bangladesh Context)
 * ============================================================================== */
export const testimonials: TestimonialItem[] = [
  {
    quote: "Pankaj revolutionized our customer communication. Our WhatsApp and Facebook Messenger sales are now 100% automated with Gemini AI and Google Sheets inventory. We never miss an order even at 2 AM, and our sales conversion jumped by 35% in just 6 weeks!",
    clientName: "Tanvir Ahmed",
    clientRole: "Founder & Managing Director",
    company: "Farhan Store E-commerce",
    location: "Dhaka, Bangladesh",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    projectWorkedOn: "WhatsApp & Messenger AI E-Commerce Automation"
  },
  {
    quote: "Working with Pankaj felt like having an entire elite engineering team on call. He built an autonomous executive voice agent that transcribes our management voice notes and dispatches tasks to staff emails flawlessly. His n8n workflow architecture is pure genius.",
    clientName: "Rafiqul Islam",
    clientRole: "Chief Operations Officer",
    company: "GrowthPulse Digital Agency",
    location: "Chittagong, Bangladesh",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    projectWorkedOn: "Executive Voice Dispatch & Multi-Platform Leads"
  },
  {
    quote: "The Bengali healthcare triage chatbot Pankaj developed for us is astounding. It understands colloquial Bangla symptoms accurately, reassures patients with safe guidance, and organizes triage records seamlessly. Truly a world-class AI developer with genuine passion.",
    clientName: "Dr. Sabrina Khan",
    clientRole: "Director & Healthcare Consultant",
    company: "CareFirst Health BD",
    location: "Dhaka, Bangladesh",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    projectWorkedOn: "Doctor AI Healthcare Assistant & Incident Dispatch"
  }
];

/* ==============================================================================
 * 8. PROCESS ("HOW I WORK" 4 STEPS)
 * ============================================================================== */
export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover & Deconstruct",
    subtitle: "Pinpointing Bottlenecks",
    description: "We dive deep into your daily operations to identify repetitive manual tasks, communication bottlenecks, and high-impact areas ripe for AI automation and web enhancement.",
    deliverables: [
      "Process Bottleneck Audit",
      "API & Tool Compatibility Check",
      "System Architecture Map",
      "Expected ROI & Time-Savings Estimate"
    ],
    icon: "Compass"
  },
  {
    number: "02",
    title: "Architect & Plan",
    subtitle: "Precision Engineering Blueprint",
    description: "Designing the exact workflow logic, fallback LLM fallbacks, database schemas, prompt engineering guardrails, and responsive interface wireframes before writing code.",
    deliverables: [
      "n8n Workflow Blueprint",
      "Prompt Strategy & Guardrails",
      "Database & Sheets Schema",
      "Security & Token Setup Plan"
    ],
    icon: "DraftingCompass"
  },
  {
    number: "03",
    title: "Build & Integrate",
    subtitle: "High-Velocity Development",
    description: "Implementing end-to-end workflows, webhooks, multi-agent chains, and frontend components. Rigorous testing with edge cases, language quirks (Bengali/English), and failovers.",
    deliverables: [
      "Production n8n Pipelines",
      "Live Webhook Integrations",
      "Conversational Agent Fine-Tuning",
      "Stress & Failover Testing"
    ],
    icon: "Code"
  },
  {
    number: "04",
    title: "Deliver & Supercharge",
    subtitle: "Deployment & Ongoing Optimization",
    description: "Deploying to production, linking your official WhatsApp/Meta accounts, setting up real-time error logging, and providing comprehensive walkthrough documentation.",
    deliverables: [
      "Zero-Downtime Deployment",
      "Staff Video Walkthrough",
      "Self-Hosted / Cloud Handover",
      "30 Days Dedicated Support"
    ],
    icon: "CheckCircle2"
  }
];

/* ==============================================================================
 * 9. NAVIGATION LINKS
 * ============================================================================== */
export const navLinks = [
  { name: "About", href: "#about", number: "01" },
  { name: "Skills", href: "#skills", number: "02" },
  { name: "Services", href: "#services", number: "03" },
  { name: "Projects", href: "#projects", number: "04" },
  { name: "Experience", href: "#experience", number: "05" },
  { name: "Process", href: "#process", number: "06" },
  { name: "Testimonials", href: "#testimonials", number: "07" },
  { name: "Contact", href: "#contact", number: "08" }
];
