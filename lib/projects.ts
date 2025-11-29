export interface Project {
  slug: string;
  title: string;
  tags: string[];
  image: string;
  projectImage: string;
  year: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  challenges?: string;
  solution?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "opal-screen-recorder",
    title: "Opal Screen Recorder",
    tags: [
      "Next.js",
      "Electron",
      "React",
      "Node.js",
      "Socket.IO",
      "AWS S3",
      "OpenAI",
      "TypeScript",
    ],
    image: "/Opal/opal-thumb.jpg",
    projectImage: "/Opal/opal-image.png",
    year: "2024",
    description:
      "Opal is a real-time screen recording platform built to revolutionize client outreach — a powerful Loom-style SaaS for freelancers, agencies, and business owners.",
    longDescription: `Opal Screen Recorder is a next-generation screen recording and client outreach platform designed to help professionals close more deals by using personalized videos instead of traditional cold outreach. Inspired by platforms like Loom—which was acquired for $975M—Opal goes beyond recording by offering real-time video streaming, instant uploads, viewer activity tracking, and AI-powered performance tools.

Built with Electron and React for native desktop support on macOS and Windows, Opal streams recordings directly to AWS S3 using Socket.IO and Express while simultaneously generating AI titles, descriptions, and full transcript extraction via Whisper and OpenAI. Users are instantly notified when prospects view their videos, enabling high-conversion follow-ups.

Opal features a free tier and a Pro Plan model, giving users access to 720p/1080p recording, cloud libraries, embedded video previews for email outreach, AI summaries, multiple workspaces, real-time comments, public share pages, and a Stripe-powered subscription flow. The application also includes optimistic UI, CMS-powered onboarding pages, and real-time collaboration in shared workspaces.

The native Electron studio allows users to record screens, microphone, and camera with a floating controller window and real-time streaming of video chunks to AWS. Each recording becomes instantly available on the dashboard with AI metadata, transcript search, and activity tracking — turning simple screen recordings into powerful outreach tools that convert.`,
    technologies: [
      "Electron",
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "FFmpeg",
      "WebRTC",
      "Socket.IO",
      "Express",
      "AWS S3",
      "CloudFront",
      "NeonDB",
      "Prisma",
      "Stripe",
      "Clerk Auth",
      "Tailwind CSS",
      "Redux",
      "React Query",
      "Whisper AI",
      "OpenAI",
      "Voiceflow",
    ],
    features: [
      "Real-time video streaming and chunk uploading",
      "Instant AI-powered titles, descriptions & transcript",
      "720p/1080p recording with camera + screen capture",
      "Instant availability of videos after recording",
      "Viewer activity notifications",
      "Client comment threads & discussion dashboard",
      "Workspace system with invites and search",
      "Embed code generator for email outreach",
      "Private & public video share pages",
      "Optimistic UI for seamless performance",
      "Stripe-powered subscription system",
      "Native desktop app for Windows & macOS",
    ],
    challenges:
      "Building a real-time recorder capable of saving and streaming video chunks without blocking performance, while coordinating AWS storage, socket communication, and native hardware access through Electron.",
    solution:
      "Implemented an Electron + Socket.IO real-time streaming pipeline that processes buffer chunks on an Express server, writes temporary files, and pushes them to AWS S3. Integrated OpenAI + Whisper for instant AI metadata and transcripts, CloudFront for secure streaming, and a Stripe + Clerk workflow for subscription and authentication.",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    slug: "slide-instagram-automation",
    title: "Slide",
    tags: [
      "Next.js",
      "Tailwind CSS",
      "Instagram API",
      "AI",
      "Automation",
      "SaaS",
      "Real-Time Messaging",
    ],
    image: "/Slide/Slide.jpg",
    projectImage: "/Slide/Slide.jpg",
    year: "2025",
    description:
      "Slide is an AI-powered Instagram automation system that captures and nurtures leads by automatically responding to comments and direct messages based on custom keywords and conversation flows.",
    longDescription: `Slide is an automation system built to solve the challenge of scaling customer engagement on Instagram. As businesses grow, replying manually to comments and DMs becomes impossible. Slide automates this process by listening for user-defined triggers—such as specific keywords in comments or messages—and instantly responding with customized DM sequences powered by AI.

Unlike tools like ManyChat that only send template-based messages, Slide enables AI-driven conversations that feel natural and personalized. Users can train the AI to respond in a specific tone, answer questions, qualify leads, collect data, and continue conversations intelligently.

Slide automates lead capture, routing, and nurturing while giving businesses a scalable communication engine that runs 24/7.`,
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "Instagram Graph API",
      "Webhooks",
      "Node.js",
      "Express",
      "PostgreSQL (Neon.tech)",
      "Real-time Event Handling",
      "OpenAI / Gemini",
      "REST APIs",
    ],
    features: [
      "Keyword-based automated DM sequences",
      "AI-driven conversational responses",
      "Automated public comment replies",
      "Lead capturing and qualification",
      "Google Sheets sync for storing lead data",
      "Customizable conversation flows",
      "Real-time analytics dashboard",
      "Multi-account/business support",
    ],
    challenges: `Managing Instagram API rate limits, ensuring automation reliability, and building a conversation engine that feels natural with AI while maintaining compliance with platform policies.`,
    solution: `Designed a scalable backend workflow using real-time webhooks that process triggers reliably, incorporate rate limiting, handle retry logic, and integrate an AI conversational system capable of two-way natural messaging.`,
    githubUrl: "https://github.com/nityam123-pixle/Slide",
    liveUrl: "https://slide-beige.vercel.app/",
  },
  {
    slug: "echo-ai-support",
    title: "Echo – AI Powered Customer Support Platform",
    tags: ["AI", "Voice Agents", "Convex", "Next.js", "TurboRepo", "B2B SaaS"],
    image: "/Echo/Echo-dashboard.png",
    projectImage: "/Echo/Echo.png",
    year: "2025",
    description:
      "Echo is an AI-powered customer support platform that combines voice agents, real-time AI assistance, and multi-tenant B2B support—similar to Intercom, but fully customizable on your own stack.",
    longDescription: `
Echo is a next-generation AI customer support system designed to run directly on your infrastructure. Think of it as Intercom built with AI, voice agents, and multi-tenant capabilities baked in. Echo intelligently manages customer interactions, automatically escalating conversations when needed and resolving support issues independently using retrieval-augmented generation (RAG), Convex agents, and any AI model of your choice such as OpenAI, Gemini, Anthropic, or Grok.

Support teams can monitor everything in real-time inside the dashboard with full context including user data, device info, and session history. Echo continuously learns your product by reading documentation—no manual model fine-tuning required. It supports voice agents, phone numbers, inbound and outbound calls using Vapi, and includes secure tenant-level API key management via AWS Secrets Manager.

Echo also comes with integrated billing powered by Clerk with free and paid tiers, multi-workspace support, team roles, built-in analytics, and error monitoring through Sentry with full-stack replay and tracing. Built as a TurboRepo monorepo, the project contains three separate applications (Dashboard, Widget, and Embed Dev Toolkit) and shared packages such as Convex and ShadCN UI components.

Each chapter of development includes real pull requests reviewed by CodeRabbit for production-grade quality and security. This is more than a tutorial—it's a real-world blueprint for building a modern SaaS in 2025 with AI, voice, billing, and B2B multi-tenant architecture.`,
    technologies: [
      "Next.js 15",
      "Convex",
      "TurboRepo",
      "Tailwind v4",
      "React 19",
      "Vapi Voice",
      "Clerk",
      "Sentry",
      "AWS Secrets Manager",
      "ShadCN UI",
    ],
    features: [
      "AI-powered automated customer support",
      "Voice agents with inbound & outbound calling",
      "Multi-tenant B2B with secure key isolation",
      "Human takeover & escalation detection",
      "Real-time dashboard with session replay",
      "Widget & embed developer toolkit",
      "Built-in billing & roles/permissions",
      "Knowledge-base learning via RAG",
    ],
    challenges:
      "Building a scalable multi-tenant architecture with secure per-tenant credential handling and supporting real-time AI automation with voice and chat while maintaining production performance.",
    solution:
      "Implemented Convex agents, AWS Secrets Manager for per-tenant key security, Vapi for real-time voice, and TurboRepo for shared components across applications, ensuring efficient scaling and clean architecture.",
    githubUrl: "https://github.com/nityam123-pixle/echo-git",
    liveUrl: "https://echo-git-web.vercel.app/",
  },
  {
    slug: "nodebase-workflow-automation",
    title: "Nodebase Workflow Automation",
    tags: ["Next.js", "Typescript", "Prisma", "Neon", "Ingest"],
    image: "/Nodebase/Nodebase_2.png",
    projectImage: "/Nodebase/Nodebase_1.png",
    year: "2024",
    description:
      "A complete workflow automation platform built from scratch with real-time execution, drag & drop canvas, integrations, and full SaaS infrastructure.",
    longDescription: `Every tool out there teaches you how to use N8N or Zapier, but I wanted something better—so I built my own. Nodebase is my complete workflow automation platform built from scratch: drag-and-drop canvas, real-time execution, powerful integrations, and full SaaS subscription infrastructure.

I built the entire software-as-a-service layer too—payments, subscriptions, free tier limits, metered usage, and paywalls. It’s a production-ready platform that can be deployed, sold, and scaled.

The heart of Nodebase is the visual automation canvas. I designed a clean and intuitive interface with trigger nodes and execution nodes. It supports webhook triggers, Google Form submissions, Stripe event listeners, and manual triggers. On the execution side, I implemented AI nodes such as OpenAI, Claude, and Gemini, messaging integrations like Discord and Slack, and a generic HTTP Request node. The architecture is modular, meaning new integrations—Airtable, Notion, SendGrid, and beyond—can be added easily without rebuilding core functionality.

A real example workflow inside Nodebase starts with a Google Form trigger for capturing customer feedback. When a response is submitted, the data is sent to OpenAI for analysis and summarization, and then the summarized output is posted directly into Discord and Slack to notify the team instantly.

Each node includes a configuration panel for mapping outputs from previous steps through visual templating. Data flows between nodes in real-time over WebSockets, and during execution every node updates live with success, failure, and progress states animated on the canvas so the workflow becomes visibly traceable.

Execution is powered by Ingest, which manages background jobs, retries, and real-time messaging to keep the interface responsive while workflows run in the background reliably and securely.

For the production environment, I use Prisma + Neon for a type-safe database layer, Better Auth for authentication, and Polar for payments including free and paid plans with usage-based billing. Code Rabbit handles AI-powered pull-request reviews, and Sentry provides monitoring and AI agent tracing, including model usage breakdowns, token cost, performance timing, and full visibility into every LLM interaction.

This is more than a typical development exercise. It represents a real-world full-stack product build with branching workflows, pull requests, AI-assisted review, production metrics, and full observability end-to-end.

Before starting development, I activated an offer for three months of Sentry Team free, and integrated AI monitoring throughout the system during development and testing.

Before we start: use the link to get 3 months of Sentry Team free—we'll use AI monitoring throughout this build.`,
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "Neon",
      "React Flow",
      "Ingest",
      "Better Auth",
      "Polar",
      "OpenAI / Claude / Gemini",
      "Sentry",
    ],
    features: [
      "Drag & drop workflow canvas",
      "Realtime workflow execution & monitoring",
      "Webhooks, AI & messaging integrations",
      "Payments, subscriptions, and usage billing",
      "Live status tracking and error visualization",
      "Production-grade monitoring & LLM token insights",
    ],
    challenges:
      "Implementing realtime execution and monitoring without performance loss, and supporting complex node-based data flows.",
    solution:
      "Leveraged Ingest for background execution with WebSockets powering live UI updates, combined with a structured GitHub workflow pipeline and observability through Sentry.",
    githubUrl: "https://github.com/nityam123-pixle/Nodebase",
    liveUrl: "https://nodebase-theta.vercel.app/",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
