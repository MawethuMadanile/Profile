export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-6 pt-24 md:grid-cols-2">
        <div className="relative z-10 py-12">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-muted">
            Software · Cloud · AI
          </p>

          <h1 className="font-display text-silver text-7xl uppercase leading-[0.9] md:text-8xl lg:text-9xl">
            Mawethu
            <br />
            Madanile
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-white md:text-2xl">
            Junior Software Engineer
          </h2>

          <p className="mt-4 max-w-md text-subtle">
            I design and deploy cloud-based AI applications with Python,
            FastAPI, Docker and AWS. I've completed my Diploma in Software
            Development at WeThinkCode_ and graduated from the AWS re/Start
            programme, and I'm looking for a junior software, cloud and AI
            role.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition hover:brightness-125"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-md border border-line px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-accent hover:bg-accent/10"
            >
              Contact me
            </a>
          </div>
        </div>

        <div className="relative flex items-end justify-center md:justify-end">
          {/* squid-ink glow */}
          <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-squid/60 blur-3xl" />

          {/* thin ring */}
          <div className="absolute right-0 top-1/2 hidden h-[26rem] w-[26rem] -translate-y-1/2 rounded-full border border-accent/30 md:block lg:h-[30rem] lg:w-[30rem]" />
          <span className="absolute right-6 top-[38%] hidden text-2xl text-aws md:block">
            ✦
          </span>

          <img
            src="/public.png"
            alt="Mawethu Madanile"
            className="relative max-h-[70vh] w-auto object-contain md:max-h-[88vh] [mask-image:linear-gradient(to_top,transparent,black_25%)]"
          />

          {/* availability tag */}
          <div className="absolute bottom-10 right-0 text-right">
            <p className="text-[10px] uppercase tracking-[0.25em] text-aws">
              Available for
            </p>
            <p className="font-display text-silver text-3xl uppercase">
              Junior roles
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}