export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
  featured?: boolean;
  links: { live?: string; repo?: string };
  image: string; // /projects/xyz.png
};

export const projects: Project[] = [
  {
    slug: "fylzap",
    title: "Fylzap",
    summary: "Document conversion platform that generates AI-ready Knowledge Packs for LLMs and RAG.",
    description: "Replace with the problem, your role, architecture decisions and results.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Redis", "BullMQ", "Tailwind"],
    featured: true,
    links: { live: "https://fylzap.com" },
    image: "/projects/fylzap.png",
  },
  // ClipStream, A-Chat, etc. go here
];