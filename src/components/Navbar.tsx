import { useState } from 'react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
]

const cta =
  'rounded-full border border-line bg-panel px-5 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white transition hover:border-aws hover:bg-aws/10 hover:text-aws'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="flex items-center gap-2 text-base font-semibold tracking-wide text-white"
        >
          <span className="h-2.5 w-2.5 rounded-sm bg-aws" />
          Mawethu Madanile
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] text-subtle transition hover:text-aws"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className={cta}>
              Let's talk ↗
            </a>
          </li>
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="text-subtle md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col items-start gap-4 border-t border-line px-6 py-4 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-subtle transition hover:text-aws"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" onClick={() => setOpen(false)} className={cta}>
              Let's talk ↗
            </a>
          </li>
        </ul>
      )}
    </header>
  )
}