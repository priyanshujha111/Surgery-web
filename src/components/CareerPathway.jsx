import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Check,
  ClipboardList,
  Clock,
  Globe,
  GraduationCap,
  Stethoscope,
  Users,
} from 'lucide-react'
import Eyebrow from './Eyebrow.jsx'

// "Career Pathway" section on the Home page.
// Desktop (lg+): two columns. The left column (heading, intro, step progress, Enroll button) stays
// sticky; on the right the four step cards are sticky too, each one stopping 1.5rem lower than the
// one before, so they stack over each other as you scroll. The step whose card is on top is shown
// as active in the progress list.
// Below lg: one column, a plain vertical timeline (line + numbered dots on the left), nothing sticky.
// With reduced motion: nothing is sticky at any size, and there are no transitions.

// TODO: confirm with the academic team what each surgery course really includes. Do not
// mention live operating, hands-on or clinical training unless a course offers it.
const pathwaySteps = [
  {
    num: '01',
    badge: 'STEP 1 · FOUNDATION',
    icon: GraduationCap,
    title: 'Enroll in Program',
    description:
      'Choose from our surgery fellowship and PG Diploma programs, designed for working medical professionals.',
  },
  {
    num: '02',
    badge: 'STEP 2 · KNOWLEDGE',
    icon: Users,
    title: 'Learn From Experts',
    description:
      'Learn through case discussions, procedure walkthroughs and learning material across general, laparoscopic and specialty surgery.',
  },
  {
    num: '03',
    badge: 'STEP 3 · APPLY',
    icon: Stethoscope,
    title: 'Case-based Learning',
    description:
      'Work through surgical case scenarios covering preoperative assessment, operative decision-making, postoperative care and the management of complications.',
  },
  {
    num: '04',
    badge: 'STEP 4 · ACHIEVE',
    icon: Award,
    title: 'Get Certified',
    description:
      'Receive a certificate on completion, backed by our CPD accreditation and ACTD alignment, to support your surgical career.',
    badges: ['CPD', 'ACTD'],
  },
]

// TODO: add a real outcome figure here (e.g. graduates placed) only once you have surgery data.
// TODO: confirm "Expert faculty" and "Flexible learning" for the surgery programs.
const pathwayHighlights = [
  { label: 'Case-based learning', icon: ClipboardList },
  { label: 'Globally recognised', icon: Globe },
  { label: 'Flexible learning', icon: Clock },
  { label: 'Expert faculty', icon: BadgeCheck },
]

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page'

// Sticky offsets clear the fixed site header: 5.3125rem is its height from md up (52px logo + 2 x 16px
// padding + 1px border), plus 2rem of breathing room. Each card stops var(--step) x 1.5rem lower, so the
// top edge of every card underneath stays visible.
// The left column is sticky at every desktop height, so the step list never scrolls away while the
// cards are still stacking. It is ~602px tall, which needs a ~736px window (46rem) at the normal offset.
// On shorter windows (laptops, browser toolbars) it switches to a compact layout (the lg:[@media(max-height:46rem)]: classes below) and a
// smaller top offset, so the whole column, Enroll button included, still fits on screen.
// The top offsets carry the same motion-safe gate as sticky: the cards stay position: relative (for the
// mobile timeline dot), and a leftover top would shift them down.
const stickyColumn =
  'lg:motion-safe:sticky lg:motion-safe:top-[calc(5.3125rem+2rem)] lg:motion-safe:[@media(max-height:46rem)]:top-[calc(5.3125rem+1rem)]'
const stickyCard =
  'lg:motion-safe:sticky lg:motion-safe:top-[calc(5.3125rem+2rem+var(--step)*1.5rem)]'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Index of the step whose card is on top. A card counts as reached once its top edge is at (or above)
// the line where it sticks; without sticky (mobile, reduced motion) that line is 45% down the viewport.
// The scroll listener only runs while the section is on screen.
function useActiveStep(itemRefs, sectionRef) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || typeof IntersectionObserver === 'undefined') return

    let frame = 0
    const measure = () => {
      frame = 0
      let next = 0
      itemRefs.current.forEach((item, i) => {
        if (!item) return
        const top = parseFloat(getComputedStyle(item).top)
        const position = getComputedStyle(item).position
        const line = position === 'sticky' && Number.isFinite(top) ? top + 1 : window.innerHeight * 0.45
        if (item.getBoundingClientRect().top <= line) next = i
      })
      setActive(next)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        measure()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
      } else {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
      }
    })
    observer.observe(section)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [itemRefs, sectionRef])

  return active
}

