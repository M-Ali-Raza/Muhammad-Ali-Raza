import { projects } from "../data/projects/data";
import ProjectCard from "@/components/ProjectCard";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";

type Project = (typeof projects)[number];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6">
      <Reveal>
        <Hero />
      </Reveal>
      <Reveal>
        <section id="projects" className="scroll-mt-20 py-16">
          <h2 className="mb-8 text-2xl font-semibold">Projects</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((p: Project) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </main>
  );
}
