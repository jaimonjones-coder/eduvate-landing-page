import { CONTACT_EMAIL, GOOGLE_FORM_UPDATE_LIST_LINK, TPT_STORE_LINK } from "@/lib/products";

export function EmailSignup() {
  return (
    <section id="updates" className="section-shell">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
        <div className="panel p-6 sm:p-8 lg:p-10">
          <p className="chip mb-4 text-lab-teal">Owned update list</p>
          <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">Join Eduvate AP Psychology Teacher Updates</h2>
          <p className="mt-5 text-lg leading-8 text-lab-muted">
            Join the Eduvate update list for new AP Psychology classroom app releases, free product drops, and occasional teacher-built classroom tool updates.
          </p>
          <p className="mt-4 rounded-2xl border border-lab-teal/20 bg-lab-teal/10 p-4 font-semibold leading-7 text-lab-teal">
            No weekly inbox overload — just practical updates when there is something useful to share.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={GOOGLE_FORM_UPDATE_LIST_LINK} target="_blank" rel="noreferrer" className="primary-link">
              Join the Update List
              <span className="sr-only">, opens in a new tab</span>
            </a>
            <a href={TPT_STORE_LINK} target="_blank" rel="noreferrer" className="secondary-link">
              Browse the TPT Store
              <span className="sr-only">, opens in a new tab</span>
            </a>
          </div>
          <p className="mt-5 text-sm leading-6 text-lab-muted">
            Eduvate uses this form to send occasional product and classroom-tool updates. To be removed from a manually managed list, email {CONTACT_EMAIL} with “Remove” in the subject line.
          </p>
        </div>

        <aside className="card-panel p-6 sm:p-8" aria-labelledby="contact-heading">
          <h3 id="contact-heading" className="text-2xl font-black text-white">Contact Eduvate</h3>
          <p className="mt-4 leading-7 text-lab-muted">
            Have a question about an Eduvate classroom app, printable backup, or product fit? Send a message and include the product name so help is easier to provide.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 inline-flex break-all text-lg font-black text-lab-cyan underline decoration-lab-cyan/30 underline-offset-4 hover:text-white">
            {CONTACT_EMAIL}
          </a>

          <div className="mt-8 rounded-3xl border border-white/10 bg-lab-ink/60 p-5">
            <h4 className="text-sm font-black uppercase tracking-[0.16em] text-lab-gold">V1.0A scope note</h4>
            <p className="mt-3 text-sm leading-6 text-lab-muted">
              This page is a brand home and TPT traffic path. It is not a login system, hosted product library, blog, newsletter platform, or custom software agency page.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
