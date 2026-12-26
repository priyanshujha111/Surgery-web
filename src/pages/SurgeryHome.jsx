import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ProtectedImage from '../components/ProtectedImage.jsx'
import FaqSection from '../components/FaqSection.jsx'
import { CountUp } from '../components/StatsCounter.jsx'
import { surgeryFaqs } from '../data/surgeryFaqs.js'
import DoctorCard, { DoctorCardSkeleton } from '../components/DoctorCard.jsx'
import { FACULTY_CONFIRMED, useFaculty } from '../data/facultyApi.js'
import { useHospitals } from '../data/hospitalApi.js'
import { trendingSurgeryCourses } from '../data/surgeryCourses.js'
import { loadSurgeryCourses } from '../data/surgeryCourseApi.js'
import { CourseCardImage } from '../components/CourseCard.jsx'
import Eyebrow from '../components/Eyebrow.jsx'
import CareerPathway from '../components/CareerPathway.jsx'
import TeachingApproach from '../components/TeachingApproach.jsx'

// Solid green for highlighted phrases in light-section headings. (A green-to-coral gradient
// turns brown/olive in the middle when stretched over several words.)
const highlightLight = 'text-brand-ink'
const gradientDark = 'bg-linear-to-r from-brand to-glow bg-clip-text text-transparent'

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2'

// Stats bar numbers (shown publicly, so keep them accurate and update here when they change).
const stats = [
  { value: 12500, suffix: '+', label: 'Happy Students' },
  { value: 25, suffix: '+', label: 'Years Experience' },
  { value: 15, suffix: '+', label: 'Expert Doctors' },
  { value: 98, suffix: '%', label: 'Success Rate' },
]

// Doctors come from the faculty API (data/facultyApi.js), shared with the Doctors page.
// TODO: replace with confirmed surgery faculty (name, specialty, faculty ID) before publishing.

// Testimonials are shown in production. Set to false to hide the section.
const SHOW_TESTIMONIALS = true

// Reviews confirmed by the business owner (2026-11-28) as genuine, consented and approved for
// publishing as-is. Only add new entries that are real, consented reviews.
// name is also the React key, so keep names unique.
const testimonials = [
  {
    quote: ' The case discussions were well structured and easy to follow alongside my hospital duties. The faculty explained each step clearly and answered our questions in detail.',
    name: 'Dr. Ananya Iyer',
    role: 'Medical Professional',
    rating: 5,
  },
  {
    quote: ' The procedure walkthroughs helped me revise concepts I had not looked at since residency. The learning material was organised module by module, which made planning my study time simple.',
    name: 'Dr. Rahul Verma',
    role: 'Medical Professional',
    rating: 5,
  },
  {
    quote: ' I liked that the program was designed for working doctors. Recorded sessions meant I never missed a topic, even during night shifts.',
    name: 'Dr. Sneha Kapoor',
    role: 'Medical Professional',
    rating: 5,
  },
  {
    quote: ' The laparoscopic modules covered instruments, port placement and common complications in a clear order. The support team was quick to respond whenever I needed help.',
    name: 'Dr. Arjun Nair',
    role: 'Medical Professional',
    rating: 5,
  },
  {
    quote: ' The faculty shared practical tips from their own surgical work, which made the theory easier to connect to the operating room. The assessments kept me consistent.',
    name: 'Dr. Priya Desai',
    role: 'Medical Professional',
    rating: 5,
  },
  {
    quote: ' Enrolment was smooth and the course portal was easy to use. The specialist-led sessions gave me a much clearer picture of where I want to take my surgical career.',
    name: 'Dr. Siddharth Rao',
    role: 'Medical Professional',
    rating: 5,
  },
]

// "Why choose us" cards. icon = SVG path(s) drawn on a 24x24 grid (stroke icons).
// TODO: confirm the faculty, curriculum and guideline claims below with the academic team.
// No statistics or awards are used here on purpose. Add numbers only once they are verified.
const features = [
  {
    icon: 'M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1 M9.5 10a3 3 0 100-6 3 3 0 000 6z M21 19v-1a4 4 0 00-3-3.87 M16 4.13a3 3 0 010 5.74',
    title: 'Specialist-Led Faculty',
    description:
      'Learn from experienced surgeons who teach directly from their own surgical practice, bringing real cases and practical judgement into every session.',
  },
  {
    icon: 'M22 12h-4l-3 9L9 3l-3 9H2',
    title: 'Case-Based Training',
    description:
      'Go beyond theory with case discussions and procedure walkthroughs that sharpen your surgical decision-making, from preoperative assessment to postoperative care.',
  },
  {
    icon: 'M12 15a6 6 0 100-12 6 6 0 000 12z M8.2 13.9L7 22l5-3 5 3-1.2-8.1',
    title: 'Recognised Certification',
    description:
      'Receive a certificate on completion, backed by CPD accreditation and ACTD alignment, to strengthen your professional profile and credentials.',
  },
  {
    icon: 'M12 21a9 9 0 100-18 9 9 0 000 18z M3 12h18 M12 3a14 14 0 010 18 M12 3a14 14 0 000 18',
    title: 'Global Relevance',
    description:
      'Build knowledge that applies to surgical practice worldwide, so your skills stay relevant wherever your career takes you.',
  },
  {
    icon: 'M4 19.5A2.5 2.5 0 016.5 17H20 M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z',
    title: 'Current Curriculum',
    description:
      'Study content that is regularly updated and aligned with current surgical guidelines and techniques, so you learn what today’s practice demands.',
  },
  {
    icon: 'M3 17l6-6 4 4 8-8 M15 7h6v6',
    title: 'Career Advancement',
    description:
      'Deepen your surgical knowledge with confidence and take the next step in your medical career, backed by structured, specialist-led learning.',
  },
]

