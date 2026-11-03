export const profile = {
  name: "Saibal Kole",
  email: "saibalkole@gmail.com",
  phone: "+918116658972",
  phoneDisplay: "(+91) 8116658972",
  github: "https://github.com/saibalweb",
  linkedin: "https://www.linkedin.com/in/saibal-kole-549b41209/",
  twitter: "https://x.com/SaibalKole",
};

export const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export const services = [
  {
    icon: "mobile",
    title: "Mobile App Development",
    description:
      "Cross-platform iOS and Android applications with thoughtful native interactions and a unified codebase.",
    deliverables: ["React Native & Expo", "Native gestures & UI", "Store deployment support"],
  },
  {
    icon: "web",
    title: "Web App Development",
    description:
      "Responsive SaaS dashboards, founder portals, and customer web applications with a consistent design system.",
    deliverables: [
      "Next.js & React",
      "Reusable UI components",
      "Responsive, accessible interfaces",
    ],
  },
  {
    icon: "server",
    title: "Backend & API Systems",
    description:
      "Reliable APIs, authentication flows, and structured data models that support your product as it grows.",
    deliverables: [
      "Node.js & Express APIs",
      "MongoDB & PostgreSQL",
      "Authentication & authorization",
    ],
  },
  {
    icon: "tools",
    title: "App Maintenance & Fixes",
    description:
      "Refactoring existing code, resolving native issues, improving performance, and shipping new features.",
    deliverables: [
      "Debugging & performance",
      "SDK & Expo upgrades",
      "Third-party API integrations",
    ],
  },
] as const;

export const process = [
  {
    icon: "compass",
    title: "Discovery & Planning",
    description:
      "We define the features, technical constraints, user flows, and milestones together before development begins.",
    detail: "Clear scope & milestones",
  },
  {
    icon: "code",
    title: "Design & Development",
    description:
      "Iterative development with regular progress updates and test builds you can try on your own device.",
    detail: "Regular demo builds",
  },
  {
    icon: "check",
    title: "Testing & Refinement",
    description:
      "Device testing, edge-case checks, and interface polishing to prepare your product for real users.",
    detail: "Multi-device testing",
  },
  {
    icon: "rocket",
    title: "Launch & Handover",
    description:
      "Production deployment, a clean repository, and practical documentation to help you move forward.",
    detail: "Full codebase ownership",
  },
] as const;

type ExperienceRole = {
  title: string;
  period: string;
  points: readonly string[];
};

type ExperienceEntry = {
  title: string;
  company: string;
  period: string;
  icon: string;
  current?: boolean;
  points?: readonly string[];
  progressionLabel?: string;
  roles?: readonly ExperienceRole[];
};

export const experience: readonly ExperienceEntry[] = [
  {
    title: "Freelance Mobile & Web Developer",
    company: "Independent · Freelance / Contract",
    period: "Feb 2025 – Present",
    icon: "code",
    current: true,
    points: [
      "Partnering directly with founders to plan and develop mobile and web products.",
      "Working across frontend interfaces, backend APIs, and application deployment.",
      "Direct developer-to-client communication throughout the project.",
    ],
  },
  {
    title: "Open Source & Tooling Builder",
    company: "GitHub Community · @saibalweb",
    period: "Ongoing",
    icon: "terminal",
    points: [
      "Building and sharing projects across mobile development and cloud tooling.",
      "Exploring reusable components and practical cross-platform architecture patterns.",
    ],
  },
  {
    title: "Mobile App Developer",
    company: "Trigital Technologies Pvt Ltd",
    period: "Nov 2023 – Feb 2025",
    icon: "building",
    progressionLabel: "Career progression",
    roles: [
      {
        title: "Mobile App Developer",
        period: "Feb 2024 – Feb 2025",
        points: [
          "Built and maintained cross-platform React Native applications for commercial projects.",
          "Developed reusable mobile interfaces, application integrations, and dependable user flows.",
          "Collaborated with the engineering team to improve app performance and reliability.",
        ],
      },
      {
        title: "Mobile App Developer Intern",
        period: "Nov 2023 – Jan 2024",
        points: [
          "Developed modular React Native screens and components following the team's design specifications.",
          "Resolved responsive interface issues and supported cross-device testing.",
        ],
      },
    ],
  },
];

export const stack = [
  {
    icon: "web",
    title: "Mobile & Frontend",
    subtitle: "User interfaces & native apps",
    items: [
      "React Native",
      "Expo",
      "TypeScript",
      "React.js",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Reanimated",
    ],
  },
  {
    icon: "database",
    title: "Backend & Database",
    subtitle: "Services, APIs & data",
    items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Supabase", "Firebase", "REST APIs"],
  },
  {
    icon: "terminal",
    title: "Tools & DevOps",
    subtitle: "Tooling & distribution",
    items: ["Git & GitHub", "Expo EAS", "Docker", "AWS", "Nginx", "Kubernetes", "Figma"],
  },
] as const;
