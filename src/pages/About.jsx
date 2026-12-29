import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ValuesSection from '../components/ValuesSection.jsx'
import StatsCounter from '../components/StatsCounter.jsx'
import EligibilitySection from '../components/EligibilitySection.jsx'
import { FOUNDED_YEAR } from '../constants/site.js'
import Eyebrow from '../components/Eyebrow.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { useCanonical } from '../hooks/useCanonical.js'
import { useMetaRobots } from '../hooks/useMetaRobots.js'

// Light card, same look as the Home page "Why choose us" cards
const lightCard =
  'group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-glow motion-reduce:transition-none motion-reduce:hover:translate-y-0'
const iconTile =
  'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand to-glow text-ink shadow-card transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none'

// Hero stats row. Founded comes from FOUNDED_YEAR; the other three were supplied for the hero design.
const heroStats = [
  { value: String(FOUNDED_YEAR), label: 'Founded', accent: true },
  { value: '25+', label: 'Years Faculty Experience' },
  { value: '15+', label: 'Expert Doctors' },
  { value: '98%', label: 'Success Rate' },
]

const recognitions = ['CPD Accredited', 'ACTD Accredited', 'Global Recognition']

// "Our Journey" timeline. Edit years, titles and text here; milestones show in this order.
// highlight: coral year circle, used for the two accreditation milestones.
const journey = [
  {
    year: '2020',
    title: 'Started Small',
    line: 'Our very first batch had just 5 doctors — a small beginning, but with a clear vision for structured, accredited specialty education.',
    // Flag
    icon: 'M5 21V4 M5 4h13l-3 4.5 3 4.5H5',
  },
  {
    year: '2021',
    title: 'Growing Trust',
    line: 'Word started to spread. As doctors saw results, batch sizes grew steadily, and more practicing doctors trusted MGA with their specialty training.',
    // Rising trend line
    icon: 'M3 17l6-6 4 4 8-8 M15 7h6v6',
  },
  {
    year: '2022',
    title: 'Course Catalog Expansion',
    line: 'Growth continued across 30+ medical departments — Cardiology, Surgery, Orthopaedics, Oncology, Dermatology, Gastroenterology, Pathology, Critical Care, Obstetrics & Gynaecology, Neurology and more — each with its own structured fellowship and diploma courses.',
    // Stacked layers
    icon: 'M12 3l9 4.5-9 4.5-9-4.5z M3 12l9 4.5 9-4.5 M3 16.5L12 21l9-4.5',
  },
  {
    year: '2023',
    title: 'Hybrid Learning Model Introduced',
    line: 'Introduced an online + hybrid delivery format (e.g. Molecular Pathology programs) so a growing number of doctors could learn on a flexible schedule.',
    // Screen
    icon: 'M3 5h18v11H3z M8 20h8 M12 16v4',
  },
  {
    year: '2024',
    title: 'ACTD Alignment Achieved',
    line: 'Programs certified and aligned with ACTD standards — a globally recognized verification mark.',
    // Shield with a tick
    icon: 'M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6z M8.5 12l2.5 2.5 4.5-5',
    highlight: true,
  },
  {
    year: '2025',
    title: 'CPD Accreditation Achieved',
    line: 'Training programs accredited under CPD (Continuing Professional Development) standards, strengthening quality and credibility.',
    // Medal
    icon: 'M12 15a6 6 0 100-12 6 6 0 000 12z M8.2 13.9L7 22l5-3 5 3-1.2-8.1',
    highlight: true,
  },
  {
    year: '2026',
    title: 'A Leading Name in India',
    line: 'From 5 doctors to thousands trained, across 30+ departments and 600+ courses — Medical Global Academy stands among the few academies in India offering accredited fellowship and PG diploma courses at this level.',
    // Trophy
    icon: 'M7 4h10v6a5 5 0 01-10 0z M7 6H3.5v1A3.5 3.5 0 007 10.5 M17 6h3.5v1a3.5 3.5 0 01-3.5 3.5 M12 15v5 M8 20h8',
  },
]

