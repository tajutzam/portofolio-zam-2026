const education = [
  {
    period: "2021 – 2025",
    degree: "D4 Teknik Informatika",
    institution: "Politeknik Negeri Jember",
    location: "Jember, East Java",
    notes: [
      "Applied computer science program with focus on software engineering.",
      "Active at JTI Innovation Center as backend developer intern.",
    ],
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">

        <span className="label block mb-12">Education</span>

        <div className="flex flex-col">
          {education.map((item, i) => (
            <div
              key={i}
              className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-4 sm:gap-10 py-7 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              {/* Left: period + location */}
              <div className="flex flex-col gap-1 pt-0.5">
                <span className="font-mono text-xs font-medium" style={{ color: "var(--fg)" }}>
                  {item.period}
                </span>
                <span className="font-mono text-[11px]" style={{ color: "var(--fg-dimmer)" }}>
                  {item.location}
                </span>
              </div>

              {/* Right: degree + institution + notes */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-sm font-semibold" style={{ color: "var(--fg)" }}>
                    {item.degree}
                  </h3>
                  <span className="text-sm" style={{ color: "var(--accent)" }}>
                    {item.institution}
                  </span>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {item.notes.map((note, j) => (
                    <li
                      key={j}
                      className="text-sm leading-relaxed flex items-start gap-2"
                      style={{ color: "var(--fg-dim)" }}
                    >
                      <span className="mt-[6px] shrink-0 h-px w-3 inline-block" style={{ background: "var(--border-strong)" }} />
                      {note}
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
