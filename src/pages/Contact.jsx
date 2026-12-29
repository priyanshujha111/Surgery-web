import { Fragment, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SITE_TITLE } from '../constants/site.js'
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, socials } from '../data/siteLinks.js'
import EnquiryForm from '../components/EnquiryForm'
import Eyebrow from '../components/Eyebrow.jsx'
import { useCanonical } from '../hooks/useCanonical.js'
import { useMetaRobots } from '../hooks/useMetaRobots.js'

// Gradient text for highlighted words (same as the About page)
const gradientDark = 'bg-linear-to-r from-brand to-glow bg-clip-text text-transparent'

function Icon({ path, className = 'h-5 w-5', strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  )
}

const MAIL_ICON = 'M3 5h18v14H3z M3 7l9 6 9-6'
const PHONE_ICON =
  'M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z'

// Contact details from data/siteLinks.js (the same ones the footer shows)
const details = [
  { label: 'Email us', value: EMAIL, href: `mailto:${EMAIL}`, icon: MAIL_ICON },
  { label: 'Call us', value: PHONE_DISPLAY, href: PHONE_HREF, icon: PHONE_ICON },
]

// Social icons (data/siteLinks.js), designed for a dark background
function SocialLinks() {
  return (
    <ul className="mt-4 flex flex-wrap gap-2 sm:gap-3">
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Medical Global Academy on ${s.label}`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-deep transition duration-200 hover:-translate-y-0.5 hover:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <svg viewBox="0 0 24 24" fill={s.color} aria-hidden="true" focusable="false" className="h-[18px] w-[18px]">
              <path d={s.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

// Decoration behind the hero contact card: the same glow, stitched ring, coral arc and "+" marks as the
// Courses hero (CourseHeroArt.jsx), so the two pages match
function HeroRing() {
  return (
    <svg
      viewBox="0 0 480 360"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      fill="none"
    >
      <defs>
        <radialGradient id="contact-hero-glow">
          <stop offset="0%" stopColor="var(--color-brand)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--color-brand)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="240" cy="180" r="260" fill="url(#contact-hero-glow)" />
      <g strokeLinecap="round">
        <circle cx="240" cy="180" r="205" stroke="var(--color-brand)" strokeOpacity="0.5" strokeWidth="2.5" strokeDasharray="13 10" />
        <path d="M293 -18A205 205 0 0 1 397 48" stroke="var(--color-accent)" strokeWidth="4" />
        <path d="M48 -8h18M57 -17v18M424 368h18M433 359v18" stroke="var(--color-brand)" strokeOpacity="0.45" strokeWidth="5" />
      </g>
    </svg>
  )
}

// Hero right side: phone, email and socials at a glance
function HeroContactCard() {
  return (
    <div className="relative mx-auto w-full max-w-md py-6 motion-safe:animate-fade-in [animation-delay:300ms]">
      <HeroRing />
      <div className="relative rounded-2xl border border-brand/30 bg-linear-to-br from-deep to-ink p-4 shadow-glow sm:p-6">
        <ul className="space-y-3">
          {[...details].reverse().map((d) => (
            <li key={d.label}>
              <a
                href={d.href}
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:gap-4 sm:p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-ink transition-colors duration-300 group-hover:bg-glow sm:h-11 sm:w-11">
                  <Icon path={d.icon} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-brand">{d.label}</span>
                  {/* An email may only break after the @, not mid-word */}
                  <span className="mt-0.5 block break-words text-sm font-semibold text-white max-[22rem]:text-xs sm:text-base hero:text-sm xl:text-base">
                    {d.value.split('@').map((part, i) => (
                      <Fragment key={part}>
                        {i > 0 && (
                          <>
                            @<wbr />
                          </>
                        )}
                        {part}
                      </Fragment>
                    ))}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <Eyebrow as="p" light trail className="mt-6">
          Follow us
        </Eyebrow>
        <SocialLinks />
      </div>
    </div>
  )
}

// Dark card: contact details + socials (social icons are designed for a dark background)
function ContactDetails() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-brand/25 bg-linear-to-br from-ink from-30% to-deep p-6 text-white shadow-glow md:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,color-mix(in_srgb,var(--color-accent)_22%,transparent),transparent_55%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-dark" />

      <div className="relative">
        <h2 className="font-display text-2xl font-semibold">Contact details</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Reach our team directly by email or phone, or send a message with the form.
        </p>

        <ul className="mt-6 space-y-3">
          {details.map((d) => (
            <li key={d.label}>
              <a
                href={d.href}
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand ring-1 ring-brand/40 transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                  <Icon path={d.icon} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                    {d.label}
                  </span>
                  <span className="mt-0.5 block break-words font-display text-base font-semibold text-white">
                    {d.value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <Eyebrow as="p" light trail className="mt-8">
          Follow us
        </Eyebrow>
        <SocialLinks />
      </div>
    </div>
  )
}

function Contact() {
  useCanonical()
  useMetaRobots()

  useEffect(() => {
    document.title = SITE_TITLE
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="font-body text-body">
      {/* Hero: text on the left, contact card on the right (stacked below 900px) */}
      <section className="relative overflow-hidden bg-hero-dark text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-dark" />
        <div className="relative mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-10 px-4 pt-8 pb-16 sm:px-6 md:pt-10 md:pb-20 lg:pt-12 hero:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] hero:gap-12">
          <div className="min-w-0">
            <div className="flex items-center gap-3 motion-safe:animate-fade-up">
              <span className="h-px w-8 shrink-0 bg-brand sm:w-12" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">Contact Us</span>
            </div>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.25rem] motion-safe:animate-fade-up [animation-delay:100ms]">
              Get in Touch
              <span className={`block ${gradientDark}`}>With Our Team</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg motion-safe:animate-fade-up [animation-delay:200ms]">
              Questions about a fellowship, PG diploma or certificate course, eligibility or
              enrolment? Send us a message and our team will get back to you.
            </p>
          </div>
          <HeroContactCard />
        </div>
      </section>

      {/* Details + form */}
      <section className="relative overflow-hidden bg-page py-16 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-light" />
        <div className="relative mx-auto grid max-w-[1140px] grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-10">
          <ContactDetails />

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card md:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink">Send us a message</h2>
            <p className="mt-2 text-sm text-slate-500">
              Fields marked <span className="text-rose-600">*</span> are required.
            </p>
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </div>
        </div>

        <div className="relative mt-12 text-center">
          <Link
            to="/courses"
            className="group inline-flex items-center gap-2 rounded-md text-sm font-semibold text-brand-ink transition-colors hover:text-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page"
          >
            Browse all surgery courses
            <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10h12 M11 5l5 5-5 5" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Contact