export type ProjectId = "pilot" | "cnc" | "bcbs" | "message" | "sick-girl";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Highlight = {
  title: string;
  text: string;
};

export type Project = {
  id: ProjectId;
  category: string;
  title: string;
  /** Shorter title for the work grid card. Defaults to `title`. */
  cardTitle?: string;
  cover: {
    src: string;
    alt: string;
  };
  overview: string;
  role: string[];
  /** Section heading for highlights. Defaults to "Engineering". */
  highlightsHeading?: string;
  highlights?: Highlight[];
  tech: string[];
  links?: ProjectLink[];
  status?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "cnc",
    category: "Full-Stack E-commerce Platform",
    title: "Steve's CNC",
    cover: { src: "/images/work/steves-cnc/cover.avif", alt: "Steve's CNC project" },
    overview:
      "Steve's CNC is a custom woodworking business in Verdi, Nevada. I built a full-stack platform that brings its catalog of more than 1,000 designs online, giving customers a way to browse options, request customizations, and start orders directly through the website, while giving the owner one system to run quotes, payments, and production.",
    role: [
      "I designed, architected, and built the platform from the ground up as the sole engineer: the data model, server logic, payment and email integrations, the customer-facing storefront, and the owner's order management tools.",
    ],
    highlights: [
      {
        title: "Data model.",
        text: "Designed a PostgreSQL schema with Prisma covering designs, categories, saved designs, quote requests, and orders, so the storefront and the owner's workflow share a single source of truth.",
      },
      {
        title: "Fast browsing at scale.",
        text: "Optimized image delivery and implemented client-side search and category filtering so browsing 1,000+ designs stays fast on any device.",
      },
      {
        title: "Payments.",
        text: "Integrated Stripe for secure deposit payments tied directly to quote and order records.",
      },
      {
        title: "Workflow automation.",
        text: "Built an order pipeline that lets the owner review requests, send quotes, and track projects through production and fulfillment, with Resend transactional emails notifying customers at each step.",
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Resend", "Vercel"],
    status: "WEBSITE LAUNCHING SOON",
  },
  {
    id: "bcbs",
    category: "Enterprise Full-Stack Development",
    title: "Blue Cross Blue Shield of NC",
    cardTitle: "BCBS of NC",
    cover: { src: "/images/work/bcbs/cover.jpeg", alt: "Blue Cross Blue Shield member portal" },
    overview:
      "During a semester-long software engineering internship with Blue Cross and Blue Shield of North Carolina, I worked with an engineering team and the BCBS UX/UI team to redesign and modernize the member maintenance portal: a full-stack system for retrieving and updating member records at enterprise scale.",
    role: [
      "I worked across the stack: building the Nuxt frontend, wiring it to Quarkus backend services, and developing the functionality for managing member records. I also created the visual blueprint that set the styling and design for every page of the portal.",
      "A major part of my work was building an AI-powered support agent, a capability the portal had not offered before. The agent has since been integrated into the live member maintenance portal.",
    ],
    highlights: [
      {
        title: "Full-stack integration.",
        text: "Connected a Nuxt frontend to Java/Quarkus services through secure APIs supporting enterprise-scale member record retrieval and updates.",
      },
      {
        title: "AI support agent.",
        text: "Integrated a Groq-powered LLM with custom business logic to help members navigate the portal and understand their options, now running in production.",
      },
      {
        title: "Performance.",
        text: "Optimized search workflows and backend query performance, using structured testing and logging to find and verify improvements.",
      },
      {
        title: "Design system.",
        text: "Established the portal's visual blueprint so every page shares consistent styling and components.",
      },
    ],
    tech: ["Nuxt", "Quarkus", "Java", "GraphQL", "PostgreSQL", "Groq API"],
    links: [{ label: "Visit website", href: "https://www.bluecrossnc.com/" }],
  },
  {
    id: "pilot",
    category: "Front-End Engineering & Digital Design",
    title: "Pilot Collective",
    cover: { src: "/images/work/pilot-collective/cover.jpg", alt: "Pilot Collective project" },
    overview:
      "Pilot Collective is a talent partnerships agency working at the intersection of entertainment, sports, and culture, with work spanning partners like CBS, FX, the LA Clippers, Meals on Wheels America, and Zion National Park. I rebuilt its web presence as a custom, multi-page site that brings the agency's work, people, and partnerships together.",
    role: [
      "Reporting to the CEO, I led the project end to end: translating the brand and requirements into a design, building the front end, integrating content, testing across devices, and deploying.",
    ],
    highlights: [
      {
        title: "Component architecture.",
        text: "Built the site from reusable, typed React components and a responsive navigation system shared across every page, so new work and sections can be added without one-off code.",
      },
      {
        title: "Responsive layouts.",
        text: "Developed adaptive layouts for mobile, tablet, and desktop with Tailwind CSS, verified through cross-device testing.",
      },
      {
        title: "Content and analytics.",
        text: "Integrated video, image, and social content throughout the site, along with an analytics dashboard.",
      },
      {
        title: "Delivery.",
        text: "Owned requirements, development, QA, and deployment on Vercel.",
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    links: [{ label: "Visit website", href: "https://pilot-collective.com" }],
  },
  {
    id: "message",
    category: "Embedded Systems & Product Development",
    title: "Leave a Message",
    cover: { src: "/images/work/leave-a-message/cover.jpeg", alt: "Leave a Message project" },
    overview:
      "Leave a Message is an audio guestbook rental service built around a vintage rotary phone. Guests pick up the handset, hear a prerecorded greeting, and leave voice recordings that become a keepsake couples and hosts can revisit long after their event.",
    role: [
      "I built the product from hardware to launch: designing the prototype, writing the embedded firmware, running QA, and owning the go-to-market roadmap and rental business model. I also designed and built the rental website with an inquiry flow for prospective clients.",
    ],
    highlights: [
      {
        title: "Embedded firmware in C.",
        text: "Wrote firmware for a Teensy microcontroller handling GPIO handset detection with debouncing, greeting playback, and low-latency audio capture.",
      },
      {
        title: "File I/O.",
        text: "Implemented recording storage and file management so every guest message is saved reliably during live events.",
      },
      {
        title: "Hardware-software debugging.",
        text: "Debugged real-time firmware and hardware integration using a debugger and logic analyzer.",
      },
    ],
    tech: ["C", "Teensy", "Embedded Systems", "Next.js", "React", "TypeScript", "CSS"],
    links: [{ label: "Visit website", href: "https://leaveamessageevents.com" }],
  },
  {
    id: "sick-girl",
    category: "Podcast Design & Digital Experience",
    title: "Sick Girl Podcast",
    cover: { src: "/images/work/sick-girl/cover.webp", alt: "Sick Girl Podcast visual design" },
    overview:
      "Sick Girl is a podcast hosted by Ashley Singleton, exploring chronic illness, mental health, and the realities of everyday life. The visual direction brings a bold, editorial feel to the podcast, balancing the subject matter with a style that feels personal, expressive, and approachable.",
    role: [
      "I worked directly with Ashley to develop the podcast's visual direction and a cohesive set of digital assets, refining the designs with her throughout the process.",
    ],
    highlightsHeading: "Deliverables",
    highlights: [
      { title: "Brand artwork.", text: "Podcast cover art and platform-specific artwork." },
      { title: "Video.", text: "Custom video backgrounds and YouTube channel graphics." },
      { title: "Systems.", text: "A reusable thumbnail template so new episodes stay on-brand." },
    ],
    tech: ["Adobe Photoshop"],
    links: [
      { label: "Watch on YouTube", href: "https://www.youtube.com/@Sickgirl.ashley" },
      {
        label: "Listen on Apple Podcasts",
        href: "https://podcasts.apple.com/us/podcast/sick-girl/id1824994686",
      },
    ],
  },
];

export const getProject = (id: string | null | undefined) =>
  PROJECTS.find((project) => project.id === id);