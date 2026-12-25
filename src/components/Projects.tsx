import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-10 flex items-center gap-4 text-2xl font-bold text-white">
          <span className="text-aws">02.</span> Projects
          <span className="h-px flex-1 bg-line" />
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              tabIndex={0}
              className="group relative overflow-hidden rounded-xl border border-line bg-panel outline-none transition focus-visible:ring-2 focus-visible:ring-accent-soft md:hover:border-accent/60"
            >
              {project.image && (
                <img
                  src={project.image}
                  alt={`${project.title} cover`}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
              )}

              {project.image && (
                <span className="pointer-events-none absolute bottom-3 right-4 hidden rounded-full bg-ink/70 px-3 py-1 text-[11px] uppercase tracking-widest text-subtle transition-opacity md:block md:group-hover:opacity-0 md:group-focus-within:opacity-0">
                  Hover for details
                </span>
              )}

              <div
                className={`flex flex-col gap-3 p-5 ${
                  project.image
                    ? 'md:absolute md:inset-0 md:justify-center md:overflow-y-auto md:bg-ink/90 md:opacity-0 md:backdrop-blur-sm md:transition-opacity md:duration-300 md:group-hover:opacity-100 md:group-focus-within:opacity-100'
                    : ''
                }`}
              >
                <h3 className="text-lg font-bold text-white">
                  {project.title}
                </h3>

                <p className="text-[13px] leading-snug text-subtle">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] text-accent-soft"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-5 text-sm">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-white transition hover:text-aws"
                  >
                    Code ↗
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-white transition hover:text-aws"
                    >
                      Live ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}