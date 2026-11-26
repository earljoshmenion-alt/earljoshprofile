import { Reveal } from "./reveal";

const interests = [
  {
    title: "Data & systems thinking",
    body: "Turning raw spreadsheets into clear Power BI & Tableau decisions.",
  },
  {
    title: "3D modeling & motion graphics",
    body: "Sketching campus landmarks in Blender 3D and editing stories in Premiere Pro.",
  },
  {
    title: "Accessibility first",
    body: "Designing with WCAG contrast, keyboard navigation, and mobile speed in mind.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-line">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h2 id="about-heading" className="font-display text-5xl leading-[1] tracking-[-0.01em] text-ink sm:text-6xl">
            Building software that feels clear, fast, and <em>human</em>.
          </h2>
          <div className="mt-8 max-w-[62ch] space-y-5 text-lg leading-relaxed text-ink-muted">
            <p>
              Growing up in Kitcharao, Agusan Del Norte and earning my BS in Information Systems at Caraga State
              University, I became fascinated by how well-designed software removes everyday friction for local
              businesses and schools.
            </p>
            <p>
              My OJT at the <span className="text-ink">Center for Human Computer Interaction</span> taught me that clean
              code only matters when real people can use it effortlessly—whether that’s an MIS operator running a live
              graduation ceremony or a customer ordering water refills on their phone.
            </p>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-4 lg:col-start-9" delay={100}>
          <h3 className="border-b border-line pb-3 text-base font-semibold text-ink">Beyond code</h3>
          <ul className="divide-y divide-line">
            {interests.map((item) => (
              <li key={item.title} className="py-5">
                <p className="font-display text-2xl text-ink">{item.title}</p>
                <p className="mt-1 text-base leading-relaxed text-ink-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
