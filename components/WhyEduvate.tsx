const valueCards = [
  {
    title: "No-login classroom apps",
    copy: "Standalone app tools are designed to launch without student account setup, keeping the classroom workflow simple."
  },
  {
    title: "Built for AP Psychology reasoning",
    copy: "Products focus on research methods, writing, data interpretation, science practices, concept application, and review."
  },
  {
    title: "More purposeful than simple games",
    copy: "Activities are engaging, but still structured around explaining, applying, sorting, revising, and debriefing."
  },
  {
    title: "Teacher materials included",
    copy: "Most product packs include teacher setup support, student directions, debrief notes, and classroom-use guidance."
  },
  {
    title: "Printable backups ready",
    copy: "When technology gets in the way, printable support helps the activity remain usable in real classrooms."
  }
];

export function WhyEduvate() {
  return (
    <section id="why" className="section-shell">
      <div className="panel p-6 sm:p-8 lg:p-10">
        <div className="max-w-4xl">
          <p className="chip mb-4 text-lab-teal">Why Eduvate is different</p>
          <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">Built for real classroom constraints.</h2>
          <p className="mt-5 text-lg leading-8 text-lab-muted">
            Eduvate products are designed for real classrooms where time is limited, technology can be unpredictable, and teachers need more than a link. Most products include a no-login app, teacher setup guide, student directions, printable backup, and privacy/troubleshooting notes.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {valueCards.map((card, index) => (
            <article key={card.title} className="rounded-3xl border border-white/10 bg-lab-ink/55 p-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-lab-cyan/25 bg-lab-cyan/10 text-sm font-black text-lab-cyan">
                {index + 1}
              </span>
              <h3 className="mt-5 text-lg font-black text-white">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-lab-muted">{card.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
