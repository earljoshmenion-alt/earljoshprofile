const interests = [
  {
    title: "Data & Systems Thinking",
    body: "Turning raw spreadsheets into clear Power BI & Tableau decisions.",
  },
  {
    title: "3D Modeling & Motion Graphics",
    body: "Sketching campus landmarks in Blender 3D and editing stories in Premiere Pro.",
  },
  {
    title: "Accessibility First",
    body: "Designing with WCAG contrast, keyboard navigation, and mobile speed in mind.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-line py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="bento-card p-6 sm:p-10">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-secondary uppercase">04 • About Me</p>
              <h2 id="about-heading" className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
                Building software that feels clear, fast, and human.
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                Growing up in Kitcharao, Agusan Del Norte and earning my BS in Information Systems at Caraga State
                University, I became fascinated by how well-designed software removes everyday friction for local
                businesses and schools.
              </p>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                My OJT at the <strong className="font-semibold text-ink">Center for Human Computer Interaction</strong>{" "}
                taught me that clean code only matters when real people can use it effortlessly—whether that’s an MIS
                operator running a live graduation ceremony or a customer ordering water refills on their phone.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="font-mono text-xs font-bold tracking-wider text-secondary uppercase">Beyond Code</div>
              <div className="divide-y divide-line rounded-xl border border-line bg-surface-alt px-4 text-sm">
                {interests.map((item) => (
                  <div key={item.title} className="py-3">
                    <div className="font-semibold text-ink">{item.title}</div>
                    <p className="mt-0.5 text-xs text-ink-muted">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
