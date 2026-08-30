const stack = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "PHP", "Java", "Python"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "Laravel", "Spring Boot", "CodeIgniter"],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "Bootstrap 5", "Flutter"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "MySQL", "Redis"],
  },
  {
    category: "Infrastructure",
    items: ["Docker", "Linux", "Nginx", "Vercel"],
  },
  {
    category: "Automation",
    items: ["n8n", "Apify", "EnsembleData"],
  },
];

export default function Stack() {
  return (
    <section
      id="stack"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-10 sm:gap-20">

          <div>
            <span className="label">Stack</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10">
            {stack.map((group) => (
              <div key={group.category} className="flex flex-col gap-3">
                <span
                  className="font-mono text-[11px] pb-2 border-b"
                  style={{ color: "var(--accent)", borderColor: "var(--border-strong)", letterSpacing: "0.1em", textTransform: "uppercase" }}
                >
                  {group.category}
                </span>
                <ul className="flex flex-col gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm" style={{ color: "var(--fg-dim)" }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
