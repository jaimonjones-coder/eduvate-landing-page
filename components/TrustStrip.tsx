const trustBadges = [
  "No student login required for standalone apps",
  "Teacher guide included",
  "Printable backup included",
  "Built for AP Psychology",
  "TPT-ready classroom packs"
];

export function TrustStrip() {
  return (
    <section aria-label="Eduvate classroom trust notes" className="container-shell pb-8">
      <div className="grid gap-3 rounded-3xl border border-white/10 bg-white/[0.045] p-3 sm:grid-cols-2 lg:grid-cols-5">
        {trustBadges.map((badge) => (
          <div key={badge} className="flex min-h-14 items-center justify-center rounded-2xl border border-lab-teal/20 bg-lab-teal/10 px-3 text-center text-sm font-bold text-lab-teal">
            {badge}
          </div>
        ))}
      </div>
    </section>
  );
}
