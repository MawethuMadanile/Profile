import { certifications } from '../data/certifications'

const certificates = certifications.filter((c) => c.kind === 'certificate')
const badges = certifications.filter((c) => c.kind === 'badge')

export default function Certifications() {
  return (
    <section id="certifications" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-10 flex items-center gap-4 text-2xl font-bold text-white">
          <span className="text-aws">04.</span> Certifications
          <span className="h-px flex-1 bg-line" />
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {certificates.map((cert) =>
            cert.image ? (
              <a
                key={cert.title}
                href={cert.image}
                target="_blank"
                rel="noreferrer"
                className="group relative block overflow-hidden rounded-xl border border-line bg-panel outline-none transition focus-visible:ring-2 focus-visible:ring-accent-soft md:hover:border-accent/60"
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  className="aspect-[4/3] w-full bg-ink object-contain"
                />

                <div className="flex flex-col gap-1.5 p-4 md:absolute md:inset-0 md:justify-center md:overflow-y-auto md:bg-ink/90 md:opacity-0 md:backdrop-blur-sm md:transition-opacity md:duration-300 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                  <p className="text-xs uppercase tracking-widest text-aws">
                    {cert.issuer}
                  </p>
                  <h3 className="text-base font-bold text-white">
                    {cert.title}
                  </h3>
                  {cert.date && (
                    <p className="text-sm text-muted">{cert.date}</p>
                  )}
                  {cert.description && (
                    <p className="line-clamp-3 text-[13px] leading-snug text-subtle">
                      {cert.description}
                    </p>
                  )}
                  <span className="mt-1 text-sm font-medium text-accent-soft">
                    View certificate ↗
                  </span>
                </div>
              </a>
            ) : (
              <div
                key={cert.title}
                className="flex flex-col justify-center gap-1.5 rounded-xl border border-line border-l-4 border-l-aws bg-panel p-5"
              >
                <p className="text-xs uppercase tracking-widest text-aws">
                  {cert.issuer}
                </p>
                <h3 className="text-base font-bold text-white">{cert.title}</h3>
                {cert.date && <p className="text-sm text-muted">{cert.date}</p>}
              </div>
            ),
          )}
        </div>

        <h3 className="mb-6 mt-16 text-sm uppercase tracking-[0.25em] text-muted">
          AWS Educate · {badges.length} badges
        </h3>

        <div className="grid grid-cols-3 gap-4 sm:grid-cols-5">
          {badges.map((badge) => (
            <div
              key={badge.title}
              tabIndex={0}
              className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-panel p-4 outline-none transition hover:border-accent/60 focus-visible:ring-2 focus-visible:ring-accent-soft"
            >
              <img
                src={badge.image}
                alt={`${badge.title} badge`}
                loading="lazy"
                className="h-full w-full object-contain"
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-ink/90 p-3 text-center opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <p className="text-[10px] uppercase tracking-widest text-aws">
                  {badge.issuer}
                </p>
                <p className="text-sm font-semibold leading-tight text-white">
                  {badge.title}
                </p>
                {badge.description && (
                  <p className="text-xs text-muted">{badge.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}