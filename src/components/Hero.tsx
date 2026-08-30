import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative max-w-5xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 overflow-hidden">

      {/* Decorative background text */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-4 top-0 text-[18vw] sm:text-[14rem] font-bold leading-none tracking-tighter opacity-[0.03] text-[var(--fg)]"
      >
        ZAM
      </span>

      {/* Two-column layout: text left, photo right */}
      <div className="relative grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-12 sm:gap-16 items-start">

        {/* Left: content */}
        <div className="flex flex-col gap-10 max-w-2xl">

          
          {/* Headline */}
          <div className="flex flex-col gap-5">
            <h1 className="text-5xl sm:text-7xl font-bold leading-[0.95] tracking-tight text-[var(--fg)]">
              Mohammad<br />
              <span style={{ color: "var(--accent)" }}>Tajut</span>{" "}
              Zamzami
            </h1>

            <p className="text-lg sm:text-xl leading-relaxed max-w-lg font-light" style={{ color: "var(--fg-dim)" }}>
              Backend developer. I build the systems that run underneath — APIs,
              automation pipelines, data workflows, and the glue between services.
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 flex-wrap">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium tracking-wide transition-colors duration-200 bg-[var(--fg)] text-[var(--bg)] hover:bg-[var(--accent)]"
            >
              View Projects
              <span aria-hidden="true" className="text-xs opacity-60">↓</span>
            </a>
            <a
              href="https://github.com/tajutzam"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 border text-sm font-medium transition-colors duration-200 border-[var(--border-strong)] text-[var(--fg-dim)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              GitHub
            </a>
            <a
              href="mailto:mohammadtajutzamzami07@gmail.com"
              className="inline-flex items-center px-5 py-2.5 border text-sm font-medium transition-colors duration-200 border-[var(--border-strong)] text-[var(--fg-dim)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Email
            </a>
          </div>

          {/* Current stack */}
          <div className="pt-6 border-t" style={{ borderColor: "var(--border)" }}>
            <p className="font-mono text-[11px] tracking-widest uppercase mb-2" style={{ color: "var(--fg-dimmer)" }}>
              Currently working with
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              {["TypeScript", "Node.js", "Express", "Laravel", "Spring Boot", "PostgreSQL", "Docker", "n8n"].map((t) => (
                <span key={t} className="font-mono text-xs" style={{ color: "var(--fg-dim)" }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

        </div>

        <div className="hidden sm:flex flex-col items-end gap-3 pt-2">
          <div
            className="relative w-80 h-80 shrink-0 overflow-hidden"
            style={{ outline: "1px solid var(--border-strong)" }}
          >
            <Image
              src="/zam.jpg"
              alt="Mohammad Tajut Zamzami"
              fill
              sizes="500px"
              className="object-cover object-top grayscale"
              priority
            />
            <div
              className="absolute inset-0 mix-blend-multiply"
              style={{ background: "var(--accent)", opacity: 0.08 }}
            />
          </div>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--fg-dimmer)" }}>
            Banyuwangi, 2002
          </span>
        </div>

      </div>
    </section>
  );
}
