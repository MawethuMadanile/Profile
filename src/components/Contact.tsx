import { useState } from 'react'

const email = 'mawe2mad@gmail.com'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copy my email address:', email)
    }
  }

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-10 flex items-center gap-4 text-2xl font-bold text-white">
          <span className="text-aws">05.</span> Get in touch
          <span className="h-px flex-1 bg-line" />
        </h2>

        <div className="rounded-2xl border border-line bg-panel p-8 text-center md:p-12">
          <p className="font-display text-silver text-5xl uppercase leading-none md:text-6xl">
            Let's build something
          </p>

          <p className="mx-auto mt-5 max-w-xl text-subtle">
            I'm open to junior software, cloud and AI engineering roles.
            Whether you have a question or just want to say hi, my inbox is
            open.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${email}?subject=Hello%20Mawethu`}
              className="rounded-md bg-accent px-7 py-3 text-sm font-medium text-white transition hover:bg-aws hover:text-ink"
            >
              Say hello
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="rounded-md border border-line px-5 py-3 text-sm text-subtle transition hover:border-aws hover:text-aws"
            >
              {copied ? 'Copied ✓' : `Copy ${email}`}
            </button>
          </div>

          <div className="mt-10 flex justify-center gap-8 text-sm">
            <a
              href="https://www.linkedin.com/in/mawethu-madanile-102818262"
              target="_blank"
              rel="noreferrer"
              className="text-subtle transition hover:text-aws"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/MawethuMadanile"
              target="_blank"
              rel="noreferrer"
              className="text-subtle transition hover:text-aws"
            >
              GitHub ↗
            </a>
            <a
              href="/Mawethu-Madanile-CV.pdf"
              download="Mawethu-Madanile-CV.pdf"
              className="text-subtle transition hover:text-aws"
            >
              CV ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}