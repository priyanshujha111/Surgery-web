import { BookOpen, GraduationCap, ShieldCheck } from 'lucide-react'

// Right side of the Courses page hero: a crossed scalpel and surgical scissors over a medical cross,
// ringed by a line of sutures, with three small floating cards (same idea as the Home hero badges).
// Drawn in code with the site's colour tokens, so there is no image to load.

// Small "+" marks around the ring, like the ones in the Home hero photo: [x, y, half size, opacity]
const plusMarks = [
  [52, 92, 9, 0.5],
  [432, 70, 7, 0.35],
  [446, 268, 10, 0.45],
  [96, 318, 6, 0.3],
]

// Evenly spaced grip lines on the scalpel handle
const gripLines = [34, 44, 54, 64, 74]

function SurgicalInstruments() {
  return (
    <svg viewBox="0 0 480 360" aria-hidden="true" className="h-full w-full overflow-visible" fill="none">
      <defs>
        <radialGradient id="course-hero-glow">
          <stop offset="0%" stopColor="var(--color-brand)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--color-brand)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="course-hero-disc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-brand)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--color-brand)" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="course-hero-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="var(--color-glow)" />
        </linearGradient>
        <linearGradient id="course-hero-handle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-glow)" />
          <stop offset="100%" stopColor="var(--color-brand)" />
        </linearGradient>
      </defs>

      {/* Glow, disc, and a ring of suture stitches */}
      <circle cx="240" cy="180" r="215" fill="url(#course-hero-glow)" />
      <circle cx="240" cy="180" r="128" fill="url(#course-hero-disc)" stroke="var(--color-brand)" strokeOpacity="0.35" />
      <circle
        cx="240"
        cy="180"
        r="158"
        stroke="var(--color-brand)"
        strokeOpacity="0.55"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="13 10"
      />
      {/* Coral arc: the site's accent */}
      <path d="M338 56A158 158 0 0 1 392 138" stroke="var(--color-accent)" strokeWidth="4" strokeLinecap="round" />

      {/* Medical cross behind the instruments */}
      <path
        d="M216 96h48a8 8 0 0 1 8 8v44h44a8 8 0 0 1 8 8v48a8 8 0 0 1-8 8h-44v44a8 8 0 0 1-8 8h-48a8 8 0 0 1-8-8v-44h-44a8 8 0 0 1-8-8v-48a8 8 0 0 1 8-8h44v-44a8 8 0 0 1 8-8z"
        fill="var(--color-brand)"
        fillOpacity="0.16"
      />

      {/* Surgical scissors */}
      <g transform="translate(240 180) rotate(-42)">
        {[1, -1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path d="M4 2L-5 -4L-13 -108Q-12 -116 -7 -112Q1 -60 7 -6Z" fill="url(#course-hero-steel)" />
            <path d="M0 0C6 26 13 40 17 62" stroke="url(#course-hero-steel)" strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="22" cy="86" rx="15" ry="22" transform="rotate(-8 22 86)" stroke="var(--color-glow)" strokeWidth="6.5" />
          </g>
        ))}
        <circle r="5.5" fill="var(--color-deep)" stroke="white" strokeWidth="2" />
      </g>

      {/* Scalpel, on top */}
      <g transform="translate(240 180) rotate(42)">
        <path d="M-7 -30V-72Q-6 -104 9 -124Q13 -78 7 -30Z" fill="url(#course-hero-steel)" />
        <path d="M-5 -32h10l3 16h-16z" fill="var(--color-glow)" />
        <rect x="-9" y="-18" width="18" height="132" rx="8" fill="url(#course-hero-handle)" />
        {gripLines.map((y) => (
          <path key={y} d={`M-5 ${y - 28}h10`} stroke="var(--color-deep)" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
        ))}
      </g>

      {plusMarks.map(([x, y, r, opacity]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x - r} ${y}h${r * 2}M${x} ${y - r}v${r * 2}`}
          stroke="var(--color-brand)"
          strokeOpacity={opacity}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}

// Phones: no icon, and the cards sit above and below the drawing so they never cover the instruments
function FloatingCard({ icon: Icon, title, text, className }) {
  return (
    <li
      className={`absolute flex items-center gap-2.5 rounded-xl border border-brand/30 bg-deep/90 px-3 py-2.5 shadow-glow backdrop-blur motion-safe:animate-float sm:px-3.5 sm:py-3 ${className}`}
    >
      <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-ink sm:flex">
        <Icon size={20} strokeWidth={2} aria-hidden="true" />
      </span>
      <span className="whitespace-nowrap">
        <span className="block font-display text-sm font-semibold text-white">{title}</span>
        <span className="block text-xs leading-snug text-slate-300">{text}</span>
      </span>
    </li>
  )
}

// courseCount: number of surgery courses in the loaded list. Its card appears once the list has loaded.
export default function CourseHeroArt({ courseCount = 0 }) {
  return (
    <div className="relative mx-auto h-72 w-full max-w-md sm:h-80 hero:h-88 motion-safe:animate-fade-in [animation-delay:300ms]">
      <SurgicalInstruments />
      <ul aria-label="At a glance">
        <FloatingCard
          icon={GraduationCap}
          title="25+ Years"
          text="Faculty Experience"
          className="top-1 left-0 sm:top-4"
        />
        {courseCount > 0 && (
          <FloatingCard
            icon={BookOpen}
            title={`${courseCount} Courses`}
            text="In Surgery"
            className="right-0 bottom-1 sm:top-[42%] sm:bottom-auto [animation-delay:1.5s]"
          />
        )}
        <FloatingCard
          icon={ShieldCheck}
          title="CPD & ACTD"
          text="Accredited"
          className="bottom-1 left-0 sm:bottom-4 sm:left-4 [animation-delay:3s]"
        />
      </ul>
    </div>
  )
}
