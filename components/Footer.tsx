import { CONTACT_EMAIL, TPT_STORE_LINK } from "@/lib/products";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-lab-ink/80 py-10">
      <div className="container-shell flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-lg font-black text-white">Eduvate Classroom Apps</p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-lab-muted">
            Teacher-built AP Psychology classroom apps for research methods, writing practice, data interpretation, science practices, review, and classroom routines. Eduvate resources are not officially endorsed by or affiliated with the College Board.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href={TPT_STORE_LINK} target="_blank" rel="noreferrer" className="secondary-link">
            Browse the TPT Store
            <span className="sr-only">, opens in a new tab</span>
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="secondary-link">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
