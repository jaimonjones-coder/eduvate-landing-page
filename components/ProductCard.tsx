import type { ProductCard as ProductCardType } from "@/lib/products";

const statusStyles: Record<ProductCardType["status"], string> = {
  New: "border-lab-gold/50 bg-lab-gold/15 text-lab-gold",
  Featured: "border-lab-cyan/50 bg-lab-cyan/15 text-lab-cyan",
  Updated: "border-lab-teal/50 bg-lab-teal/15 text-lab-teal",
  "Coming Soon": "border-lab-purple/50 bg-lab-purple/15 text-lab-purple"
};

export function ProductCard({ product }: { product: ProductCardType }) {
  return (
    <article className="card-panel flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-lab-cyan/40 hover:bg-white/[0.075]">
      <div className="relative border-b border-white/10 bg-lab-ink/50 p-3">
        <img
          src={product.screenshot}
          alt={product.altText}
          className="aspect-[16/10] w-full rounded-2xl border border-white/10 bg-lab-ink/70 object-contain p-1"
        />
        <div className="absolute left-5 top-5 flex flex-wrap gap-2">
          <span className={`rounded-full border px-2.5 py-1 text-xs font-black uppercase tracking-[0.15em] ${statusStyles[product.status]}`}>
            {product.status}
          </span>
          <span className="rounded-full border border-white/15 bg-lab-ink/80 px-2.5 py-1 text-xs font-black uppercase tracking-[0.15em] text-white">
            {product.priceType}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-lab-purple">{product.category}</p>
        <h3 className="mt-2 text-xl font-black leading-tight text-white">{product.title}</h3>
        <p className="mt-3 text-sm leading-6 text-lab-muted">{product.shortDescription}</p>

        <div className="mt-5">
          <h4 className="text-sm font-black text-white">Best for</h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.bestFor.slice(0, 4).map((item) => (
              <span key={item} className="rounded-full bg-white/[0.07] px-3 py-1 text-xs font-bold text-lab-muted">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <h4 className="text-sm font-black text-white">Includes</h4>
          <ul className="mt-2 space-y-2 text-sm text-lab-muted">
            {product.includes.slice(0, 5).map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lab-teal" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 rounded-2xl border border-lab-teal/20 bg-lab-teal/10 p-3 text-sm font-semibold leading-6 text-lab-teal">
          {product.techNote}
        </p>

        <div className="mt-auto pt-5">
          <a href={product.tptUrl} target="_blank" rel="noreferrer" className="primary-link w-full">
            View on TPT
            <span className="sr-only">, opens in a new tab</span>
          </a>
        </div>
      </div>
    </article>
  );
}
