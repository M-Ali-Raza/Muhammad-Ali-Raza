export const site = {
  name: "Muhammad Ali Raza",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  role: "Full-stack developer",
  tagline:
    "I build and ship web products end to end, from UI to infrastructure.",
  email: "29aliraza1998@gmail.com",
  links: {
    github: "https://github.com/M-Ali-Raza",
    linkedin: "https://www.linkedin.com/in/muhammad-ali-raza-064174221/",
  },
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "MongoDB", "Redis", "BullMQ"] },
  { group: "Infrastructure", items: ["Vercel", "Fly.io", "Git & GitHub"] },
];