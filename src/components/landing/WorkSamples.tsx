import { ArrowUpRight } from "lucide-react";
import { developedWebsites, type CompletedProject } from "@/content/work";

export function WorkSamples() {
  const categories = [...new Set(developedWebsites.map((project) => project.category).filter(Boolean))] as string[];

  return (
    <section id="work" className="bg-white py-20 md:py-28" aria-labelledby="work-title">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">Completed projects</p>
        <h2 id="work-title" className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-navy">
          Websites developed by Bari Digital
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          Live projects you can open. Each card is the website itself, not a performance case study.
        </p>
        {categories.length > 1 ? (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Project types">
            {categories.map((category) => (
              <li key={category} className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm font-medium text-ink">
                {category}
              </li>
            ))}
          </ul>
        ) : null}
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {developedWebsites.map((project) => (
            <li key={project.href} className="h-full">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: CompletedProject }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-blue">
      <div className="flex items-center gap-1.5 border-b border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FCA5A5]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FDE68A]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#86EFAC]" aria-hidden="true" />
        <span className="ml-2 h-6 flex-1 rounded-full bg-white ring-1 ring-[#E2E8F0]" aria-hidden="true" />
        <span className="rounded-full bg-[#16A34A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white">Live</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-[#EFF6FF]">
        {project.image ? (
          // Thumbnails are supplied per project. Remote hosts are not assumed.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.image} alt={`Live homepage of ${project.name}`} className="h-full w-full object-cover object-top" />
        ) : (
          <div className="flex h-full flex-col bg-gradient-to-b from-[#EFF6FF] to-white p-4" aria-hidden="true">
            <p className="font-display text-lg font-semibold leading-tight tracking-tight text-navy">{project.name}</p>
            <span className="mt-2 block h-2 w-2/3 rounded-full bg-[#DBEAFE]" />
            <span className="mt-3 inline-flex w-fit rounded-full bg-[#2563EB] px-3 py-1 text-[10px] font-semibold text-white">Enquire</span>
            <span className="mt-auto grid grid-cols-3 gap-2">
              <span className="h-8 rounded-lg bg-white shadow-sm" />
              <span className="h-8 rounded-lg bg-white shadow-sm" />
              <span className="h-8 rounded-lg bg-white shadow-sm" />
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold tracking-tight text-navy">{project.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted">{project.detail}</p>
        {project.tags && project.tags.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8]">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px] bg-[#0F172A] px-4 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
        >
          Visit site
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
