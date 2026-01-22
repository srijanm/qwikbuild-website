// ===========================================
// QWIKBUILD CONTENT CONFIGURATION
// ===========================================
// Update this file to replace placeholders with real content
// All media files should be placed in the /public folder

// Type definitions
type MediaType = "image" | "video";

export interface MediaItem {
  src: string;
  type: MediaType;
}

export const SITE_CONFIG = {
  name: "Qwikbuild",
  tagline: "Build ready to use apps in minutes.",
  description: "Includes AI, security, hosting & everything else you need. No coding skills required.",
};

// ===========================================
// HERO SECTION
// ===========================================
export const HERO_CONTENT = {
  headline: "Build ready to use apps in minutes.",
  subtitle: "Includes AI, security, hosting & everything else you need. No coding skills required.",
  stats: {
    users: "10,000+",
    countries: "100+",
    apps: "15,000+",
  },
  qrCode: {
    image: "/images/qr-code.svg",
    title: "Scan to build on WhatsApp",
    subtitle: "Works in 57+ languages",
  },
  cta: {
    primary: "Start Building",
    primaryLink: "/signup",
  },
};

// ===========================================
// HERO CATEGORIES (animated list)
// ===========================================
export const HERO_CATEGORIES = [
  {
    name: "Internal Business Tools",
    media: "/images/projects/business-tool.png", // Can be .png, .jpg, .webp, .mp4, .webm
    mediaType: "image" as MediaType, // "image" | "video"
  },
  {
    name: "Personal Websites",
    media: "/images/projects/personal-website.png",
    mediaType: "image" as MediaType,
  },
  {
    name: "Side Projects",
    media: "/images/projects/side-project.mp4",
    mediaType: "video" as MediaType,
  },
  {
    name: "SAAS Apps for making money",
    media: "/images/projects/saas-app.png",
    mediaType: "image" as MediaType,
  },
  {
    name: "Portfolios for designers & agencies",
    media: "/images/projects/portfolio.mp4",
    mediaType: "video" as MediaType,
  },
];

// ===========================================
// FEATURES SECTION
// ===========================================
export const FEATURES_CONTENT = {
  headline: "Focus on your idea, not coding, deploying or security.",
  subtitle: "Qwikbuild helps you build software you can use in minutes. Not vibe coded slop that frustrates you with security concerns, hosting or API connections.",

  // Main video/image that shows by default
  // Upload your main features video to: /public/videos/features-demo.mp4
  defaultMedia: {
    src: "/videos/features-demo.mp4",
    type: "video" as const,
    poster: "/images/features-poster.png", // Optional poster image
  },
};

export const FEATURES_LIST = [
  {
    id: "websites",
    icon: "🚀",
    title: "Build custom websites & apps",
    description: "Transform your ideas into launch ready websites with built in AI, custom domains & instant deployment.",
    clickable: true,
    mediaItems: [
      { src: "/images/projects/personal-website.png", type: "image" as MediaType },
      { src: "/images/projects/portfolio.mp4", type: "video" as MediaType },
      { src: "/images/projects/agency-website.mp4", type: "video" as MediaType },
      { src: "/images/projects/side-project.mp4", type: "video" as MediaType },
    ],
  },
  {
    id: "business",
    icon: "🔐",
    title: "Build secure business tools",
    description: "Increase business productivity with AI driven, secure custom workflows built in hours, not months.",
    clickable: true,
    mediaItems: [
      { src: "/images/projects/business-tool.png", type: "image" as MediaType },
      { src: "/images/projects/inventory.webp", type: "image" as MediaType },
      { src: "/images/projects/expense-management.webp", type: "image" as MediaType },
      { src: "/images/projects/booking-system.webp", type: "image" as MediaType },
      { src: "/images/projects/project-management.webp", type: "image" as MediaType },
      { src: "/images/projects/process-model.webp", type: "image" as MediaType },
      { src: "/images/projects/saas-app.png", type: "image" as MediaType },
      { src: "/images/projects/saas-app-2.webp", type: "image" as MediaType },
    ],
  },
  {
    id: "human",
    icon: "🤝",
    title: "Human in the loop support",
    description: "Build scalable & secure applications with FDEs who help you architect solutions for your business.",
    clickable: false,
    mediaItems: [],
  },
  {
    id: "global",
    icon: "🌍",
    title: "AI for the world",
    description: "The only builder that works on WhatsApp and understands over 57 languages.",
    clickable: false,
    mediaItems: [],
  },
];

// ===========================================
// INSPIRATION SECTION (Project Showcase)
// ===========================================
export const INSPIRATION_CONTENT = {
  headline: "Build something today.",
  subtitle: "Over 10,000 people are building side hustles, custom business tools or creative projects with Qwikbuild. What are you building?",
};

