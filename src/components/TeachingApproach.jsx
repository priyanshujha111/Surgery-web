import Eyebrow from './Eyebrow.jsx'

// "How Our Programs Work" (teaching approach) section on the Home page.
// Self-contained so it can be moved anywhere on the page: render <TeachingApproach />.
// Layout: centred eyebrow + heading + subtext, then 4 step cards.
// Cards: 1 column on mobile, 2 on tablet (sm), 4 in a row on desktop (lg). Card styling matches the
// other cards on the Home page (rounded-2xl, slate-200 border, white, shadow-card, hover lift + glow).

// TODO: confirm "live sessions" and "specialist-led" with the academic team for the surgery programs.
const teachingSteps = [
  {
    step: 'Step 1',
    title: 'Case-Based Learning',
    description: 'Topics taught through clinical cases, from presentation to management.',
  },
  {
    step: 'Step 2',
    title: 'Specialist-Led Faculty',
    description: 'Sessions led by experienced specialists practising in the field.',
  },
  {
    step: 'Step 3',
    title: 'Flexible Online Access',
    description: 'Live and recorded sessions you can fit around clinical work.',
  },
  {
    step: 'Step 4',
    title: 'Certification',
    description: 'A certificate on completion, from a CPD and ACTD accredited provider.',
  },
]

export default function TeachingApproach() {
  return (
    <section
      id="teaching-approach"
      aria-labelledby="teaching-approach-heading"
      className="border-y border-slate-200/70 bg-page py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centred intro */}
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow center as="p">
            Our Teaching Approach
          </Eyebrow>
          <h2
            id="teaching-approach-heading"
            className="mt-4 font-display text-2xl font-bold leading-[1.15] tracking-tight text-ink md:text-3xl"
          >
            How Our Programs Work
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Live sessions, case-based teaching and recorded access, built around a working surgeon&apos;s
            schedule.
          </p>
        </div>

        {/* Step cards */}
        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4 lg:gap-5">
          {teachingSteps.map((item) => (
            <li key={item.title} className="flex">
              <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-glow motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
                {/* Thin teal accent along the top edge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand to-glow"
                />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
