export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-10 flex items-center gap-4 text-2xl font-bold text-white">
          <span className="text-aws">01.</span> About me
          <span className="h-px flex-1 bg-line" />
        </h2>

        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-4 text-subtle">
            <p>
              Since March 2024 I've been building cloud-based AI applications
              with Python and FastAPI. I integrate AI models through APIs like
              OpenAI and Hugging Face, containerize everything with Docker,
              and deploy on AWS using EC2, S3 and IAM, with CI/CD pipelines
              through GitHub Actions.
            </p>
            <p>
              I completed my Diploma in Software Development at WeThinkCode_,
              where I also volunteered as a placement facilitator, helping
              fellow students with CVs, interview prep and job applications.
              In December 2026 I graduated from the AWS re/Start programme.
              I'm looking for a role where I can keep growing in software,
              cloud and AI engineering.
            </p>
          </div>

          <ul className="space-y-4 rounded-xl border border-line bg-panel p-6 text-slate-300">
            <li>
              <span className="text-aws">▹</span> Based in Johannesburg, South
              Africa
            </li>
            <li>
              <span className="text-aws">▹</span> Completed Diploma in
              Software Development, WeThinkCode_ (Sep 2025 – Dec 2026)
            </li>
            <li>
              <span className="text-aws">▹</span> AWS re/Start graduate
              (December 2026)
            </li>
            <li>
              <span className="text-aws">▹</span> Harvard CS50 (in progress)
            </li>
            <li>
              <span className="text-aws">▹</span> AWS Educate: 8 training
              badges plus Emerging Talent Community member
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}