// Teaching approach steps. Describes how the programs are delivered; no outcome claims.
// TODO: confirm the faculty claim ("experienced specialists") with the academic team.
const approach = [
  {
    title: 'Case-Based Learning',
    line: 'Topics are taught through clinical cases, from presentation to management.',
    icon: 'M9 4h6v3H9z M7 5H5v15h14V5h-2 M9 12h6 M9 16h4',
  },
  {
    title: 'Specialist-Led Faculty',
    line: 'Sessions are led by experienced specialists in the field.',
    icon: 'M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1 M9.5 10a3 3 0 100-6 3 3 0 000 6z M21 19v-1a4 4 0 00-3-3.87 M16 4.13a3 3 0 010 5.74',
  },
  {
    title: 'Flexible Online Access',
    line: 'Live and recorded sessions you can fit around clinical work.',
    icon: 'M3 5h18v11H3z M8 20h8 M12 16v4',
  },
  {
    title: 'Certification',
    line: 'A certificate on completion, from a CPD and ACTD accredited provider.',
    icon: 'M12 15a6 6 0 100-12 6 6 0 000 12z M8.2 13.9L7 22l5-3 5 3-1.2-8.1',
  },
]

// Grouped from the live course API (name/slug filter, checked 29 Oct 2026). `courses` lists the
// slugs behind each card; `line` only repeats topics named in those course descriptions.
// Not grouped here: paediatric, gynaecology, ENT, eye, dental, urology and GI endoscopy courses,
// and the courses that are also listed on another MGA specialty site (see surgeryCourseApi.js).
// TODO: confirm the six groups and their wording with the academic team.
const specializations = [
  {
    title: 'General & GI Surgery',
    line: 'Gastrointestinal, hepatobiliary, colorectal and bariatric surgery, with perioperative care.',
    courses: [
      'fellowship-in-general-surgery',
      'fellowship-in-gastrointestinal-gi-surgery',
      'fellowship-in-colorectal-surgery',
      'fellowship-in-bariatric-surgery',
      'fellowship-in-trauma-surgery',
    ],
    // Scalpel: handle and blade
    icon: 'M2.5 21.5l8-8 M10.5 13.5L17 7c1.6-1.6 3.6-2.6 4.5-2.5.1.9-.9 2.9-2.5 4.5l-6.5 6.5z',
  },
  {
    title: 'Laparoscopic & Robotic Surgery',
    line: 'Laparoscopic principles, safe access, suturing and knot-tying, hernia repair and robotic-assisted techniques.',
    courses: [
      'fellowship-in-laparoscopic-surgery',
      'fellowship-in-laparoscopy',
      'fellowship-in-laparoscopic-hernia-surgery',
      'fellowship-in-minimal-access-surgery',
      'fellowship-in-minimally-invasive-surgery',
      'fellowship-in-robotic-surgery',
    ],
    // Grasper: long shaft, open jaws and two ring handles
    icon: 'M8.5 15.5L17 7 M17 7l.5-4.5 M17 7l4.5-.5 M8.5 15.5l-2 2 M8.5 15.5l2 2 M5 21a2 2 0 100-4 2 2 0 000 4z M12 22a2 2 0 100-4 2 2 0 000 4z',
  },
  {
    title: 'Surgical Oncology',
    line: 'Tumour staging, oncologic surgical planning and lymph-node management, including breast and head & neck cancers.',
    courses: [
      'fellowship-in-surgical-oncology',
      'fellowship-in-oncosurgery',
      'fellowship-in-breast-onco-surgery',
      'fellowship-in-breast-surgery',
      'fellowship-in-head-and-neck-oncosurgery',
      'fellowship-in-head-neck-surgery',
    ],
    // Surgical scissors
    icon: 'M6 9a3 3 0 100-6 3 3 0 000 6z M6 21a3 3 0 100-6 3 3 0 000 6z M8.2 8.2L20 19 M8.2 15.8L20 5',
  },
  {
    title: 'Plastic & Reconstructive Surgery',
    line: 'Wound healing, skin grafts and flaps, burn reconstruction, hand surgery and aesthetic procedures.',
    courses: [
      'fellowship-in-plastic-surgery',
      'fellowship-in-cosmetic-surgery',
      'fellowship-in-burn-reconstructive-surgery',
      'fellowship-in-hand-surgery',
    ],
    // Curved needle with a trailing thread
    icon: 'M4 11a8 8 0 0116 0 M4 11l1.6.9 M20 11c0 3.5-2.5 4-4.5 5.5S14 20 17 21',
  },
  {
    title: 'Orthopedic & Arthroscopic Surgery',
    line: 'Fracture management, joint reconstruction, knee and shoulder arthroscopy, sports injuries and spine disorders.',
    courses: [
      'fellowship-in-orthopedic-surgery',
      'fellowship-in-arthroscopy',
      'fellowship-in-arthroscopy-and-sports-medicine',
      // TODO: spine overlap. These two are not caught by the other specialty site's filter but
      // may belong there too (see surgeryCourseApi.js); decide where they belong.
      'fellowship-in-spine-surgery',
      'fellowship-in-endoscopic-spine-surgery',
    ],
    // Bone: shaft with a rounded knuckle at each end
    icon: 'M7 14.5L14.5 7 M9.5 17L17 9.5 M14.5 7a2.2 2.2 0 113.1-3.1A2.2 2.2 0 1120.1 7 2.2 2.2 0 0117 9.5 M7 14.5a2.2 2.2 0 10-3.1 3.1A2.2 2.2 0 103.9 20.1 2.2 2.2 0 009.5 17',
  },
  {
    title: 'Cardiothoracic & Vascular Surgery',
    line: 'Lung resection and VATS, coronary and valve surgery, and open and endovascular vascular repair.',
    courses: [
      'fellowship-in-thoracic-surgery',
      'fellowship-in-vascular-surgery',
      // TODO: cardiology overlap. These four are also shown on the cardiology site; decide where they belong.
      'fellowship-in-cardiothoracic-surgery',
      'fellowship-in-cardiac-surgery',
      'fellowship-in-minimally-invasive-cardiac-surgery',
      'fellowship-in-pediatric-cardiac-surgery',
    ],
    // Heart outline with a stitched line down the middle
    icon: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z M12 9.5v7 M10.5 11.5h3 M10.5 14.5h3',
  },
]