// Fades the section's content up once, when it first comes on screen (shown at once with reduced motion)
function useRevealOnce(ref) {
  const [shown, setShown] = useState(prefersReducedMotion)

  useEffect(() => {
    if (shown) return
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, shown])

  return shown
}

function StepCard({ step, behind }) {
  const Icon = step.icon
  const highlight = Boolean(step.badges)

  return (
    <article
      className={`group relative origin-top overflow-hidden rounded-2xl border p-5 transition duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8 lg:min-h-[17rem] ${
        highlight
          ? 'border-brand/30 bg-linear-to-br from-deep to-ink text-white shadow-glow hover:border-brand'
          : 'border-slate-200 bg-white shadow-card hover:border-brand/50 hover:shadow-glow'
      } ${behind ? 'lg:motion-safe:scale-[0.96]' : ''}`}
    >
      {/* Teal accent: a thin bar along the top and a soft wash in the top-left corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand to-glow"
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-radial to-transparent ${
          highlight ? 'from-brand/20' : 'from-brand/10'
        }`}
      />

      {/* Large faded step number, top-right; the heading sits below the icon row, clear of it */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-2 -top-5 hidden select-none font-display text-8xl font-bold leading-none transition-colors duration-300 lg:block ${
          highlight ? 'text-white/10 group-hover:text-brand/25' : 'text-brand/10 group-hover:text-brand/20'
        }`}
      >
        {step.num}
      </span>

      <div className="relative flex flex-wrap items-center gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 sm:h-12 sm:w-12 ${
            highlight
              ? 'bg-brand text-ink'
              : 'bg-brand/10 text-brand-ink ring-1 ring-brand/25 group-hover:bg-brand group-hover:text-ink'
          }`}
        >
          <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <span
          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold tracking-[0.12em] sm:tracking-[0.14em] ${
            highlight ? 'bg-brand/15 text-brand' : 'bg-brand/10 text-brand-ink'
          }`}
        >
          {step.badge}
        </span>
      </div>

      <h3
        className={`relative mt-5 font-display text-xl font-semibold leading-snug sm:text-2xl ${
          highlight ? 'text-white' : 'text-ink'
        }`}
      >
        {step.title}
      </h3>
      <p className={`relative mt-3 text-base leading-relaxed ${highlight ? 'text-slate-200' : 'text-slate-600'}`}>
        {step.description}
      </p>

      {step.badges && (
        <ul aria-label="Accreditation" className="relative mt-6 flex flex-wrap gap-2">
          {step.badges.map((badge) => (
            <li
              key={badge}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1.5 text-sm font-semibold text-white"
            >
              <Check size={14} strokeWidth={2.5} aria-hidden="true" className="text-brand" />
              {badge}
            </li>
          ))}
        </ul>
      )}

    </article>
  )
}

function CareerPathway() {
  const sectionRef = useRef(null)
  const itemRefs = useRef([])
  const active = useActiveStep(itemRefs, sectionRef)
  const shown = useRevealOnce(sectionRef)
  const reveal = shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'

  return (
    // overflow-x-clip (not overflow-hidden): overflow-hidden would make the section a scroll
    // container and stop the sticky column and cards from sticking to the page
    <section
      ref={sectionRef}
      aria-labelledby="career-pathway-heading"
      className="relative overflow-x-clip bg-page py-20 md:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-light" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="lg:grid lg:grid-cols-[2fr_3fr] lg:gap-14 xl:gap-20">
          {/* Left column: sticky on desktop */}
          <div className={`${stickyColumn} self-start`}>
            <div className={`transition duration-700 ease-out motion-reduce:transition-none ${reveal}`}>
              <Eyebrow>Career Pathway</Eyebrow>
              <h2
                id="career-pathway-heading"
                className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl lg:[@media(max-height:46rem)]:mt-3 lg:[@media(max-height:46rem)]:text-4xl"
              >
                Your Path to{' '}
                <span className="bg-linear-to-r from-deep via-brand-ink to-brand-ink bg-clip-text text-transparent">
                  Medical Excellence
                </span>
              </h2>
              {/* Hidden on short desktop windows so the sticky column (and its step list) fits on screen */}
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg lg:text-base lg:[@media(max-height:46rem)]:hidden">
                A structured, four-stage learning journey designed to take medical professionals from
                enrolment to globally recognised certification.
              </p>

              {/* Step progress (desktop only; the timeline dots do this job on mobile). It repeats the
                  step titles from the list on the right, so it is hidden from screen readers. */}
              {/* Track and fill run between the centres of the first and last dots (py-1.5 + half of h-9 = 1.5rem) */}
              <ol aria-hidden="true" className="relative mt-8 hidden lg:block lg:[@media(max-height:46rem)]:mt-5">
                <span className="absolute top-6 bottom-6 left-[1.0625rem] w-0.5 rounded-full bg-slate-200" />
                <span
                  className="absolute top-6 left-[1.0625rem] w-0.5 rounded-full bg-linear-to-b from-brand to-brand-ink transition-[height] duration-500 ease-out motion-reduce:transition-none"
                  style={{ height: `calc((100% - 3rem) * ${active / (pathwaySteps.length - 1)})` }}
                />
                {pathwaySteps.map((step, i) => {
                  const isActive = i === active
                  const done = i < active
                  return (
                    <li key={step.num} className="relative flex items-center gap-4 py-1.5">
                      <span
                        className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-display text-sm font-bold transition-colors duration-300 motion-reduce:transition-none ${
                          isActive
                            ? 'border-brand bg-brand text-ink shadow-glow'
                            : done
                              ? 'border-brand bg-white text-brand-ink'
                              : 'border-slate-200 bg-white text-slate-500'
                        }`}
                      >
                        {step.num}
                      </span>
                      <span
                        className={`font-display text-base font-semibold transition-colors duration-300 motion-reduce:transition-none ${
                          isActive ? 'text-ink' : 'text-slate-500'
                        }`}
                      >
                        {step.title}
                      </span>
                    </li>
                  )
                })}
              </ol>

              <Link
                to="/courses"
                className={`group mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 font-semibold text-ink shadow-card transition-colors hover:bg-glow lg:[@media(max-height:46rem)]:mt-5 ${focusRing}`}
              >
                Enroll Now
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                />
              </Link>
            </div>
          </div>

          {/* Right column: the steps. Mobile = timeline with a line on the left; desktop = stacking cards.
              The empty ::after (h-80) gives the stack room to finish: sticky cards can't move past the end of
              this list's content (padding doesn't count), so without it the last card would push the others
              up before settling, and the left column would scroll away while cards are still stacking. */}
          <ol className="relative mt-12 space-y-6 lg:mt-0 lg:space-y-8 lg:motion-safe:after:block lg:motion-safe:after:h-80">
            <span
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-5 w-0.5 -translate-x-1/2 rounded-full bg-linear-to-b from-brand via-glow to-brand-ink lg:hidden"
            />
            {pathwaySteps.map((step, i) => (
              <li
                key={step.num}
                ref={(node) => {
                  itemRefs.current[i] = node
                }}
                aria-current={i === active ? 'step' : undefined}
                style={{ '--step': i, transitionDelay: shown ? `${i * 90}ms` : '0ms' }}
                className={`relative pl-14 transition duration-700 ease-out motion-reduce:transition-none lg:pl-0 ${stickyCard} ${reveal}`}
              >
                {/* Timeline dot (mobile only) */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-brand bg-white font-display text-sm font-bold text-brand-ink lg:hidden"
                >
                  {step.num}
                </span>
                <StepCard step={step} behind={i < active} />
              </li>
            ))}
          </ol>
        </div>

        {/* Highlights as pill badges */}
        <ul className="mt-14 flex flex-wrap justify-center gap-3 md:mt-16">
          {pathwayHighlights.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink shadow-card md:text-base"
            >
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" className="text-brand-ink" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default CareerPathway
