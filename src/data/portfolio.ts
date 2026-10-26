import type { Project, Skill } from "@/types/portfolio";

// Replace these sample details with your own before publishing.
export const profile = {
  name: "Aaron",
  title: "Application Developer",
  email: "aaron@example.com",
  availability: "Open to opportunities",
};

// Public open-source examples provide working destinations for this template.
// These are illustrative projects, not claims of authorship or contribution.
export const projects: readonly Project[] = [
  {
    id: "commerce",
    number: "01",
    title: "Commerce",
    category: "E-commerce experience",
    description: "A thoughtfully crafted storefront with fast product discovery, a seamless cart, and a clean shopping experience.",
    image: "/projects/commerce.svg",
    imageAlt: "Illustrative Commerce storefront with a minimal product grid and a mint green backpack.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://demo.vercel.store/",
    repositoryUrl: "https://github.com/vercel/commerce",
    accent: "mint",
  },
  {
    id: "cal",
    number: "02",
    title: "Cal.com",
    category: "Scheduling platform",
    description: "A simpler way to find time together. An intuitive booking experience that makes busy calendars feel manageable.",
    image: "/projects/scheduling.svg",
    imageAlt: "Illustrative scheduling application with an October calendar and available meeting times.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    liveUrl: "https://cal.com/",
    repositoryUrl: "https://github.com/calcom/cal.com",
    accent: "violet",
  },
  {
    id: "excalidraw",
    number: "03",
    title: "Excalidraw",
    category: "Collaborative workspace",
    description: "A canvas for the next big idea. Sketch diagrams, map out systems, and turn a rough thought into a shared plan.",
    image: "/projects/canvas.svg",
    imageAlt: "Illustrative whiteboard with a hand-drawn flow from an idea to a build and then a launch.",
    technologies: ["TypeScript", "React", "Canvas API"],
    liveUrl: "https://excalidraw.com/",
    repositoryUrl: "https://github.com/excalidraw/excalidraw",
    accent: "peach",
  },
];

export const skills: readonly Skill[] = [
  { name: "TypeScript", category: "Type-safe by default", symbol: "TS", color: "#73b7ff" },
  { name: "React", category: "Interfaces that flow", symbol: "⚛", color: "#6de0f5" },
  { name: "Next.js", category: "From idea to production", symbol: "N", color: "#eceef2" },
  { name: "Node.js", category: "Beyond the browser", symbol: "JS", color: "#91ce81" },
  { name: "Python", category: "A little automation", symbol: "Py", color: "#eacb70" },
  { name: "AWS", category: "Built for the cloud", symbol: "aws", color: "#f3b86a" },
  { name: "PostgreSQL", category: "Data with structure", symbol: "Pg", color: "#9cbae4" },
  { name: "Tailwind CSS", category: "Details, done right", symbol: "≈", color: "#73dfe2" },
];
