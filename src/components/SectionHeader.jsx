import Eyebrow from './Eyebrow.jsx'

// Centred section heading used down the About page: eyebrow, h2, accent rule and optional intro line,
// at the same sizes as the Home page section headings.
// light: for dark backgrounds. highlight: the coloured last part of the heading.
export default function SectionHeader({ eyebrow, title, highlight, intro, id, light = false }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center md:mb-14">
      {eyebrow && <Eyebrow center light={light}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={`font-display text-2xl font-bold leading-[1.15] tracking-tight md:text-3xl ${eyebrow ? 'mt-4' : ''} ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}{' '}
        <span className={light ? 'bg-linear-to-r from-brand to-glow bg-clip-text text-transparent' : 'text-brand-ink'}>
          {highlight}
        </span>
      </h2>
      <div aria-hidden="true" className="mx-auto mt-4 h-1 w-14 rounded-full bg-linear-to-r from-brand to-accent" />
      {intro && (
        <p className={`mt-5 text-base leading-relaxed ${light ? 'text-slate-300' : 'text-slate-600'}`}>{intro}</p>
      )}
    </div>
  )
}