export const INSPIRATION_PROJECTS = [
  {
    id: 1,
    name: "Inventory Tracker",
    category: "Internal Business Tools",
    description: "A complete inventory management system built in under 2 hours. Tracks stock levels, sends low-stock alerts, and generates reports automatically.",
    media: "/images/projects/inventory.webp",
    mediaType: "image" as MediaType,
    url: "#",
  },
  {
    id: 2,
    name: "Expense Management",
    category: "Internal Business Tools",
    description: "Track and manage business expenses with automated categorization, receipt scanning, and detailed reporting.",
    media: "/images/projects/expense-management.webp",
    mediaType: "image" as MediaType,
    url: "#",
  },
  {
    id: 3,
    name: "Booking System",
    category: "Internal Business Tools",
    description: "Personal booking system for appointments and scheduling. Integrates with calendars and sends automated reminders.",
    media: "/images/projects/booking-system.webp",
    mediaType: "image" as MediaType,
    url: "#",
  },
  {
    id: 4,
    name: "Project Management",
    category: "Internal Business Tools",
    description: "Comprehensive project management app with task tracking, team collaboration, and progress visualization.",
    media: "/images/projects/project-management.webp",
    mediaType: "image" as MediaType,
    url: "#",
  },
  {
    id: 5,
    name: "Process Model Tool",
    category: "Internal Business Tools",
    description: "Visual process modeling tool for documenting and optimizing business workflows.",
    media: "/images/projects/process-model.webp",
    mediaType: "image" as MediaType,
    url: "#",
  },
  {
    id: 6,
    name: "SAAS Dashboard",
    category: "SAAS Apps",
    description: "Beautiful analytics dashboard for SaaS products. Track metrics, user engagement, and revenue in real-time.",
    media: "/images/projects/saas-app-2.webp",
    mediaType: "image" as MediaType,
    url: "#",
  },
  {
    id: 7,
    name: "Agency Portfolio",
    category: "Portfolios",
    description: "Stunning agency portfolio with smooth animations, case studies, and contact form integration.",
    media: "/images/projects/agency-website.mp4",
    mediaType: "video" as MediaType,
    url: "#",
  },
  {
    id: 8,
    name: "Designer Portfolio",
    category: "Portfolios",
    description: "Modern portfolio showcasing design work with interactive galleries and project showcases.",
    media: "/images/projects/portfolio.mp4",
    mediaType: "video" as MediaType,
    url: "#",
  },
  {
    id: 9,
    name: "Side Project App",
    category: "Side Projects",
    description: "A weekend project turned into a full product. Built quickly and iterated based on user feedback.",
    media: "/images/projects/side-project.mp4",
    mediaType: "video" as MediaType,
    url: "#",
  },
];

// ===========================================
// TESTIMONIALS
// ===========================================
export const TESTIMONIALS = [
  {
    quote: "I built my entire portfolio in 20 minutes. The AI understood exactly what I wanted.",
    name: "Sarah K.",
    role: "Designer",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    quote: "We replaced three internal tools with custom Qwikbuild apps. Saved us months of dev time.",
    name: "Mike R.",
    role: "Operations Lead",
    avatar: "https://i.pravatar.cc/150?img=3",
  },
  {
    quote: "Finally a builder that works in my language. Built my business site entirely on WhatsApp.",
    name: "Priya M.",
    role: "Entrepreneur",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    quote: "The human support is incredible. Had an FDE help me architect our entire workflow.",
    name: "James T.",
    role: "Startup Founder",
    avatar: "https://i.pravatar.cc/150?img=8",
  },
  {
    quote: "From idea to deployed app in under an hour. This changes everything for small businesses.",
    name: "Lisa C.",
    role: "Small Business Owner",
    avatar: "https://i.pravatar.cc/150?img=9",
  },
];

// ===========================================
// SOCIAL PROOF / LOGOS
// ===========================================
export const VC_LOGOS = [
  { name: "Y Combinator", src: "/images/logos/vc/yc.svg" },
  { name: "Sequoia", src: "/images/logos/vc/sequoia.svg" },
  { name: "Andreessen Horowitz", src: "/images/logos/vc/a16z.svg" },
  { name: "Accel", src: "/images/logos/vc/accel.svg" },
  { name: "Index Ventures", src: "/images/logos/vc/index.svg" },
];

// ===========================================
// FAQ
// ===========================================
export const FAQ_ITEMS = [
  {
    question: "What is Qwikbuild?",
    answer: "Qwikbuild is an AI-powered no-code platform that lets you build production-ready applications in minutes. It includes everything you need: AI assistance, security, hosting, and deployment.",
  },
  {
    question: "Do I need coding skills?",
    answer: "No! Qwikbuild is designed for everyone. Whether you're a designer, entrepreneur, or business owner, you can build apps without writing a single line of code.",
  },
  {
    question: "How does the WhatsApp builder work?",
    answer: "Simply scan the QR code to start a chat with our AI on WhatsApp. Describe what you want to build, and the AI will create it for you. It works in over 57 languages.",
  },
  {
    question: "What kind of apps can I build?",
    answer: "You can build websites, business tools, SAAS applications, portfolios, internal tools, and more. If you can imagine it, Qwikbuild can help you build it.",
  },
  {
    question: "What's included in the free plan?",
    answer: "The free plan includes ₹500 in credits, the full AI builder, custom site with CMS, lead management, and free lifetime hosting with Qwikbuild branding.",
  },
  {
    question: "What is human in the loop support?",
    answer: "Our business plans include access to Full-stack Development Engineers (FDEs) who can help you architect solutions, review your builds, and provide hands-on support.",
  },
];

