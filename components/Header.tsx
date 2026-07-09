import { TPT_STORE_LINK } from "@/lib/products";

const navItems = [
  { label: "Free Apps", href: "#free-apps" },
  { label: "New Releases", href: "#new" },
  { label: "Collections", href: "#collections" },
  { label: "Why Eduvate", href: "#why" },
  { label: "Join Updates", href: "#updates" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-lab-ink/86 backdrop-blur-xl">
      <div className="container-shell flex min-h-16 items-center justify-between gap-4">
        <a href="#top" className="group flex items-center gap-3" aria-label="Eduvate Classroom Apps home">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-lab-cyan/40 bg-lab-cyan/10 text-sm font-black text-lab-cyan shadow-glow">
            E
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold tracking-wide text-white">Eduvate</span>
            <span className="block text-xs font-semibold text-lab-muted">Classroom Apps</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-lab-muted transition hover:bg-white/[0.07] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href={TPT_STORE_LINK} target="_blank" rel="noreferrer" className="primary-link whitespace-nowrap">
          Browse the TPT Store
          <span className="sr-only">, opens in a new tab</span>
        </a>
      </div>
    </header>
  );
}