// Accreditation badges shown in the "Why choose us" intro. Keep the wording as is.
const whyBadges = ['CPD', 'ACTD']

// Accreditation banner: a single designed image that already contains the heading, description,
// both accreditation rows and both certificates. Served from public/ (Vite serves it by URL, no import).
// The filename has spaces, so the URL is percent-encoded.
const ACCREDITATION_BANNER = {
  src: '/Globally%20Recognised%20Certification%20Showcase.png',
  width: 1916,
  height: 821,
}

// Official verification pages, and the original certificate files in public/certificates/
const CPD_VERIFY_URL = 'https://directory.cpdstandards.com/providers/medical-global-academy/'
const ACTD_VERIFY_URL = 'https://www.actd.us/medicalglobalacademy/'

// Invisible link hotspots over the banner. Positions are percentages of the banner's own size
// (measured on the 1916x821 original), so they stay over the same spots at every screen width.
// If the banner image is ever replaced, re-measure these boxes.
const accreditationHotspots = [
  {
    label: 'Verify CPD Accreditation on The CPD Standards Office directory (opens in a new tab)',
    href: CPD_VERIFY_URL,
    box: { left: 3.9, top: 44.8, width: 44.3, height: 22.4 }, // "CPD Accreditation" row
  },
  {
    label: 'Verify ACTD Accreditation on the American Council of Training and Development site (opens in a new tab)',
    href: ACTD_VERIFY_URL,
    box: { left: 3.9, top: 68.9, width: 44.3, height: 22.4 }, // "ACTD Accreditation" row
  },
  {
    label: 'Open the CPD Accreditation certificate in full size (opens in a new tab)',
    href: '/certificates/cpd-certificate.webp',
    box: { left: 51.0, top: 24.4, width: 23.4, height: 47.0 }, // CPD certificate
  },
  {
    label: 'Open the ACTD Certificate of Accreditation in full size (opens in a new tab)',
    href: '/certificates/actd-certificate.webp',
    box: { left: 74.9, top: 29.8, width: 23.0, height: 44.0 }, // ACTD certificate
  },
]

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
    >
      <path d={path} />
    </svg>
  )
}

const shieldCheckPath = 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z M9 12l2 2 4-4'

function AccentRule({ center = false }) {
  return (
    <div
      aria-hidden="true"
      className={`mt-4 h-1 w-14 rounded-full bg-linear-to-r from-brand to-accent ${center ? 'mx-auto' : ''}`}
    />
  )
}

// Scroll-reveal helper: returns [ref, shown]. `shown` flips to true once, when the element
// first scrolls into view. Falls back to "shown" if IntersectionObserver is unavailable.
function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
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
      { threshold }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, shown]
}

