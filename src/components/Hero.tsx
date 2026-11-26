export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-6 pt-24 md:grid-cols-2">
        <div className="relative z-10 py-12">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-slate-400">
            Cloud &amp; AI engineering
          </p>

          <h1 className="font-display text-silver text-7xl uppercase leading-[0.9] md:text-8xl lg:text-9xl">
            Mawethu
            <br />
            Madanile
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-white md:text-2xl">
            Junior Cloud &amp; AI Engineer
          </h2>

          <p className="mt-4 max-w-md text-slate-400">
            I design and deploy cloud-based AI applications with Python,
            FastAPI, Docker and AWS. I'm finishing my Software Engineering
            qualification at WeThinkCode_ and looking for a role in cloud and
            AI engineering.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition hover:bg-accent-soft"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-md border border-white/20 px-6 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/5"
            >
              Contact me
            </a>
          </div>
        </div>

        <div className="relative flex items-end justify-center md:justify-end">
          {/* soft grey glow */}
          <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-slate-300/10 blur-3xl" />

          {/* thin silver ring */}
          <div className="absolute right-0 top-1/2 hidden h-[26rem] w-[26rem] -translate-y-1/2 rounded-full border border-white/15 md:block lg:h-[30rem] lg:w-[30rem]" />
          <span className="absolute right-6 top-[38%] hidden text-2xl text-white/60 md:block">
            ✦
          </span>

          <img
            src="/public.png"
            alt="Mawethu Madanile"
            className="relative max-h-[70vh] w-auto object-contain md:max-h-[88vh] [mask-image:linear-gradient(to_top,transparent,black_25%)]"
          />

          {/* availability tag */}
          <div className="absolute bottom-10 right-0 text-right">
            <p className="text-[10px] uppercase tracking-[0.25em] text-slate-400">
              Available for
            </p>
            <p className="font-display text-3xl uppercase text-silver">
              Junior roles
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
