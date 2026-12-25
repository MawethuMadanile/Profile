export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} Mawethu Madanile. Built with React,
          TypeScript and Tailwind CSS.
        </p>
        <a href="#" className="transition hover:text-aws">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}