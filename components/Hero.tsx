import { FREE_APPS_LINK, GOOGLE_FORM_UPDATE_LIST_LINK, TPT_STORE_LINK } from "@/lib/products";

const previewTiles = [
  { title: "Research Methods Detective", tag: "Case File", accent: "border-lab-gold/50" },
  { title: "AAQ Writing Trainer", tag: "Writing Studio", accent: "border-lab-purple/50" },
  { title: "Science Practices Skill Sprint", tag: "Skill Sprint", accent: "border-lab-teal/50" },
  { title: "FRQ Bucket Challenge", tag: "Review Game", accent: "border-lab-cyan/50" }
];

export function Hero() {
  return (
    <section id="top" className="container-shell grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.02fr_0.98fr] lg:py-20">
      <div>
        <p className="chip mb-6 w-fit text-lab-teal">Eduvate builds teacher-ready AP Psychology classroom apps.</p>
        <h1 className="max-w-4xl text-balance text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
          Teacher-built AP Psychology classroom apps without the platform headache.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-lab-muted sm:text-xl">
          Eduvate creates no-login classroom tools that help AP Psychology students practice research methods, writing, data interpretation, science practices, and review through polished app-based activities teachers can actually use.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={TPT_STORE_LINK} target="_blank" rel="noreferrer" className="primary-link">
            Browse the TPT Store
            <span className="sr-only">, opens in a new tab</span>
          </a>
          <a href="#free-apps" className="secondary-link">
            Start with Free Apps
          </a>
          <a href={GOOGLE_FORM_UPDATE_LIST_LINK} target="_blank" rel="noreferrer" className="secondary-link">
            Join the Update List
            <span className="sr-only">, opens in a new tab</span>
          </a>
        </div>
      </div>

      <div className="panel relative overflow-hidden p-4 sm:p-5 lg:p-6" aria-label="Eduvate classroom app preview console">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lab-cyan/20 blur-3xl" />
        <div className="absolute -bottom-20 left-4 h-48 w-48 rounded-full bg-lab-purple/20 blur-3xl" />

        <div className="relative rounded-3xl border border-white/10 bg-lab-ink/80 p-4">
          <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-lab-cyan">Classroom App Lab</p>
              <h2 className="mt-1 text-xl font-black text-white">Launch Board</h2>
            </div>
            <span className="rounded-full border border-lab-teal/30 bg-lab-teal/10 px-3 py-1 text-xs font-bold text-lab-teal">
              No-login tools
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {previewTiles.map((tile, index) => (
              <div key={tile.title} className={`rounded-2xl border ${tile.accent} bg-white/[0.06] p-4 shadow-glow`}>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white/[0.08] px-2.5 py-1 text-[0.68rem] font-black uppercase tracking-[0.16em] text-lab-muted">
                    {tile.tag}
                  </span>
                  <span className="text-xs font-black text-lab-gold">0{index + 1}</span>
                </div>
                <h3 className="text-base font-black text-white">{tile.title}</h3>
                <div className="mt-4 h-2 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-lab-cyan" style={{ width: `${60 + index * 10}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {["Teacher guide", "Printable backup", "TPT-ready"].map((label) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center text-sm font-bold text-lab-muted">
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