// TODO: confirm "Clinical Mentorship" is part of the surgery programs (company-level label kept as is).
const learningModes = [
  {
    label: 'Live Online Classes',
    icon: 'M3 5h18v11H3z M8 20h8 M12 16v4 M10 8.5v4l3.5-2-3.5-2z',
  },
  {
    label: 'Self-Paced Learning',
    icon: 'M12 21a9 9 0 100-18 9 9 0 000 18z M12 7v5l3 2',
  },
  {
    label: 'Clinical Mentorship',
    icon: 'M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1 M9.5 10a3 3 0 100-6 3 3 0 000 6z M21 19v-1a4 4 0 00-3-3.87 M16 4.13a3 3 0 010 5.74',
  },
]

// Mission & Vision: final section on the page, same pattern as the other MGA specialty sites
const missionVision = [
  {
    label: 'Our Mission',
    icon: 'M12 22a10 10 0 100-20 10 10 0 000 20z M12 16a4 4 0 100-8 4 4 0 000 8z M12 13a1 1 0 100-2 1 1 0 000 2z',
    text: `Since ${FOUNDED_YEAR}, our mission has been to equip healthcare professionals with the surgical knowledge, clinical judgement and confidence they need to deliver better care for every patient they treat.`,
  },
  {
    label: 'Our Vision',
    icon: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z M12 15a3 3 0 100-6 3 3 0 000 6z',
    text: 'To be the most trusted destination for continuing surgical education worldwide, empowering every surgeon and healthcare professional to learn, grow and lead.',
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

function AccentRule() {
  return <div aria-hidden="true" className="mt-4 h-1 w-14 rounded-full bg-linear-to-r from-brand to-accent" />
}

// Accent line along the bottom of a card that grows on hover
function CardAccent() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-brand to-accent transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
    />
  )
}

