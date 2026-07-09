import { FREE_APPS_LINK, freeProducts } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export function FreeApps() {
  return (
    <section id="free-apps" className="section-shell">
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="chip mb-4 text-lab-teal">Free-first trust path</p>
          <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">Start with free AP Psychology classroom apps.</h2>
          <p className="mt-4 text-lg leading-8 text-lab-muted">
            Try a free no-login classroom app before choosing a full product pack. Eduvate starter tools are designed for quick classroom use, skill practice, and low-prep AP Psychology review.
          </p>
        </div>
        <a href={FREE_APPS_LINK} target="_blank" rel="noreferrer" className="secondary-link w-fit">
          View Free Apps on TPT
          <span className="sr-only">, opens in a new tab</span>
        </a>
      </div>

      <div className="panel mb-8 grid gap-5 p-5 lg:grid-cols-[0.85fr_1.15fr] lg:p-8">
        <div>
          <span className="rounded-full border border-lab-gold/30 bg-lab-gold/10 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-lab-gold">
            Free Starter Apps
          </span>
          <h3 className="mt-4 text-2xl font-black text-white">A low-risk way to see the workflow.</h3>
          <p className="mt-3 leading-7 text-lab-muted">
            New to Eduvate? Start with a free classroom app that lets you see the workflow, app style, and teacher materials before buying a full product pack.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {["Bell ringers", "Station rotations", "Review days", "Skill refreshers", "First-look product trials"].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 text-sm font-bold text-lab-muted">
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {freeProducts.map((product) => (
          <ProductCard key={product.title} product={product} />
        ))}
      </div>
    </section>
  );
}