// Accreditation: one full-width banner image (heading, text, accreditation rows and certificates are
// all part of the image), with invisible link hotspots laid over it. The image keeps its aspect ratio
// at every width (w-full h-auto), and the hotspots are positioned in percentages of the same box,
// so they track the image exactly. The text inside the image isn't readable by search engines or
// screen readers, so the heading is repeated as an sr-only h2 and the alt text carries the content.
function AccreditationSection() {
  return (
    <section id="accreditation" aria-labelledby="accreditation-heading" className="bg-page">
      <h2 id="accreditation-heading" className="sr-only">
        Globally recognised &amp; CPD/ACTD aligned certification
      </h2>
      <div className="relative w-full">
        <ProtectedImage
          src={ACCREDITATION_BANNER.src}
          width={ACCREDITATION_BANNER.width}
          height={ACCREDITATION_BANNER.height}
          loading="lazy"
          decoding="async"
          alt="Accreditation. Our programmes are backed by CPD accreditation and ACTD alignment. CPD Accreditation: Dual CPD & Provider of Training Excellence, awarded by The CPD Standards Office, provider no. PDCD1106, valid 2026–2028. ACTD Accreditation: accredited professional training institution, certified by the American Council of Training and Development, accreditation no. GNA452N, valid until 12 September 2027. Shown with both accreditation certificates."
          className="block h-auto w-full"
        />
        {accreditationHotspots.map((spot) => (
          <a
            key={spot.href}
            href={spot.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={spot.label}
            title={spot.label}
            style={{
              left: `${spot.box.left}%`,
              top: `${spot.box.top}%`,
              width: `${spot.box.width}%`,
              height: `${spot.box.height}%`,
            }}
            className={`absolute z-10 block rounded-xl ${focusRing}`}
          />
        ))}
      </div>
    </section>
  )
}

// Positions inside the badge area over the photo: CPD top-left, ACTD bottom-right
const heroBadges = [
  {
    title: 'CPD Accredited',
    subtitle: 'The CPD Standards Office',
    position: 'left-4 top-4 sm:left-6 sm:top-6 hero:left-6 hero:top-8',
    delay: '',
  },
  {
    title: 'ACTD Aligned',
    subtitle: 'American Council of Training',
    // 900-1279px: flush with the box bottom, so it sits on the gowns below the right doctor's face.
    position: 'right-4 bottom-4 sm:right-6 sm:bottom-6 hero:right-0 hero:bottom-0 xl:bottom-8',
    delay: '[animation-delay:1.5s]',
  },
]

const heroTrust = [
  { label: 'CPD Accredited', icon: shieldCheckPath },
  {
    label: 'Specialist-led Faculty',
    icon: 'M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1 M9.5 10a3 3 0 100-6 3 3 0 000 6z M21 19v-1a4 4 0 00-3-3.87 M16 4.13a3 3 0 010 5.74',
  },
  { label: 'Online & Flexible', icon: 'M3 5h18v11H3z M8 20h8 M12 16v4' },
  { label: 'Case-based Learning', icon: 'M9 4h6v3H9z M7 5H5v15h14V5h-2 M9 12h6 M9 16h4' },
]

// Hero background photo (public/). A wide banner: dark empty area on the left for the text,
// surgeons on the right, with its own green arc, "+" marks and wave baked in, so nothing extra
// is drawn over it.
const HERO_IMAGE_SRC = '/hero-surgery.jpeg'

// The two floating badges, over the photo.
// Below 900px (stacked layout) this box also holds the photo, in normal flow and full-bleed, so its
// height always comes from the photo's width and the badges always sit on it. Phones (<640px) trim
// only the empty dark-green left part of the banner (left of the arc), so the scene is a usable size;
// all three doctors (heads included), the arc and both "+" marks stay in frame. 640px+ shows the whole
// banner. The full height is shown (the main surgeon's cap starts ~82px from the top), with no top fade.
// From 900px the photo is the section background instead (see the hero <img>), and this box only
// positions the badges over it. Its height tracks the photo (width-driven up to 1600px): 31.4vw is the
// main surgeon's face line (source y ~190 of 692) above the hero bottom, so the CPD badge's lower edge
// stays ~20px above his face at every width.
function HeroBadges() {
  return (
    <div className="relative -mx-4 sm:-mx-6 hero:mx-0 hero:h-[clamp(240px,calc(31.4vw-16px),480px)] hero:self-end motion-safe:animate-fade-in [animation-delay:300ms]">
      {/* Clip box: full photo height, right-aligned. Phones: 880 of the 1600 source px wide
          (img is 1600/880 = 181.8182% of the box). 640px+: full width. */}
      <div className="relative aspect-[880/692] overflow-hidden bg-forest sm:aspect-[1600/692] hero:hidden">
        <img
          src={HERO_IMAGE_SRC}
          alt=""
          width="1600"
          height="692"
          decoding="async"
          className="pointer-events-none absolute bottom-0 right-0 block h-auto w-[181.8182%] max-w-none sm:w-full"
        />
      </div>
      {heroBadges.map((badge) => (
        <div
          key={badge.title}
          className={`absolute ${badge.position} flex max-w-[210px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-3 shadow-card motion-safe:animate-float ${badge.delay}`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-ink">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block font-display text-sm font-semibold text-ink">{badge.title}</span>
            <span className="block whitespace-nowrap text-[10.5px] leading-snug text-slate-600">{badge.subtitle}</span>
          </span>
        </div>
      ))}
    </div>
  )
}

function SectionHeading({ children, light = false }) {
  return (
    <div className="text-center mb-12">
      <h2
        className={`font-display text-2xl font-bold leading-[1.15] tracking-tight md:text-3xl ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {children}
      </h2>
      <AccentRule center />
    </div>
  )
}

const starPath = 'M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z'

// Supports decimal ratings (e.g. 4.5) by clipping a brand row over a grey row.
function Stars({ rating }) {
  const pct = Math.max(0, Math.min(5, rating)) * 20
  const row = (
    <div className="flex gap-0.5">
      {[0, 1, 2, 3, 4].map((s) => (
        <svg key={s} viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
          <path d={starPath} />
        </svg>
      ))}
    </div>
  )
  return (
    <div className="relative" role="img" aria-label={`${rating} out of 5 stars`}>
      <div className="text-slate-200">{row}</div>
      <div className="absolute inset-y-0 left-0 overflow-hidden text-brand" style={{ width: `${pct}%` }}>
        {row}
      </div>
    </div>
  )
}

function TestimonialCard({ t }) {
  return (
    <article className="mx-3 flex w-[300px] max-w-[calc(100%-1.5rem)] shrink-0 flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-glow sm:w-[340px]">
      {/* Quote mark + rating */}
      <div className="flex items-center justify-between gap-3">
        <svg viewBox="0 0 32 24" className="h-6 w-8 text-accent" fill="currentColor" aria-hidden="true">
          <path d="M0 24V14C0 6.3 4.1 1.6 12.3 0l1.3 3.1C9.3 4.4 7.1 6.9 6.8 10.6H13V24H0zm18 0V14c0-7.7 4.1-12.4 12.3-14l1.3 3.1c-4.3 1.3-6.5 3.8-6.8 7.5H31V24H18z" />
        </svg>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-600">{t.rating}</span>
          <Stars rating={t.rating} />
        </div>
      </div>

      {/* Review */}
      <p className="mt-4 line-clamp-4 flex-1 text-[15px] leading-relaxed text-body">{t.quote}</p>

      <div className="my-5 h-px bg-slate-200" />

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent ring-1 ring-accent/25">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" />
            <path d="M4 20v-1a5 5 0 015-5h6a5 5 0 015 5v1" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="truncate font-display font-semibold text-ink">{t.name}</p>
          <p className="truncate text-sm text-slate-500">{t.role}</p>
        </div>
      </div>
    </article>
  )
}

// Endless right-to-left scroll. The list is rendered twice and the track moves by exactly half,
// so the loop is seamless. Pauses on hover. Reduced-motion users (e.g. Windows "Animation effects"
// off) get a static wrapping grid of the six cards instead: no scrolling row, no horizontal
// scrollbar, and the duplicate copy is hidden.
function TestimonialsMarquee() {
  return (
    <div className="relative">
      <style>{`
        @keyframes mga-testimonials-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .mga-testimonials-track { animation: mga-testimonials-scroll 45s linear infinite; }
        .mga-testimonials-viewport:hover .mga-testimonials-track,
        .mga-testimonials-viewport:focus-within .mga-testimonials-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .mga-testimonials-track { animation: none; }
        }
      `}</style>

      <div className="mga-testimonials-viewport overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:[mask-image:none]">
        <div className="mga-testimonials-track flex w-max motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6">
          {testimonials.map((t) => (
            <TestimonialCard key={`a-${t.name}`} t={t} />
          ))}
          {testimonials.map((t) => (
            <div key={`b-${t.name}`} aria-hidden="true" className="flex motion-reduce:hidden">
              <TestimonialCard t={t} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const cardClass =
  'group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-glow'

// Course badge colours on this site. The data file's badgeClass is the fallback for any new label.
const badgeTone = {
  TRENDING: 'bg-accent/10 text-deep ring-1 ring-accent/25',
  TOP: 'bg-brand/10 text-brand-ink ring-1 ring-brand/30',
  NEW: 'bg-glow/25 text-deep ring-1 ring-glow/60',
}

// Live API data picked by slug; badges and fallback descriptions come from surgeryCourses.js.
// Courses that fail to load or aren't found are skipped, and the section hides if none load.
function TrendingCourses() {
  const [cards, setCards] = useState(null) // null while loading

  useEffect(() => {
    let active = true

    loadSurgeryCourses()
      .then((list) => {
        if (!active) return
        setCards(
          trendingSurgeryCourses.flatMap((item) => {
            const course = list.find((c) => c.slug === item.slug)
            if (!course) return []
            return [
              {
                ...item,
                title: course.title,
                fee: course.fee,
                image: course.image,
                description: course.description || item.description || '',
              },
            ]
          }),
        )
      })
      .catch((err) => {
        if (!active) return
        console.error('Could not load trending courses:', err)
        setCards([])
      })

    return () => {
      active = false
    }
  }, [])

  if (cards && cards.length === 0) return null

  return (
    <section id="courses" className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading>Trending Courses</SectionHeading>
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          aria-busy={cards === null}
        >
          {cards === null
            ? trendingSurgeryCourses.map((item) => (
                <div key={item.slug} aria-hidden="true" className={`${cardClass} animate-pulse`}>
                  <div className="h-1.5 bg-slate-200" />
                  <div className="aspect-[776/450] bg-slate-100" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="h-6 w-20 rounded-md bg-slate-200" />
                    <div className="mt-4 h-6 w-3/4 rounded bg-slate-200" />
                    <div className="mt-3 space-y-2">
                      <div className="h-3.5 rounded bg-slate-100" />
                      <div className="h-3.5 rounded bg-slate-100" />
                      <div className="h-3.5 w-2/3 rounded bg-slate-100" />
                    </div>
                    <div className="mt-5 flex justify-between border-t border-slate-100 pt-4">
                      <div className="h-4 w-24 rounded bg-slate-100" />
                      <div className="h-4 w-16 rounded bg-slate-200" />
                    </div>
                    <div className="mt-6 flex gap-3">
                      <div className="h-9 flex-1 rounded-lg bg-slate-200" />
                      <div className="h-9 flex-1 rounded-lg bg-slate-200" />
                    </div>
                  </div>
                </div>
              ))
            : cards.map((course) => (
                <div key={course.slug} className={cardClass}>
                  <div aria-hidden="true" className="h-1.5 bg-linear-to-r from-brand to-accent" />
                  <CourseCardImage key={course.image} src={course.image} />
                  <div className="flex flex-1 flex-col p-6">
                    <span
                      className={`self-start rounded-md px-2.5 py-1 text-xs font-bold tracking-wider ${badgeTone[course.badge] ?? course.badgeClass}`}
                    >
                      {course.badge}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                      {course.title}
                    </h3>
                    {/* flex-1 on a wrapper, not the clamped <p>, or a 4th line peeks out below the clamp */}
                    <div className="mt-2 flex-1">
                      <p className="text-sm text-slate-600 line-clamp-3">{course.description}</p>
                    </div>
                    <dl className="mt-5 flex items-baseline justify-between gap-3 border-t border-slate-100 pt-4">
                      <dt className="text-xs text-slate-500">Registration Fee</dt>
                      <dd className="font-display text-base font-semibold text-ink">{course.fee}</dd>
                    </dl>
                    <div className="mt-6 flex gap-3">
                      <Link
                        to={`/courses/${course.slug}`}
                        className={`flex-1 rounded-lg border border-deep/30 px-4 py-2 text-center text-sm font-semibold text-deep transition-colors hover:border-deep hover:bg-deep hover:text-white ${focusRing}`}
                      >
                        View Details
                      </Link>
                      <Link
                        to={`/courses/${course.slug}#enroll`}
                        className={`flex-1 rounded-lg bg-brand px-4 py-2 text-center text-sm font-semibold text-ink transition-colors hover:bg-glow ${focusRing}`}
                      >
                        Enroll Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  )
}

// Pill card: logo badge on the left, name on the right. Shared with the loading skeleton, so it
// holds only the shape; the width cap keeps long names on one line (they truncate with an ellipsis).
const hospitalPillClass =
  'flex max-w-[min(24rem,calc(100vw-2rem))] shrink-0 items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-5 shadow-card'

// Hover for the real pills only (not the skeleton): small lift plus the soft green glow
const hospitalPillHoverClass =
  'transition duration-200 ease-out hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-glow motion-reduce:transition-none motion-reduce:hover:translate-y-0'

// Seconds per hospital for one full loop of the carousel (lower = faster)
const HOSPITAL_SCROLL_SECONDS = 5

// "Apollo Hospital" -> "AH"; shown in place of a missing or broken logo
const initials = (name) =>
  name
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

function HospitalLogo({ src, name }) {
  const [failed, setFailed] = useState(false)
  const showImage = src && !failed

  // Logos keep a plain white badge (most are white-background images); the initials fallback gets the
  // same brand-to-accent tint as DoctorAvatar's fallback circle
  const tone = showImage
    ? 'border-slate-200 bg-white'
    : 'border-brand/20 bg-linear-145 from-brand/10 to-accent/14'

  return (
    <span className={`flex h-11 w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded-full border px-2 ${tone}`}>
      {showImage ? (
        // The pill shows the name, so the logo is decorative
        <img
          src={src}
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="max-h-8 max-w-full object-contain"
        />
      ) : (
        <span aria-hidden="true" className="font-display text-sm font-semibold text-brand-ink">
          {initials(name)}
        </span>
      )}
    </span>
  )
}

// One copy of the list as a row of pills. The carousel renders it twice; the second copy is
// hidden from screen readers (and from everyone when reduced motion is on).
function HospitalRow({ hospitals, duplicate = false }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 gap-4 pr-4 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0 ${
        duplicate ? 'motion-reduce:hidden' : ''
      }`}
    >
      {hospitals.map((hospital) => (
        <li key={hospital.name} title={hospital.name} className={`${hospitalPillClass} ${hospitalPillHoverClass}`}>
          <HospitalLogo key={hospital.logo} src={hospital.logo} name={hospital.name} />
          <span className="min-w-0 truncate font-display text-sm font-semibold text-ink md:text-base">
            {hospital.name}
          </span>
        </li>
      ))}
    </ul>
  )
}

// Live list from the hospitals API (data/hospitalApi.js): logo + name only, in an
// auto-scrolling carousel (pauses on hover). Skeleton pills while loading; the section hides
// itself if the request fails or the list is empty.
function HospitalNetwork() {
  const { status, hospitals } = useHospitals()

  if (status === 'error' || (status === 'ready' && hospitals.length === 0)) return null

  return (
    // bg-page + border-y keeps the white / tinted alternation between Doctors and Trending Courses
    <section id="hospital-network" className="border-y border-slate-200 bg-page py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <Eyebrow center>Hospital Network</Eyebrow>
          {/* One weight up from the other section headings (font-bold) so this one stands out */}
          <h2 className="mt-4 font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-ink md:text-3xl">
            Our <span className={highlightLight}>Hospital Network</span>
          </h2>
          <AccentRule center />
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {status === 'loading' && 'Loading hospitals…'}
        </p>
      </div>

      {/* Full-width track; edges fade out. With reduced motion it becomes a static, wrapped list. */}
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]">
        {status === 'loading' ? (
          <div aria-busy="true" className="flex w-max gap-4 px-4 py-4 motion-reduce:mx-auto motion-reduce:w-auto motion-reduce:max-w-6xl motion-reduce:flex-wrap motion-reduce:justify-center">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} aria-hidden="true" className={`${hospitalPillClass} animate-pulse`}>
                <span className="h-11 w-[4.5rem] rounded-full bg-slate-100" />
                <span className="h-4 w-48 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        ) : (
          // Two copies side by side; moving by half (-50%) loops seamlessly
          <div
            className="flex w-max animate-marquee py-4 hover:[animation-play-state:paused] motion-reduce:mx-auto motion-reduce:w-auto motion-reduce:max-w-6xl motion-reduce:animate-none motion-reduce:px-4"
            style={{ animationDuration: `${hospitals.length * HOSPITAL_SCROLL_SECONDS}s` }}
          >
            <HospitalRow hospitals={hospitals} />
            <HospitalRow hospitals={hospitals} duplicate />
          </div>
        )}
      </div>
    </section>
  )
}

// One "Why choose us" card. The outer wrapper handles the staggered fade-up reveal (with its
// delay); the inner card handles hover, so the reveal delay never slows the hover effects.
function FeatureCard({ feature, index, shown }) {
  return (
    <div
      style={{ transitionDelay: shown ? `${index * 90}ms` : '0ms' }}
      className={`transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-glow">
        {/* Soft teal wash that fades in on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/0 via-brand/0 to-brand/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Faint step number (40px) in the top-right corner. It ends above where the description starts,
            and the heading row's right padding (pr-16) keeps long headings from running under it. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-3 select-none font-display text-[2.5rem] font-bold leading-none text-brand/10 transition-colors duration-300 group-hover:text-brand/20"
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Icon in a teal gradient container, with the heading beside it */}
        <div className="relative flex items-center gap-3 pr-16">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand to-glow text-ink shadow-card transition-transform duration-300 group-hover:scale-110">
            <Icon path={feature.icon} className="h-5 w-5" />
          </div>
          <h3 className="min-w-0 font-display text-base font-semibold leading-snug text-ink">{feature.title}</h3>
        </div>
        <p className="relative mt-2 text-sm leading-normal text-slate-600">
          {feature.description}
        </p>

        {/* Bottom accent line grows on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-brand to-accent transition-transform duration-500 group-hover:scale-x-100"
        />
      </article>
    </div>
  )
}

// Why choose us: intro block (eyebrow, heading, subtext, trust badges, CTA) + 6 feature cards.
// Grid: 1 column on mobile, 2 on tablet, 3 on desktop.
function WhyChooseUs() {
  const [introRef, introShown] = useReveal(0.2)
  const [gridRef, gridShown] = useReveal(0.1)

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="relative overflow-hidden bg-white py-16 md:py-20"
    >
      {/* Soft teal glows in the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Intro block */}
        <div
          ref={introRef}
          className={`grid grid-cols-1 gap-8 transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:grid-cols-[1.3fr_1fr] lg:items-end ${
            introShown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div>
            <Eyebrow>Why Choose Us</Eyebrow>
            <h2
              id="why-choose-heading"
              className="mt-4 font-display text-2xl font-bold leading-[1.15] tracking-tight text-ink md:text-3xl"
            >
              Learn Surgery the Way <span className={highlightLight}>Specialists Teach It</span>
            </h2>
            {/* TODO: confirm "specialist-led" for the surgery programs. */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              Medical Global Academy offers specialist-led surgery education, designed to help
              healthcare professionals advance their careers with confidence.
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            {/* Trust badges */}
            <ul className="flex flex-wrap items-center gap-3 lg:justify-end" aria-label="Accreditations">
              {whyBadges.map((badge) => (
                <li
                  key={badge}
                  className="inline-flex items-center gap-2 rounded-lg border border-brand/30 bg-brand/5 px-3.5 py-2 text-sm font-semibold text-ink"
                >
                  <Icon path={shieldCheckPath} className="h-4 w-4 text-brand-ink" strokeWidth={2} />
                  {badge} Accredited
                </li>
              ))}
            </ul>

            <Link
              to="/courses"
              className={`group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-glow hover:shadow-glow ${focusRing}`}
            >
              Explore Courses
              <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Feature cards */}
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} shown={gridShown} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SurgeryHome() {
  const statsRef = useRef(null)
  const [statsVisible, setStatsVisible] = useState(false)
  const { status: facultyStatus, doctors, retry: retryFaculty } = useFaculty()
  const previewDoctors = doctors.slice(0, 4)
  const [activeDoctor, setActiveDoctor] = useState(null)
  const [blinkCount, setBlinkCount] = useState(0)

  const selectDoctor = (i) => {
    setActiveDoctor(i)
    setBlinkCount((c) => c + 1)
  }

  useEffect(() => {
    const node = statsRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="font-body text-body">
      {/* 1. Hero */}
      {/* Top padding = fixed navbar height (Navbar is fixed on Home: py-3 + 44px logo + 1px border,
          md: py-4 + 52px logo + 1px border). Change both together. */}
      <section className="relative overflow-hidden bg-forest pt-17.25 text-white md:pt-21.25">
        {/* Background photo, 900px+ (below that it sits in HeroBadges). Contain, not cover: width and
            height are auto, so it keeps its 1600x692 shape and is never cropped, limited by max-w-full and
            max-h-full and never upscaled. Pinned bottom-right. Cover cropped the far-right doctor at most widths.
            Its left edge fades into the bg-forest background (8%). The top edge is intentionally NOT
            faded, so the photo stays crisp at the top. Decorative, so alt="". */}
        <img
          src={HERO_IMAGE_SRC}
          alt=""
          width="1600"
          height="692"
          fetchPriority="high"
          decoding="async"
          className="pointer-events-none absolute bottom-0 right-0 hidden h-auto max-h-full w-auto max-w-full [mask-image:linear-gradient(to_right,transparent,#000_8%)] hero:block"
        />

        {/* Text on the left, badges over the photo on the right (stacked on mobile).
            Extra bottom padding leaves room for the stats strip that overlaps the hero's lower edge. */}
        <div className="relative mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-4 pt-6 pb-28 sm:px-6 md:pt-10 md:pb-32 hero:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] hero:gap-10 hero:pt-12 xl:gap-12 xl:px-8">
          <div className="min-w-0 text-left">
            <div className="mb-6 flex items-center gap-3 motion-safe:animate-fade-up">
              <span className="h-px w-8 shrink-0 bg-brand sm:w-12" />
              <span className="min-w-0 text-[10px] font-semibold uppercase tracking-[0.14em] sm:whitespace-nowrap text-brand sm:text-xs sm:tracking-[0.25em]">
                Welcome to Medical Global Academy
              </span>
            </div>
            <h1
              className="mb-6 font-display text-[clamp(1.75rem,6vw,3.75rem)] hero:text-[clamp(2.5rem,4.2vw,3.6rem)] font-bold leading-[1.08] tracking-tight motion-safe:animate-fade-up [animation-delay:100ms]"
            >
              {/* One phrase per line; sizes are capped so neither line wraps at any breakpoint */}
              <span className="block">
                Master <span className={gradientDark}>Surgery.</span>
              </span>
              <span className="block">
                Lead with <span className={gradientDark}>Confidence.</span>
              </span>
            </h1>
            {/* Topics taken from the live API's surgery course names and descriptions (29 Oct 2026). */}
            <p className="mb-10 max-w-[540px] text-base leading-relaxed text-slate-300 md:text-lg motion-safe:animate-fade-up [animation-delay:200ms]">
              Fellowship programs in general, laparoscopic, minimal access, robotic and oncological
              surgery, covering preoperative assessment, operative decision-making, postoperative
              care and the management of complications.
            </p>
            <div className="flex flex-col justify-start gap-4 sm:flex-row motion-safe:animate-fade-up [animation-delay:300ms]">
              <Link
                to="/courses"
                className="group inline-flex w-full items-center justify-center rounded-lg bg-brand px-8 py-3.5 text-sm font-semibold tracking-wide text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-glow hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:w-auto"
              >
                Our Courses
                <svg viewBox="0 0 24 24" className="ml-2 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14 M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link
                to="/contact"
                className="group inline-flex w-full items-center justify-center rounded-lg border border-white/30 px-8 py-3.5 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:w-auto"
              >
                Contact Us
                <svg viewBox="0 0 24 24" className="ml-2 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14 M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>

            <ul className="mt-10 grid max-w-135 grid-cols-2 gap-x-4 gap-y-4 border-t border-white/10 pt-6 motion-safe:animate-fade-up [animation-delay:400ms]">
              {heroTrust.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2 text-xs text-slate-300 sm:text-sm even:border-l even:border-white/15 even:pl-4"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <HeroBadges />
        </div>
      </section>

      {/* 2. Stats bar: a glass strip that overlaps the bottom of the hero.
          The section's own background is transparent where it overlaps, then page grey below. */}
      <section
        ref={statsRef}
        className="relative z-10 -mt-16 bg-[linear-gradient(to_bottom,transparent_4rem,var(--color-page)_4rem)] px-4 sm:px-6"
      >
        <div className="mx-auto grid max-w-5xl grid-cols-2 overflow-hidden rounded-xl border border-brand/25 bg-deep/80 shadow-glow backdrop-blur-xl md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-4 py-6 text-center md:py-8 ${i % 2 === 0 ? 'border-r border-white/10' : ''} ${
                i < 2 ? 'border-b border-white/10 md:border-b-0' : ''
              } ${i === 1 ? 'md:border-r' : ''}`}
            >
              <div className="font-display text-3xl font-bold text-brand md:text-4xl">
                <CountUp end={stat.value} suffix={stat.suffix} start={statsVisible} />
              </div>
              <div className="mt-2 text-sm text-slate-300 md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Trending courses (right after the hero and its stats strip) */}
      <TrendingCourses />

      {/* 4. Accreditation: full-width banner image with link hotspots */}
      <AccreditationSection />

      {/* 4b. How Our Programs Work (teaching approach; components/TeachingApproach.jsx). Placed here for
          review; move this one line to reposition the whole section. */}
      <TeachingApproach />

      {/* 5. Doctors preview */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <Eyebrow center>Our Medical Experts</Eyebrow>
            <h2 className="mt-4 font-display text-2xl font-bold leading-[1.15] tracking-tight text-ink md:text-3xl">
              Meet Our <span className={highlightLight}>Expert Doctors</span>
            </h2>
            {/* TODO: confirm this description once the surgery faculty is confirmed. */}
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              Our team of experienced surgeons and medical specialists provides advanced
              training and academic excellence.
            </p>
          </div>

          <p role="status" aria-live="polite" className="sr-only">
            {facultyStatus === 'loading' && 'Loading doctors…'}
          </p>

          {facultyStatus === 'loading' && (
            <div aria-busy="true" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }, (_, i) => (
                <DoctorCardSkeleton key={i} />
              ))}
            </div>
          )}

          {facultyStatus === 'error' && (
            <div role="alert" className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-page p-6 text-center">
              <p className="font-display text-lg font-semibold text-ink">We couldn&apos;t load our doctors</p>
              <p className="mt-1 text-sm text-slate-600">Please check your connection and try again.</p>
              <button
                type="button"
                onClick={retryFaculty}
                className="mt-4 inline-flex h-11 items-center justify-center rounded-lg bg-brand px-6 text-sm font-semibold text-ink transition-colors hover:bg-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                Try again
              </button>
            </div>
          )}

          {facultyStatus === 'ready' && previewDoctors.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {previewDoctors.map((doctor, i) => (
                <DoctorCard
                  key={activeDoctor === i ? `${doctor.id}-${blinkCount}` : doctor.id}
                  doctor={doctor}
                  selected={activeDoctor === i}
                  onSelect={() => selectDoctor(i)}
                />
              ))}
            </div>
          )}

          {facultyStatus !== 'error' && (
            <div className="mt-10 text-center">
              <Link
                to="/doctor"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-deep/30 px-6 text-sm font-semibold text-deep transition-colors hover:border-deep hover:bg-deep hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                View all faculty
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          )}

          {/* TODO: confirm each doctor's credentials before describing the team as verified.
              Shown only once FACULTY_CONFIRMED is true (data/facultyApi.js). */}
          {FACULTY_CONFIRMED && facultyStatus === 'ready' && (
            <p className="mt-6 text-center text-sm text-slate-600">
              All doctors are verified · CPD &amp; ACTD accredited
            </p>
          )}
        </div>
      </section>

      {/* 6. Hospital network (live from the hospitals API) */}
      <HospitalNetwork />

      {/* 7. Career Pathway (sticky column + stacking step cards; components/CareerPathway.jsx) */}
      <CareerPathway />

      {/* 8. Why choose us */}
      <WhyChooseUs />

      {/* 9. Testimonials */}
      {SHOW_TESTIMONIALS && (
        <section className="overflow-hidden bg-page py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="mb-10 text-center">
              <h2 className="font-display text-2xl font-bold leading-[1.15] tracking-tight text-ink md:text-3xl">
                What Our <span className={highlightLight}>Doctors Say</span>
              </h2>
              <AccentRule center />
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
                Hear from healthcare professionals who advanced their careers with our
                specialist-led programs.
              </p>
            </div>
          </div>
          <TestimonialsMarquee />
        </section>
      )}

      {/* 10. FAQ */}
      <FaqSection
        variant="dark"
        defaultOpen={0}
        title="Frequently asked questions from our students"
        items={surgeryFaqs}
      />
    </div>
  )
}

export default SurgeryHome