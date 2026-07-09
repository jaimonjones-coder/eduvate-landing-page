import { productCollections } from "@/lib/collections";

export function ProductCollections() {
  return (
    <section id="collections" className="section-shell">
      <div className="mb-9 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-4xl">
          <p className="chip mb-4 text-lab-cyan">Evergreen product system</p>
          <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">Explore AP Psychology classroom app collections.</h2>
          <p className="mt-4 text-lg leading-8 text-lab-muted">
            Collections keep the page useful as Eduvate grows. New product cards can rotate while these classroom skill categories stay stable.
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {productCollections.map((collection) => (
          <article key={collection.title} className="card-panel flex h-full flex-col p-5 transition hover:-translate-y-1 hover:border-lab-cyan/40 hover:bg-white/[0.075]">
            <h3 className="text-2xl font-black text-white">{collection.title}</h3>
            <p className="mt-3 leading-7 text-lab-muted">{collection.shortDescription}</p>

            <div className="mt-5 rounded-2xl border border-lab-gold/20 bg-lab-gold/10 p-4">
              <h4 className="text-sm font-black uppercase tracking-[0.16em] text-lab-gold">Teacher use case</h4>
              <p className="mt-2 text-sm leading-6 text-lab-muted">{collection.teacherUseCase}</p>
            </div>

            <div className="mt-5">
              <h4 className="text-sm font-black text-white">Student skill focus</h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {collection.studentSkillFocus.slice(0, 6).map((skill) => (
                  <span key={skill} className="rounded-full bg-white/[0.07] px-3 py-1 text-xs font-bold text-lab-muted">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <h4 className="text-sm font-black text-white">Example products</h4>
              <ul className="mt-2 space-y-2 text-sm text-lab-muted">
                {collection.exampleProducts.map((product) => (
                  <li key={product} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lab-cyan" />
                    <span>{product}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-5">
              <a href={collection.tptUrl} target="_blank" rel="noreferrer" className="secondary-link w-full">
                {collection.cta}
                <span className="sr-only">, opens in a new tab</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
