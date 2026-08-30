const links = [
  {
    label: "Email",
    value: "mohammadtajutzamzami07@gmail.com",
    href: "mailto:mohammadtajutzamzami07@gmail.com",
  },
  {
    label: "GitHub",
    value: "@tajutzam",
    href: "https://github.com/tajutzam",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Mohammad Tajut Zamzami",
    href: "https://www.linkedin.com/in/mohammad-tajut-zam-zami/",
    external: true,
  },
  {
    label: "Instagram",
    value: "@zam.jv",
    href: "https://www.instagram.com/zam.jv/",
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t"
      style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-28">
        <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-10 sm:gap-20">

          <span className="label self-start">Contact</span>

          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight"
                style={{ color: "var(--fg)" }}
              >
                Have a project
                <br />
                worth building?
              </h2>
              <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--fg-dim)" }}>
                Available for contract work and new opportunities.
              </p>
            </div>

            <div className="flex flex-col max-w-md">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between py-4 border-b transition-colors duration-200"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span
                    className="font-mono text-[11px] tracking-widest uppercase transition-colors duration-200 group-hover:text-[var(--accent)]"
                    style={{ color: "var(--fg-dimmer)" }}
                  >
                    {l.label}
                  </span>
                  <span
                    className="text-sm font-medium transition-colors duration-200 group-hover:text-[var(--accent)]"
                    style={{ color: "var(--fg)" }}
                  >
                    {l.value}
                    {l.external && (
                      <span className="ml-1 opacity-40">↗</span>
                    )}
                  </span>
                </a>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
