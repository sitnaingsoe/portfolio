export type ProjectCategory = "All" | "Full-Stack" | "Frontend" | "Backend & Systems";

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  techStack: string[];
  highlights: string[];
  github: string;
  demo?: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  variant: "filled" | "outlined" | "accent";
  items: string[];
}

export interface PrincipleItem {
  title: string;
  description: string;
}

export const profile = {
  name: "Sit Naing Soe",
  role: "Full-Stack Web Developer",
  availability: "Open to opportunities & collaborations",
  headline: "Building clean, reliable web applications from interface to database.",
  subheadline:
    "I design and engineer responsive frontends with React, Next.js, and TypeScript alongside practical backend systems in Node.js, Java, Laravel, and SQL.",
  email: "sitnaingsoe@gmail.com",
  github: "https://github.com/sitnaingsoe",
  githubHandle: "github.com/sitnaingsoe",
  avatar: "/profile.jpg",
};

export const aboutContent = {
  intro:
    "Hi, I’m Sit Naing Soe — a web developer focused on building modern, responsive, and maintainable applications that solve practical problems.",
  paragraphs: [
    "I specialize in front-end engineering with React, Next.js, TypeScript, and Material UI, translating product requirements and interface designs into fast, accessible user experiences.",
    "Beyond the interface, I build full-stack and desktop-backed systems using Node.js, Express, Java MVC, PHP/Laravel, C#, PostgreSQL, and MySQL—giving me end-to-end perspective on authentication, data modeling, and business workflows.",
    "I’m continuously expanding my engineering depth into performance optimization, machine learning, computer vision, and deep learning.",
  ],
  principles: [
    {
      title: "Clean, Readable Architecture",
      description:
        "Modular components, strong TypeScript typing, and predictable state so codebases stay easy to evolve.",
    },
    {
      title: "Responsive & Accessible UI",
      description:
        "Thoughtful spacing, keyboard-friendly controls, and layouts that adapt smoothly from mobile to desktop.",
    },
    {
      title: "End-to-End Ownership",
      description:
        "Comfortable bridging UI implementation with relational database schemas, CRUD APIs, and reporting workflows.",
    },
  ] satisfies PrincipleItem[],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    subtitle: "Crafting responsive interfaces and component systems",
    variant: "filled",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Material UI", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    subtitle: "Building server-side logic, APIs, and relational schemas",
    variant: "filled",
    items: ["Node.js", "Express", "Java MVC", "PHP", "Laravel", "C#", "Python", "PostgreSQL", "MySQL"],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    subtitle: "Version control, environment setup, and UI craftsmanship",
    variant: "outlined",
    items: ["Git", "GitHub", "VS Code", "npm", "Responsive Design", "REST APIs"],
  },
  {
    id: "learning",
    title: "Currently Exploring",
    subtitle: "Expanding into intelligent systems and runtime efficiency",
    variant: "accent",
    items: ["Machine Learning", "Computer Vision", "Deep Learning", "Performance Optimization"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "foodie-pos",
    title: "Foodie POS",
    tagline: "Restaurant point-of-sale & daily sales operations platform",
    description:
      "A point-of-sale system designed for small restaurants to manage orders, payments, and daily sales. Includes product catalog management, active order tracking, and sales reporting.",
    category: "Full-Stack",
    techStack: ["Next.js", "TypeScript", "Material UI", "PostgreSQL"],
    highlights: [
      "Menu and product management with structured category workflows",
      "Real-time order tracking from ticket creation through payment settlement",
      "Daily sales reporting backed by relational PostgreSQL data",
    ],
    github: "https://github.com/sitnaingsoe/foodie-pos",
    featured: true,
  },
  {
    id: "ebook-platform",
    title: "E-Book Platform",
    tagline: "Digital reading library with progress tracking",
    description:
      "An online e-book reading platform that allows users to browse, read, and manage digital books. Includes user authentication, organized book categories, and reading progress tracking.",
    category: "Full-Stack",
    techStack: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    highlights: [
      "User authentication and personalized reading library management",
      "Category-based book discovery and clean digital reading view",
      "Persistent reading progress tracking per user and title",
    ],
    github: "https://github.com/sitnaingsoe/read-port",
    featured: true,
  },
  {
    id: "salary-management",
    title: "Salary Management System",
    tagline: "Payroll calculation, allowances, and monthly reporting",
    description:
      "A management system for handling employee salaries, allowances, and deductions. Provides automated payroll calculation, employee records, and monthly salary reports.",
    category: "Backend & Systems",
    techStack: ["C#", "MySQL", "Material UI"],
    highlights: [
      "Configurable allowances, deductions, and net payroll computation",
      "Centralized employee compensation records and history",
      "Structured monthly salary report generation",
    ],
    github: "https://github.com/sitnaingsoe/employee-payment",
    featured: true,
  },
  {
    id: "dating-app",
    title: "Dating Web Platform",
    tagline: "Profile matching & secure user communication",
    description:
      "A web-based dating platform where users can create profiles, browse matches, and communicate securely. Focused on user authentication, profile management, and responsive UI.",
    category: "Full-Stack",
    techStack: ["PHP", "MySQL", "Material UI"],
    highlights: [
      "Secure account registration, login, and profile customization",
      "Match discovery and responsive mobile-first card layouts",
      "Direct user-to-user messaging workflow",
    ],
    github: "https://github.com/sitnaingsoe/dating-web-project",
  },
  {
    id: "employee-management",
    title: "Employee Management System",
    tagline: "MVC CRUD architecture for workforce records",
    description:
      "A CRUD-based web application for managing employee data, built to practice clean Model-View-Controller separation and reliable server-side persistence.",
    category: "Backend & Systems",
    techStack: ["Java MVC", "SQL"],
    highlights: [
      "Structured MVC separation across controllers, models, and views",
      "Full create, read, update, and delete employee record workflows",
      "Form validation and clean tabular data presentation",
    ],
    github: "https://github.com/sitnaingsoe/staff-management",
  },
  {
    id: "portfolio-website",
    title: "Personal Portfolio",
    tagline: "Modern Next.js & Material UI developer showcase",
    description:
      "A responsive personal portfolio website built with Next.js, TypeScript, and Material UI to present technical skills, featured projects, and direct contact channels.",
    category: "Frontend",
    techStack: ["Next.js", "TypeScript", "Material UI"],
    highlights: [
      "Custom light and dark theme system with cohesive design tokens",
      "Filterable project showcase with detailed architecture modals",
      "Validated contact experience with direct API and email integration",
    ],
    github: "https://github.com/sitnaingsoe/portfolio",
  },
];