// Suture line on a 1200x120 grid: short stitches following a gentle wave, with a small
// cross-stitch every fifth gap. Built once at load; the shapes never change.
const sutureY = (x) => 60 + 16 * Math.sin((x / 300) * Math.PI * 2)
const pt = (x) => `${x} ${sutureY(x).toFixed(1)}`
let stitchPath = ''
let crossPath = ''
for (let x = 0; x < 1200; x += 20) {
  stitchPath += `M${pt(x + 4)} L${pt(x + 16)} `
  if (x > 0 && x % 100 === 0) {
    const y = sutureY(x)
    crossPath += `M${x - 4} ${(y - 4).toFixed(1)} L${x + 4} ${(y + 4).toFixed(1)} M${x - 4} ${(y + 4).toFixed(1)} L${x + 4} ${(y - 4).toFixed(1)} `
  }
}

// slice (not none) keeps the stitches and crosses undistorted; narrow screens show the middle part
function SutureTrace({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 120"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-brand ${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <path d={stitchPath} strokeWidth="2.5" />
      <path d={crossPath} strokeWidth="1.5" />
    </svg>
  )
}

// Faint surgical line-art behind the "Credibility & Recognition" card:
// operating-lamp rings, two stitched curves and a few "+" marks
function SurgicalPattern() {
  const plusMarks = [[60, 50], [170, 110], [250, 40], [90, 190], [300, 200], [370, 270], [200, 260]]
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
    >
      <g className="stroke-white" strokeOpacity="0.08" strokeWidth="1">
        {[16, 32, 50, 70].map((r) => (
          <circle key={r} cx="340" cy="64" r={r} />
        ))}
      </g>
      <circle cx="340" cy="64" r="5" className="fill-glow" fillOpacity="0.2" />
      <g className="stroke-white" strokeOpacity="0.1" strokeWidth="1.5" strokeDasharray="8 7" strokeLinecap="round">
        <path d="M-10 250C70 205 150 290 240 240S360 200 410 225" />
        <path d="M-10 140C40 120 90 160 150 135" />
      </g>
      <g className="stroke-glow" strokeOpacity="0.25" strokeWidth="1.2" strokeLinecap="round">
        {plusMarks.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x - 4} ${y}h8 M${x} ${y - 4}v8`} />
        ))}
      </g>
    </svg>
  )
}

// Numbered steps, each with a card: a row on desktop, a vertical timeline below lg.
// A thin line joins the number circles in both layouts.
function ApproachSteps() {
  return (
    <ol className="relative mx-auto grid max-w-2xl grid-cols-1 gap-5 lg:max-w-none lg:grid-cols-4">
      <li
        aria-hidden="true"
        className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-linear-to-r from-brand to-accent lg:block"
      />
      {approach.map((step, i) => (
        <li key={step.title} className="relative flex items-start gap-4 lg:flex-col lg:items-stretch lg:gap-5">
          {/* Below lg: line down to the next number, so it stops at the last one */}
          {i < approach.length - 1 && (
            <span aria-hidden="true" className="absolute top-12 -bottom-5 left-6 w-px bg-brand/50 lg:hidden" />
          )}
          <span
            aria-hidden="true"
            className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand bg-white font-display text-sm font-bold text-brand-ink lg:mx-auto"
          >
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className={`${lightCard} min-w-0 flex-1 p-5 lg:p-6`}>
            {/* Icon and heading in one row. min-h-11 = two heading lines, so descriptions line up across cards on desktop */}
            <div className="flex items-center gap-3 lg:min-h-11">
              <span className={iconTile}>
                <Icon path={step.icon} className="h-5 w-5" />
              </span>
              <h3 className="min-w-0 font-display text-base font-semibold leading-snug text-ink">{step.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.line}</p>
            <CardAccent />
          </div>
        </li>
      ))}
    </ol>
  )
}

// One milestone: year circle and card. The card fades up once, when it scrolls into view.
function JourneyMilestone({ milestone, isLast }) {
  const itemRef = useRef(null)
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    if (seen) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSeen(true)
      },
      { threshold: 0.2 }
    )
    observer.observe(itemRef.current)
    return () => observer.disconnect()
  }, [seen])

  return (
    <li ref={itemRef} className="relative flex items-start gap-4 lg:gap-6">
      {/* Covers the end of the timeline line, so it stops at the last circle */}
      {isLast && <span aria-hidden="true" className="absolute top-12 bottom-0 left-6 w-px bg-page" />}
      <span
        className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 bg-white font-display text-sm font-bold ${
          milestone.highlight ? 'border-accent text-accent' : 'border-brand text-brand-ink'
        }`}
      >
        {milestone.year}
      </span>
      <div className={`min-w-0 flex-1 ${seen ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0'}`}>
        <div className={`${lightCard} p-5 lg:p-6`}>
          <div className="flex items-center gap-3">
            <span className={iconTile}>
              <Icon path={milestone.icon} className="h-5 w-5" />
            </span>
            <h3 className="min-w-0 font-display text-base font-semibold leading-snug text-ink">{milestone.title}</h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{milestone.line}</p>
          <CardAccent />
        </div>
      </div>
    </li>
  )
}

