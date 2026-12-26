// Small uppercase label above a section heading (or a sub-heading inside a panel).
// light: brand green for dark backgrounds (default is brand-ink for light ones).
// center: adds a second short line after the text, for centred headings.
// trail: instead of the short leading line, a line after the text that fills the row and fades out.
// as: the element to render (span by default; p where it stands on its own line).
export default function Eyebrow({ children, light = false, center = false, trail = false, as: Tag = 'span', className = '' }) {
  const tone = light ? 'text-brand' : 'text-brand-ink'
  const line = light ? 'bg-brand' : 'bg-brand-ink'
  const fade = light ? 'from-brand/40' : 'from-brand-ink/40'
  const classes = [
    trail ? 'flex' : 'inline-flex',
    'items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]',
    tone,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <Tag className={classes}>
      {!trail && <span aria-hidden="true" className={`h-px w-8 ${line}`} />}
      {children}
      {center && !trail && <span aria-hidden="true" className={`h-px w-8 ${line}`} />}
      {trail && <span aria-hidden="true" className={`h-px flex-1 bg-linear-to-r ${fade} to-transparent`} />}
    </Tag>
  )
}
