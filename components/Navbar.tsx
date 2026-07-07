const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-slate-950/40 px-4 py-3 shadow-[0_0_80px_rgba(34,211,238,0.18)] backdrop-blur-xl sm:px-6">
        <a href="#home" className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
          Sreetama
        </a>
        <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20"
        >
          Let&apos;s Connect
        </a>
      </nav>
    </header>
  );
}
