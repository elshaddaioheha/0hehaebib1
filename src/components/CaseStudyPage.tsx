import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { CaseStudyProject } from "../data/caseStudies";

export function CaseStudyPage({ project }: { project?: CaseStudyProject }) {
  return (
    <main className="container max-w-5xl py-12 md:py-24">
      <a href="/#works" className="label inline-flex items-center gap-2 text-accent hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> Back to selected work
      </a>

      {project ? <CaseStudyContent project={project} /> : (
        <h1 className="mt-10 font-display text-4xl text-fg md:text-6xl">Project not found</h1>
      )}
    </main>
  );
}

function CaseStudyContent({ project }: { project: CaseStudyProject }) {
  const { caseStudy, techStack, link } = project;
  const sections = [
    { title: "The problem", text: caseStudy.problem },
    { title: "The approach", text: caseStudy.approach },
    { title: "The outcome", text: caseStudy.outcome },
  ];

  return (
    <>
      <header className="mt-10 md:mt-16">
        <h1 className="font-display text-4xl leading-tight text-fg sm:text-6xl md:text-7xl">
          {project.title}
        </h1>
        <p className="mt-3 text-xl font-medium text-accent md:text-2xl">{caseStudy.title}</p>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg/75">{caseStudy.intro}</p>
        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <li key={tech} className="inside-border label rounded-md bg-accent/5 px-2.5 py-1.5 text-accent">
              {tech}
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-12">
        {sections.map(({ title, text }) => (
          <section key={title} className="border-t border-accent/15 py-7 md:grid md:grid-cols-3 md:gap-6">
            <h2 className="text-xl font-semibold text-fg">{title}</h2>
            <p className="mt-2 text-base leading-relaxed text-fg/75 md:col-span-2 md:mt-0">{text}</p>
          </section>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-accent/15 pt-8">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill bg-surface text-accent border-accent/30 hover:border-accent"
        >
          {caseStudy.liveLabel ?? "View live project"} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a href="/#contact" className="label text-accent hover:underline">Get in touch</a>
      </div>
    </>
  );
}
