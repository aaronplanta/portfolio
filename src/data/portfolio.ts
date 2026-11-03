import type { Project, Skill } from "@/types/portfolio";
import drBoomImage from "../../public/projects/dr-boom.png";
import patFabricsImage from "../../public/projects/pat-fabrics.png";

// Replace these sample details with your own before publishing.
export const profile = {
  name: "Aaron",
  title: "Application Developer",
  email: "aaronnplanta@gmail.com",
  availability: "Open to opportunities",
};

// Public open-source examples provide working destinations for this template.
// These are illustrative projects, not claims of authorship or contribution.
export const projects: readonly Project[] = [
  {
    id: "dr-boom",
    number: "01",
    title: "Dr. Boom",
    category: "Interactive 2D Experience",
    description: "A 2D Bomberman-inspired arcade game made with HTML5 Canvas and vanilla JavaScript. No downloads, no setup — just jump in and play.",
    image: drBoomImage.src,
    imageWidth: drBoomImage.width,
    imageHeight: drBoomImage.height,
    imageAlt: "Dr. Boom gameplay interface",
    technologies: ["JavaScript", "HTML", "CSS"],
    liveUrl: "https://aaronplanta.github.io/dr-boom/",
    repositoryUrl: "https://github.com/aaronplanta/dr-boom",
    accent: "mint",
  },
  {
    id: "pat-fabrics",
    number: "02",
    title: "PAT Fabrics",
    category: "Business Website Concept",
    description: "A practice project built to explore responsive web design and learn how to create a smooth, consistent experience across different devices.",
    image: patFabricsImage.src,
    imageWidth: patFabricsImage.width,
    imageHeight: patFabricsImage.height,
    imageAlt: "PAT Fabrics landing page",
    technologies: ["Next.JS", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://aaronplanta.github.io/pat-fabrics/",
    repositoryUrl: "https://github.com/aaronplanta/pat-fabrics",
    accent: "violet",
  },
  {
    id: "fullstack",
    number: "03",
    title: "Full Stack Build",
    category: "End-to-End Build",
    description: "An ongoing full-stack project that uses web scraping to gather movie listings and event ticket information in the Philippines.",
    image: "/projects/full-stack-build.png",
    imageWidth: 1440,
    imageHeight: 1024,
    imageAlt: "Full Stack Build landing page.",
    technologies: ["TypeScript", "FastAPI", "Playwright"],
    liveUrl: "",
    repositoryUrl: "https://github.com/aaronplanta/full-stack-training",
    accent: "peach",
  },
  {
    id: "college-portfolio",
    number: "04",
    title: "College Portfolio",
    category: "Personal Website",
    description: "A personal portfolio built during college with HTML, CSS, and JavaScript to introduce myself and share my projects as an aspiring developer.",
    image: "/projects/college-portfolio.png",
    imageWidth: 1440,
    imageHeight: 1024,
    imageAlt: "Full Stack Build landing page.",
    technologies: ["JavaScript, CSS, HTML"],
    liveUrl: "https://aaronplanta.github.io/college-portfolio/",
    repositoryUrl: "https://github.com/aaronplanta/college-portfolio",
    accent: "sage",
  },
];

export const skills: readonly Skill[] = [
  { name: "TypeScript", category: "Type-safe by default", logo: "/logos/typescript.png" },
  { name: "React", category: "Interfaces that flow", logo: "/logos/react.png" },
  { name: "Next.js", category: "From idea to production", logo: "/logos/nextjs.png" },
  { name: "FastAPI", category: "Beyond the browser", logo: "/logos/fastapi.png" },
  { name: "Python", category: "A little automation", logo: "/logos/python.png" },
  { name: "AWS", category: "Built for the cloud", logo: "/logos/aws.png" },
  { name: "MySQL", category: "Data with structure", logo: "/logos/mysql.png" },
  { name: "Tailwind CSS", category: "Details, done right", logo: "/logos/tailwindcss.png" },
];
