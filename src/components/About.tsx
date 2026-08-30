export default function About() {
  return (
    <section
      id="about"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-10 sm:gap-20">

          {/* Left column: label + facts */}
          <div className="flex flex-col gap-8">
            <span className="label">About</span>

            <div className="flex flex-col gap-5">
              {[
                { key: "Location", val: "Surabaya, East Java" },
                { key: "Focus", val: "Backend · API · Automation" },
                // { key: "Status", val: "Open to work" },
              ].map(({ key, val }) => (
                <div key={key}>
                  <p className="label mb-1">{key}</p>
                  <p className="text-sm" style={{ color: "var(--fg-dim)" }}>{val}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: text */}
          <div className="flex flex-col gap-5 max-w-lg">
            <p className="text-base leading-[1.8]" style={{ color: "var(--fg)" }}>
              I started learning to code in early 2021 at Jember State Polytechnic,
              working through algorithms and data structures in Java before expanding
              into web and mobile development.
            </p>
            <p className="text-base leading-[1.8]" style={{ color: "var(--fg-dim)" }}>
              Most of my work lives on the backend — building REST APIs, designing
              database schemas, automating workflows, and integrating third-party
              services. I gravitate toward problems that require thinking through
              systems, not just shipping features.
            </p>
            <p className="text-base leading-[1.8]" style={{ color: "var(--fg-dim)" }}>
              Right now I&apos;m building social media management tooling at ADS Digital
              Partner — scraping pipelines with Apify, workflow automation with n8n,
              and API services in TypeScript. On the side, I run Tajoki, a freelance
              practice where I help businesses build and repair software.
            </p>

            <a
              href="mailto:mohammadtajutzamzami07@gmail.com"
              className="mt-2 inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200"
              style={{ color: "var(--accent)" }}
            >
              Get in touch
              <span aria-hidden="true">→</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