// ===========================================
// BUSINESS PAGE CONTENT
// ===========================================

export const BUSINESS_HERO = {
  headline: "Custom apps for your business launched in hours, not months.",
  subtitle: "Create AI powered custom tools like dashboards, booking systems & GTM assistants.",
  valueProp: "Save at least 75% time & money as opposed to agencies or outsourced development.",
  cta: "Book a Call",
};

export const BUSINESS_CATEGORIES = [
  "Booking Systems",
  "Order Management",
  "CRM & Lead Tracking",
  "Inventory Management",
  "Invoice & Billing Tools",
  "Expense Tracking",
  "Supplier Management",
  "Customer Support",
  "Project Management",
];

export const BUSINESS_FEATURES = [
  {
    icon: "✨",
    title: "Turn ideas into functional apps",
    description: "Turn ideas and spreadsheets into fully functional internal apps your team can actually use, not just plan on paper.",
  },
  {
    icon: "🤖",
    title: "AI transformation without the overhead",
    description: "AI transformation without agencies, developers or expensive \"AI Specialists\".",
  },
  {
    icon: "⚡",
    title: "No vendor headaches",
    description: "No vendor management, hourly billing or delays. Just results.",
  },
  {
    icon: "🤝",
    title: "Human in the loop comfort",
    description: "Real engineers available when you need guidance, not just AI responses.",
  },
];

export const BUSINESS_PLANS = [
  {
    name: "Intern",
    price: "$100-200",
    period: "/month",
    description: "Best if: You know what you want to build + are proficient in tech",
    features: [
      "Basic credits",
      "Minimal support",
      "Issue resolution only",
    ],
    highlighted: false,
  },
  {
    name: "SDE II / Developer",
    price: "$200-300",
    period: "/month",
    description: "Best if: You know what you want to build but have minimal tech knowledge",
    features: [
      "Embedded human intelligence",
      "Credits + 2 hours weekly engineer support",
      "Direct consultation calls",
      "Priority Slack support",
    ],
    highlighted: true,
  },
  {
    name: "CTO",
    price: "$2,000-5,000",
    period: "/month",
    description: "Best if: You know the problem & solution but don't know how to build it",
    features: [
      "Senior-level strategic guidance",
      "Architecture & database design",
      "Deployment advice",
      "Embedded human intelligence in your team",
    ],
    highlighted: false,
  },
];

export const BUSINESS_FAQ = [
  {
    question: "How quickly can we get started?",
    answer: "Most teams are up and running within 24-48 hours. We'll help you identify your first project and get building immediately.",
  },
  {
    question: "What kind of apps can we build for our business?",
    answer: "Anything from internal dashboards, CRMs, booking systems, inventory management, invoicing tools, customer portals, and more. If your team uses spreadsheets for it, we can probably build an app for it.",
  },
  {
    question: "How does the human support work?",
    answer: "Depending on your plan, you get access to real engineers via Slack, scheduled calls, or embedded in your team. They help with architecture decisions, troubleshooting, and strategic guidance.",
  },
  {
    question: "Is our data secure?",
    answer: "Yes. All business data is encrypted at rest and in transit. We're SOC 2 compliant and can work with your security team on specific requirements.",
  },
  {
    question: "Can we integrate with our existing tools?",
    answer: "Absolutely. Qwikbuild connects with popular tools like Slack, Google Workspace, Salesforce, HubSpot, and hundreds more via API integrations.",
  },
  {
    question: "What if we need custom development beyond Qwikbuild?",
    answer: "Our CTO plan includes strategic guidance on when and how to extend beyond Qwikbuild. We can help you plan for scale and even recommend development partners if needed.",
  },
];

export const BUSINESS_LOGOS = [
  { name: "TechCorp", src: "https://placehold.co/140x50/f3f4f6/6b7280.png?text=TechCorp" },
  { name: "StartupXYZ", src: "https://placehold.co/140x50/f3f4f6/6b7280.png?text=StartupXYZ" },
  { name: "InnovateCo", src: "https://placehold.co/140x50/f3f4f6/6b7280.png?text=InnovateCo" },
  { name: "GrowthLabs", src: "https://placehold.co/140x50/f3f4f6/6b7280.png?text=GrowthLabs" },
  { name: "ScaleUp", src: "https://placehold.co/140x50/f3f4f6/6b7280.png?text=ScaleUp" },
];