// Vertical timeline in the style of ApproachSteps, with one line running brand to accent down the circles
function JourneyTimeline() {
  return (
    <div className="relative mx-auto max-w-3xl">
      <span aria-hidden="true" className="absolute top-6 bottom-0 left-6 w-px bg-linear-to-b from-brand to-accent" />
      <ol className="space-y-5">
        {journey.map((milestone, i) => (
          <JourneyMilestone key={milestone.title} milestone={milestone} isLast={i === journey.length - 1} />
        ))}
      </ol>
    </div>
  )
}

function About() {
  useCanonical()
  useMetaRobots()

  return (
    <div className="font-body text-body">
      {/* 1. Hero: centred two-line heading, intro, two CTAs and a stats row */}
      <section aria-labelledby="about-hero-heading" className="relative overflow-hidden bg-forest-dark text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-dark" />

        {/* Navbar is sticky (in flow) here, so the top padding is just the gap below it */}
        <div className="relative mx-auto max-w-[1140px] px-4 pt-14 text-center sm:px-6 md:pt-20">
          <h1
            id="about-hero-heading"
            className="font-display text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.75rem] lg:text-[3.25rem] motion-safe:animate-fade-up [animation-delay:100ms]"
          >
            <span className="block">Specialist surgical education,</span>
            <span className="block text-brand">built on clinical practice</span>
          </h1>

          <p className="mx-auto mt-6 max-w-[40rem] text-base leading-relaxed text-slate-300 md:text-lg motion-safe:animate-fade-up [animation-delay:200ms]">
            Since {FOUNDED_YEAR}, Medical Global Academy has helped practising doctors build surgical
            expertise through structured, accredited programs taught by faculty who still operate.
          </p>

          {/* Phones: the two buttons stack at full width; from sm they sit side by side */}
          <div className="mx-auto mt-9 flex max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center motion-safe:animate-fade-up [animation-delay:300ms]">
            <Link
              to="/doctor"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand px-7 text-sm sm:w-auto font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-glow hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Meet Our Faculty
              <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 10h12 M11 5l5 5-5 5" />
              </svg>
            </Link>
            <Link
              to="/courses"
              className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-white/25 bg-transparent px-7 text-sm sm:w-auto font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Explore Courses
            </Link>
          </div>

        </div>

        {/* Stats in a glass panel, like the Home page stats strip: 2x2 below md, one row with separators from md */}
        {/* TODO: verify the 25+, 15+ and 98% figures before publishing (supplied for this design). */}
        <div className="relative mx-auto mt-12 max-w-[1140px] px-4 pb-14 sm:px-6 md:mt-14 md:pb-20">
          <dl className="grid grid-cols-2 gap-y-8 rounded-xl border border-brand/25 bg-brand/[0.06] py-8 text-center shadow-glow backdrop-blur md:grid-cols-4 md:gap-y-0 md:divide-x md:divide-white/10 motion-safe:animate-fade-up [animation-delay:400ms]">
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center px-3">
                <dt className="order-last mt-1.5 text-xs font-medium text-slate-300 sm:text-sm">{stat.label}</dt>
                <dd className={`font-display text-3xl font-extrabold leading-none md:text-4xl ${stat.accent ? 'text-brand' : 'text-white'}`}>
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Who we are: visual card on the left (desktop), text on the right */}
      <section className="relative overflow-hidden bg-white py-20 md:py-24">
        <div className="relative mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="lg:order-2">
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="mt-4 font-display text-2xl font-bold leading-[1.15] tracking-tight text-ink md:text-3xl">
              Advancing Surgical Education for{' '}
              <span className="text-brand-ink">Modern Healthcare</span>
            </h2>
            <AccentRule />
            {/* TODO: confirm the faculty claim ("experienced specialists") with the academic team. */}
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Founded in {FOUNDED_YEAR}, we have spent every year since then supporting doctors
                with structured, accredited courses that fit around their clinical work, so they can
                learn, upskill and advance without stepping away from patient care.
              </p>
              <p>
                Medical Global Academy was founded on a commitment to clinical excellence. Our
                surgery programs are shaped around what doctors meet in practice, from general and
                gastrointestinal surgery to laparoscopic, orthopedic and plastic surgery and surgical
                oncology, with teaching from experienced specialists.
              </p>
              <p>
                We aim to bridge the gap between general medical training and surgical
                specialisation, giving doctors a structured, case-based path to deepen their
                understanding of surgical anatomy, perioperative care and surgical decision-making,
                through fellowships such as General Surgery, Laparoscopic Surgery and Surgical Oncology.
              </p>
            </div>
          </div>

          <div className="relative lg:order-1">
            {/* Brand glow behind the card */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_40%_40%,color-mix(in_srgb,var(--color-brand)_22%,transparent),transparent_70%)] blur-2xl"
            />
            <div className="relative overflow-hidden rounded-2xl border border-brand/25 bg-linear-to-br from-ink from-30% to-deep p-6 text-white shadow-glow md:p-8">
              {/* Soft coral light in the top corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,color-mix(in_srgb,var(--color-accent)_22%,transparent),transparent_55%)]"
              />
              <SurgicalPattern />
              <div className="relative">
                {/* Icon and heading in one row */}
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand text-ink">
                    <Icon
                      path="M3 21h18 M5 21V10 M19 21V10 M9 21V10 M15 21V10 M2 10l10-6 10 6"
                      className="h-6 w-6"
                    />
                  </div>
                  <h3 className="font-display text-xl font-semibold leading-snug md:text-2xl">Credibility &amp; Recognition</h3>
                </div>
                <p className="mt-4 leading-relaxed text-white">
                  Our programs carry CPD and ACTD accreditation, so the qualifications you earn are
                  recognised and support your continuing professional development wherever you practise.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {recognitions.map((r) => (
                    <span
                      key={r}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white"
                    >
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-glow" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8.5l3.5 3.5 6.5-7" />
                      </svg>
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey: milestone timeline */}
      <section className="relative overflow-hidden bg-page py-20 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-light" />
        <div className="relative mx-auto max-w-[1140px] px-4 sm:px-6">
          <SectionHeader eyebrow="Our Journey" title="How We" highlight="Got Here" />
          <JourneyTimeline />
        </div>
      </section>

      {/* 3. Live programme counts from the course API */}
      <StatsCounter footnote={`Serving doctors since ${FOUNDED_YEAR}`} />

      {/* Values */}
      <ValuesSection />

      {/* Teaching approach: numbered 4-step strip */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
          <SectionHeader eyebrow="Our Teaching Approach" title="How Our" highlight="Programs Work" />
          <ApproachSteps />
        </div>
      </section>

      {/* Eligibility: who can apply */}
      <EligibilitySection />

      {/* 4. Specializations: centred header + card grid */}
      <section className="relative overflow-hidden bg-page py-20 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-light" />
        <div className="relative mx-auto max-w-[1140px] px-4 sm:px-6">
          <SectionHeader eyebrow="Programs" title="High-Demand" highlight="Surgical Specializations" />

          {/* 3 per row on desktop, 2 on tablet, 1 on mobile. Cards in a row share the same height. */}
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {specializations.map((s, i) => (
              <li
                key={s.title}
                className={`${lightCard} p-5 lg:p-6`}
              >
                {/* Step number, small, in the top-right corner. The heading row's right padding (pr-12)
                    keeps the space under it free, so long headings wrap before reaching it. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-3.5 select-none font-display text-2xl font-bold leading-none text-brand/15 transition-colors duration-300 group-hover:text-brand/30"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                {/* Icon and heading in one row, vertically centred */}
                <div className="relative flex items-center gap-3 pr-12">
                  <span className={iconTile}>
                    <Icon path={s.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="min-w-0 font-display text-base font-semibold leading-snug text-ink">{s.title}</h3>
                </div>
                <p className="relative mt-3 text-sm leading-relaxed text-slate-600">{s.line}</p>
                <CardAccent />
              </li>
            ))}
          </ul>

          <div className="mt-10 text-center">
            <Link
              to="/courses"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-brand-ink/40 px-6 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-ink hover:bg-brand-ink hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page motion-reduce:transition-none"
            >
              Browse all surgery courses
              <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 10h12 M11 5l5 5-5 5" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Flexible learning */}
      <section className="relative overflow-hidden bg-white py-20 md:py-24">
        <div className="relative mx-auto max-w-[1140px] px-4 sm:px-6">
          <SectionHeader
            title="Designed for"
            highlight="Working Medical Professionals"
            intro="We know doctors don't have time to step away from practice. Our programs combine live sessions, recorded lectures and mentorship so you can build surgical expertise on a schedule that works around your shifts."
          />

          <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
            {learningModes.map((m) => (
              <li
                key={m.label}
                className={`${lightCard} flex items-center gap-4 p-5 sm:flex-col sm:p-6 sm:text-center`}
              >
                <span className={iconTile}>
                  <Icon path={m.icon} className="h-5 w-5" />
                </span>
                <span className="font-display text-base font-semibold leading-snug text-ink">{m.label}</span>
                <CardAccent />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Mission & Vision — final section on the page */}
      <section className="relative overflow-hidden bg-forest-dark py-20 text-white md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_30%,color-mix(in_srgb,var(--color-brand)_20%,transparent),transparent_70%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-dark" />
        <SutureTrace className="opacity-[0.15]" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionHeader
            light
            eyebrow="Mission & Vision"
            title="Why We Exist,"
            highlight="And Where We're Headed"
          />
          <div className="grid gap-5 text-left md:grid-cols-2">
            {missionVision.map((block) => (
              <div
                key={block.label}
                className="group rounded-2xl border border-white/10 bg-brand/[0.06] p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-glow motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-8"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                    <Icon path={block.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{block.label}</h3>
                </div>
                <p className="mt-4 text-base leading-relaxed text-slate-300">{block.text}</p>
              </div>
            ))}
          </div>
          <Link
            to="/courses"
            className="group mt-12 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brand px-7 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-glow hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            Enroll Today
            <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10h12 M11 5l5 5-5 5" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About
