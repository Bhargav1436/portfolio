// Sourced from Bhargav_NV_CV.pdf — keep in sync with the CV if it changes.

export const profile = {
  name: "Bhargav N V",
  initials: "BNV",
  title: "Software Developer",
  tagline: "Full-Stack Developer crafting scalable applications with Java, Spring Boot, React.js, and Python",
  location: "Kolar, Karnataka, India",
  email: "bhargavnvreddy01@gmail.com",
  phone: "+91 97384 92143",
  linkedin: "https://linkedin.com/in/bhargavnvreddy",
  // CV lists no GitHub URL yet ("[add GitHub profile URL]") — wire this up once Bhargav shares it.
  github: null as string | null,
  resumeHref: "/Bhargav_NV_CV.pdf",
};

export const stats = [
  { value: "10+", label: "Months Experience" },
  { value: "4+", label: "Projects Delivered" },
  { value: "20+", label: "Technologies Used" },
];

export const about = {
  paragraph:
    "I architect end-to-end solutions that bridge complex backend systems with intuitive frontend experiences. With expertise spanning Java, Spring Boot, Python, and React.js, I've delivered production-grade healthcare application features used by clinicians and patients at NIMHANS, built a role-based e-commerce platform with secure payment integration, and helped ship a multi-site psychiatric appointment booking system. My approach combines technical precision with a deep understanding of user needs, ensuring every feature I build creates real impact.",
};

export type SkillCategory = {
  category: string;
  icon: "backend" | "frontend" | "database" | "tools";
  skills: { name: string; level: number }[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Backend",
    icon: "backend",
    skills: [
      { name: "Java", level: 90 },
      { name: "Spring Boot", level: 88 },
      { name: "Python", level: 82 },
      { name: "Flask", level: 78 },
      { name: "Spring MVC", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "Hibernate / JDBC", level: 80 },
    ],
  },
  {
    category: "Frontend",
    icon: "frontend",
    skills: [
      { name: "React.js", level: 88 },
      { name: "Next.js", level: 80 },
      { name: "HTML / CSS", level: 90 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Thymeleaf", level: 78 },
      { name: "JavaScript", level: 85 },
    ],
  },
  {
    category: "Database",
    icon: "database",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "PostgreSQL", level: 80 },
      { name: "SQL / PL-SQL", level: 82 },
      { name: "Database Design", level: 80 },
    ],
  },
  {
    category: "Tools & Practices",
    icon: "tools",
    skills: [
      { name: "Git & GitHub", level: 88 },
      { name: "Agile Collaboration", level: 85 },
      { name: "MVC Architecture", level: 84 },
      { name: "Eclipse / VS Code", level: 90 },
    ],
  },
];

export const techCloud = [
  "Java", "Python", "SQL", "PL/SQL", "JavaScript", "Spring Boot", "Spring MVC",
  "REST APIs", "Hibernate", "JDBC", "React.js", "Next.js", "HTML", "CSS",
  "Tailwind CSS", "MySQL", "PostgreSQL", "Git", "GitHub", "Thymeleaf",
  "MVC", "Agile",
];

export type ExperienceItem = {
  role: string;
  org: string;
  location: string;
  period: string;
  summary: string;
  badges: string[];
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Software Developer",
    org: "Summit Solutions",
    location: "Kolar, Karnataka",
    period: "Feb 2026 – Present",
    summary:
      "Working full-time as part of a product development team building a live, production-grade healthcare application — delivering end-to-end features across the stack, from API design to UI implementation, alongside senior engineers.",
    badges: ["Production Environment", "NIMHANS Project", "EMR-like System"],
    points: [
      "Collaborate with the development team to build and maintain web application features using React.js on the frontend and Python on the backend, in a live production environment used by real clinicians and patients.",
      "Contribute new enhancements and bug fixes to existing modules, managing source code through Git — handling feature branching, raising pull requests, and participating in peer code reviews.",
      "Work closely with senior developers to break down requirements into implementable tasks, translate them into working features, and debug issues surfaced in production.",
      "Contribute to a psychiatric patient management system (EMR-like) built for NIMHANS, including features for patient records, scheduling, and clinical data handling.",
      "Participate in daily stand-ups and sprint planning, gaining exposure to Agile development practices in a real product team setting.",
    ],
  },
  {
    role: "Java Full Stack Development Intern",
    org: "Robowaves (A Unit of Test Yantra Software Solutions India Pvt. Ltd.)",
    location: "Remote",
    period: "Jun 2025 – Sep 2025",
    summary:
      "Completed a structured 3-month internship focused on Java Full Stack Development under the guidance of Mr. Shankar Narayan, building foundational, hands-on experience across backend and frontend development.",
    badges: ["Java Full Stack Internship"],
    points: [
      "Built hands-on proficiency in Core Java, Spring Boot, REST API development, and MySQL through guided project work and exercises.",
      "Practiced full-stack development workflows — connecting backend services to frontend views, testing endpoints, and debugging integration issues.",
      "Consistently recognized by mentors for sincerity, discipline, and hard work throughout the internship period.",
    ],
  },
];

export type Project = {
  name: string;
  type: string;
  tech: string[];
  description: string;
  outcome: string;
  href?: string;
  image: string;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    name: "Easenest Emporium",
    type: "Solo Project — E-Commerce Platform",
    tech: ["Java", "Spring Boot", "Spring Security", "MySQL", "Thymeleaf"],
    description:
      "A fully functional, role-based e-commerce platform built from scratch — product management, shopping cart, order processing, and secure login, with a MySQL schema modeled for products, users, orders, and roles from the ground up.",
    outcome:
      "Delivered a working, deployable e-commerce application with a secure, transaction-ready checkout flow and distinct admin/customer views — built solo end to end.",
    image: "/images/project-easenest.jpg",
    imageAlt: "Retail checkout counter representing an e-commerce storefront",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "Global Institute of Management Sciences, Bangalore",
    period: "2023 – 2025",
    metric: "CGPA 7.62",
  },
  {
    degree: "Bachelor of Science (B.Sc.)",
    institute: "Government First Grade College, Kolar",
    period: "2020 – 2023",
    metric: "89.77%",
  },
];

export const certifications = [
  {
    name: "Java Full Stack Development",
    institute: "JSpiders Training Institute, Bangalore",
    year: "2023",
    description:
      "Trained in Core Java, Spring Boot, REST APIs, MVC architecture, and MySQL. Built a complete full-stack application as the final project.",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];
