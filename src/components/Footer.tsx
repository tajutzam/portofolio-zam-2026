export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="border-t"
      style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <span className="font-mono text-[11px]" style={{ color: "var(--fg-dimmer)" }}>
          © {year} Mohammad Tajut Zamzami
        </span>
        <span className="font-mono text-[11px]" style={{ color: "var(--fg-dimmer)" }}>
          Banyuwangi, East Java
        </span>
      </div>
    </footer>
  );
}
