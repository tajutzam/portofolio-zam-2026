const experience = [
  {
    period: "Jun 2025 – Now",
    role: "Middle Backend Developer",
    company: "ADS Digital Partner",
    type: "Fulltime",
    location: "Surabaya",
    bullets: [
      "Social media management system — Express + TypeScript.",
      "Scraping pipelines via Apify and EnsembleData.",
      "Workflow automation with n8n.",
      "API optimization for scale and query efficiency.",
    ],
  },
  {
    period: "2024 – Now",
    role: "Owner / Fullstack Dev",
    company: "Tajoki",
    type: "Independent",
    location: "Jember",
    bullets: [
      "Freelance software practice for web & mobile.",
      "Company profiles, dashboards, POS, API integrations.",
      "Laravel, Node.js, Spring Boot.",
    ],
  },
  {
    period: "Sep 2024 – Jan 2025",
    role: "Full Stack Developer",
    company: "ADS Digital Partner",
    type: "Internship",
    location: "Surabaya",
    bullets: ["Proposal submission module — Laravel + Filament."],
  },
  {
    period: "Sep 2023 – Jan 2024",
    role: "Backend Developer",
    company: "JTI Innovation Center",
    type: "Internship",
    location: "Jember",
    bullets: [
      "Career counseling REST API — Laravel, JWT, email verification.",
      "Campus canteen payment system.",
    ],
  },
  {
    period: "2023 – 2024",
    role: "Fullstack Developer",
    company: "Puskesmas Projects",
    type: "Freelance",
    location: "East Java",
    bullets: ["Health center data management and online payment systems."],
  },
  {
    period: "Mar – Jun 2023",
    role: "Android Developer",
    company: "PT. Sarongan Tourism IDN",
    type: "Freelance",
    location: "Banyuwangi",
    bullets: ["Tourism app — ticket booking and rental, built with Flutter."],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">

        <span className="label block mb-12">Experience</span>

        <div className="flex flex-col">
          {experience.map((item, i) => (
            <div
              key={i}
              className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-4 sm:gap-10 py-7 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              {/* Left: period + meta */}
              <div className="flex flex-col gap-1 pt-0.5">
                <span className="font-mono text-xs font-medium" style={{ color: "var(--fg)" }}>
                  {item.period}
                </span>
                <span className="font-mono text-[11px]" style={{ color: "var(--fg-dimmer)" }}>
                  {item.type}
                </span>
                <span className="font-mono text-[11px]" style={{ color: "var(--fg-dimmer)" }}>
                  {item.location}
                </span>
              </div>

              {/* Right: role + company + bullets */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-sm font-semibold" style={{ color: "var(--fg)" }}>
                    {item.role}
                  </h3>
                  <span className="text-sm" style={{ color: "var(--accent)" }}>
                    {item.company}
                  </span>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {item.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="text-sm leading-relaxed flex items-start gap-2"
                      style={{ color: "var(--fg-dim)" }}
                    >
                      <span className="mt-[6px] shrink-0 h-px w-3 inline-block" style={{ background: "var(--border-strong)" }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
