const projects = [
  {
    index: "01",
    name: "DKantin",
    client: "Jember State Polytechnic",
    description:
      "Campus canteen system for Jember State Polytechnic. Backend REST API with bearer token auth, managing orders and transactions across the institution.",
    role: "Fullstack",
    stack: ["Laravel", "PHP", "REST API"],
    link: "https://dikantin.com/",
    linkLabel: "dikantin.com",
    featured: true,
  },
  {
    index: "02",
    name: "SIBARU",
    client: "Rutan Boyolali",
    description:
      "QR-code inmate proposal system for a detention center. Replaced paper workflows — digitized submission and tracking, improved data accuracy.",
    role: "Fullstack",
    stack: ["Laravel", "PHP", "QR Code", "MySQL"],
    link: "https://sibaru.web.id",
    linkLabel: "sibaru.web.id",
    featured: false,
  },
  {
    index: "03",
    name: "Social Media Management System",
    client: "ADS Digital Partner",
    description:
      "Backend for a social media management platform: scraping pipelines via Apify, workflow automation with n8n, TypeScript/Express API layer.",
    role: "Backend",
    stack: ["TypeScript", "Express", "Apify", "n8n", "PostgreSQL"],
    link: null,
    linkLabel: null,
    featured: false,
  },
  {
    index: "04",
    name: "Daily Inpatient Census",
    client: "Reda Bolo Regional Hospital",
    description:
      "Medical records system for managing patient admissions, discharges, and inpatient data for hospital reporting.",
    role: "Fullstack",
    stack: ["Laravel", "PHP", "MySQL"],
    link: null,
    linkLabel: null,
    featured: false,
  },
  {
    index: "05",
    name: "Ray Souvenir",
    client: "Ray Souvenir, Bandung",
    description:
      "Company profile with CMS for a souvenir shop. Client manages products and content independently after handoff.",
    role: "Fullstack",
    stack: ["Laravel", "PHP", "CMS"],
    link: "https://raysouvenir.com",
    linkLabel: "raysouvenir.com",
    featured: false,
  },
  {
    index: "06",
    name: "Inovanet",
    client: "PT. Inova Net Perkasa",
    description:
      "Company profile website for an Internet Service Provider (ISP), featuring service packages, network coverage information, and client onboarding inquiry.",
    role: "Fullstack",
    stack: ["Laravel", "PHP", "Tailwind CSS"],
    link: "https://inovanet.id",
    linkLabel: "inovanet.id",
    featured: false,
  },
  {
    index: "07",
    name: "Career Counseling API",
    client: "JTI Innovation Center",
    description:
      "REST API for a campus career counseling app — JWT auth, email verification, session management.",
    role: "Backend",
    stack: ["Laravel", "JWT", "MySQL"],
    link: null,
    linkLabel: null,
    featured: false,
  },
];

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">

        <div className="flex items-baseline justify-between mb-12">
          <span className="label">Projects</span>
          <span className="font-mono text-[11px]" style={{ color: "var(--fg-dimmer)" }}>
            {projects.length} total
          </span>
        </div>

        {/* Featured */}
        {featured && (
          <article
            className="mb-12 pb-12 border-b group"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-6 items-start">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px]" style={{ color: "var(--fg-dimmer)" }}>
                    {featured.index}
                  </span>
                  <span
                    className="font-mono text-[11px] px-1.5 py-0.5"
                    style={{ background: "var(--accent)", color: "var(--bg)", fontSize: "0.6rem", letterSpacing: "0.1em" }}
                  >
                    FEATURED
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: "var(--fg)" }}>
                  {featured.name}
                </h3>

                <p className="text-sm leading-relaxed max-w-md" style={{ color: "var(--fg-dim)" }}>
                  {featured.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-1">
                  {featured.stack.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2 py-0.5 border"
                      style={{ borderColor: "var(--border-strong)", color: "var(--fg-dimmer)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-1">
                  <span className="font-mono text-[11px]" style={{ color: "var(--fg-dimmer)" }}>
                    {featured.client}
                  </span>
                  {featured.link && (
                    <a
                      href={featured.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] transition-colors duration-200"
                      style={{ color: "var(--accent)" }}
                    >
                      {featured.linkLabel} ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Rest of projects */}
        <div className="flex flex-col">
          {rest.map((project, i) => (
            <article
              key={project.index}
              className="py-6 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-[40px_1fr_auto] gap-4 items-start">
                {/* Index */}
                <span className="font-mono text-[11px] pt-0.5" style={{ color: "var(--fg-dimmer)" }}>
                  {project.index}
                </span>

                {/* Main */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h3 className="text-base font-semibold" style={{ color: "var(--fg)" }}>
                      {project.name}
                    </h3>
                    <span className="font-mono text-[11px]" style={{ color: "var(--fg-dimmer)" }}>
                      {project.client}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed max-w-md" style={{ color: "var(--fg-dim)" }}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {project.stack.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2 py-0.5 border"
                        style={{ borderColor: "var(--border-strong)", color: "var(--fg-dimmer)" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Link */}
                <div className="sm:text-right">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] transition-colors duration-200"
                      style={{ color: "var(--accent)" }}
                    >
                      {project.linkLabel} ↗
                    </a>
                  ) : (
                    <span className="font-mono text-[11px]" style={{ color: "var(--fg-dimmer)" }}>
                      Private
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
