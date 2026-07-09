import { ProductCard } from "@/components/ProductCard";
import { featuredProduct } from "@/lib/products";

export function FeaturedProduct() {
  return (
    <section id="new" className="section-shell">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="chip mb-4 text-lab-gold">New from Eduvate</p>
          <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">A rotating spotlight for the latest classroom-ready release.</h2>
          <p className="mt-4 text-lg leading-8 text-lab-muted">
            Explore the latest AP Psychology classroom app release, free product drop, or featured classroom-ready product pack.
          </p>
          <div className="mt-6 rounded-3xl border border-lab-gold/20 bg-lab-gold/10 p-5">
            <h3 className="text-xl font-black text-white">Current spotlight: AP Psychology FRQ Bucket Challenge</h3>
            <p className="mt-3 leading-7 text-lab-muted">
              Turn AP Psychology FRQ practice into an interactive classroom challenge. Students sort, apply, explain, and review course concepts through a structured game-style experience designed for partner practice, solo review, and class debriefs.
            </p>
          </div>
        </div>
        <ProductCard product={featuredProduct} />
      </div>
    </section>
  );
}
