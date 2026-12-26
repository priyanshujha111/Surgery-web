import { Link } from 'react-router-dom'
import Eyebrow from './Eyebrow.jsx'
import { FOUNDED_YEAR } from '../constants/site.js'

// "Mission & Vision" section on the Home page: two cards, side by side from lg (each half width),
// stacked below that. Self-contained so it can be moved anywhere on the page: render <MissionVision />.
// Mission: dark forest-green card (the hero's green). Vision: bright brand-green card with a dark button.
// Corners and padding match the other Home page cards (rounded-2xl). The year comes from FOUNDED_YEAR,
// the same constant the About page uses, so "Since ..." stays in sync across pages.

const focusRing = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-brand'

export default function MissionVision() {
  return (
    <section aria-label="Our mission and vision" className="bg-white py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:gap-6">
        {/* Mission */}
        <article className="relative overflow-hidden rounded-2xl bg-forest p-6 text-white shadow-card sm:p-8 lg:p-10">
          {/* Soft green glow in the top-right corner */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/15 blur-3xl"
          />
          {/* flex-col (like the Vision card) so the inline-flex eyebrow gets no extra line spacing and
              both cards' text starts at the same height */}
          <div className="relative flex flex-col">
            <Eyebrow light as="p">
              Our Mission
            </Eyebrow>
            <h2 className="mt-4 font-display text-2xl font-bold leading-[1.15] tracking-tight md:text-3xl">
              Empowering Surgical Excellence
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-200">
              Since {FOUNDED_YEAR}, our mission has been to equip healthcare professionals with the surgical
              knowledge, clinical judgement and confidence they need to deliver better care for every patient
              they treat.
            </p>
          </div>
        </article>

        {/* Vision */}
        <article className="relative flex flex-col overflow-hidden rounded-2xl bg-brand p-6 text-ink shadow-card sm:p-8 lg:p-10">
          {/* Eyebrow in dark text (same layout as <Eyebrow>, which only comes in greens) */}
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-ink">
            <span aria-hidden="true" className="h-px w-8 bg-ink" />
            Our Vision
          </p>
          <h2 className="mt-4 font-display text-2xl font-bold leading-[1.15] tracking-tight md:text-3xl">
            The Destination for Surgical Training
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/80">
            To be the most trusted destination for continuing surgical education, recognised by doctors and
            institutions across the world.
          </p>
          <div className="mt-6 lg:mt-auto lg:pt-6">
            <Link
              to="/courses"
              className={`group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-ink px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
            >
              Enroll Today
              <svg
                viewBox="0 0 16 16"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
        </article>
      </div>
    </section>
  )
}
