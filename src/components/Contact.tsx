import { site } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-16">
      <h2 className="mb-4 text-2xl font-semibold">Get in touch</h2>
      <p className="max-w-xl text-neutral-600 dark:text-neutral-400">
        Open to job opportunities and interesting projects. The quickest way to
        reach me is email.
      </p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <a
          href={`mailto:${site.email}`}
          className="rounded-full bg-black px-5 py-2.5 font-medium text-white transition hover:opacity-80 dark:bg-white dark:text-black"
        >
          {site.email}
        </a>
        <a
          href={site.links.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-neutral-300 px-5 py-2.5 transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
        >
          GitHub
        </a>
        <a
          href={site.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-neutral-300 px-5 py-2.5 transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}