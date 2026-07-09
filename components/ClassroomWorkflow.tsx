const steps = [
  {
    title: "Open the app",
    copy: "Launch the standalone classroom tool from the product pack or shared file."
  },
  {
    title: "Project or share",
    copy: "Use it whole-class, with partners, in stations, or as independent practice when appropriate."
  },
  {
    title: "Students complete the challenge",
    copy: "Students apply, explain, sort, interpret, revise, or review through the app-based workflow."
  },
  {
    title: "Use the teacher support",
    copy: "Guide the debrief with the teacher guide, key, notes, or recommended discussion path."
  },
  {
    title: "Keep a backup ready",
    copy: "Use the printable backup when devices, access, or classroom timing gets unpredictable."
  }
];

export function ClassroomWorkflow() {
  return (
    <section className="section-shell">
      <div className="mb-9 max-w-4xl">
        <p className="chip mb-4 text-lab-purple">Classroom workflow</p>
        <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">Easy to launch. Easy to explain. Easy to use tomorrow.</h2>
        <p className="mt-4 text-lg leading-8 text-lab-muted">
          Eduvate tools are built for real classroom routines: bell ringers, stations, partner work, review days, writing workshops, and teacher-led debriefs.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {steps.map((step, index) => (
          <article key={step.title} className="card-panel relative p-5">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lab-purple/15 text-sm font-black text-lab-purple">
                {index + 1}
              </span>
              <span className="h-px flex-1 bg-white/10 lg:hidden" />
            </div>
            <h3 className="text-lg font-black text-white">{step.title}</h3>
            <p className="mt-3 text-sm leading-6 text-lab-muted">{step.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
