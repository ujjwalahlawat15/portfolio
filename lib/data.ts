export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export const skills = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  Backend: ["Node.js", "Express", "REST API Design", "JWT Auth", "Multer", "AWS S3"],
  Databases: ["PostgreSQL", "MongoDB", "NeonDB"],
  Tools: ["Git", "Postman", "AWS", "Vercel", "Clerk"]
};

export const projects = [
  {
    name: "QuickAI",
    type: "SaaS",
    description:
      "AI productivity suite with 6+ tools including resume analyzer, blog generator, and role-based workflows.",
    features: [
      "40% faster backend performance through query and caching optimization",
      "Role-based auth using Clerk and permission-aware routing",
      "Production-grade billing and team-ready architecture"
    ],
    stack: ["React", "Node.js", "PostgreSQL", "NeonDB", "Clerk"],
    github: "https://github.com",
    demo: "https://example.com",
    featured: true
  },
  {
    name: "VidStream Backend",
    type: "Backend",
    description: "Scalable YouTube-style backend with robust authentication and media-first API design.",
    features: [
      "JWT auth with secure token lifecycle",
      "Layered architecture for testability and maintainability",
      "MongoDB indexing for high-volume content fetch"
    ],
    stack: ["Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com",
    demo: "https://example.com",
    featured: false
  }
];
