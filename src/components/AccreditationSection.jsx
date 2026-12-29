import { useCallback, useRef, useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import Eyebrow from './Eyebrow.jsx'
import ImageLightbox from './ImageLightbox.jsx'
import ProtectedImage from './ProtectedImage.jsx'

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2'

// Same lift, border and glow as the other cards on the site, plus a slight scale.
const hoverLift =
  'transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-glow motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100'

// Only CPD and ACTD accredit MGA. Don't add other bodies here.
// Numbers and dates are copied from the certificates in public/certificates/; update them together.
const cpd = {
  name: 'CPD',
  title: 'CPD Accreditation',
  number: 'Provider no. PDCD1106',
  validity: 'Valid 2026–2028',
  verifyUrl: 'https://directory.cpdstandards.com/providers/medical-global-academy/',
  badge: { src: '/certificates/cpd-badge.png', width: 228, height: 228, alt: 'Accredited CPD & Training Excellence badge' },
  certificate: {
    title: 'CPD Accreditation certificate',
    src: '/certificates/cpd-certificate.webp',
    width: 1024,
    height: 726,
    alt: 'Official Certificate of CPD Accreditation awarded to Medical Global Academy by The CPD Standards Office',
  },
}

const actd = {
  name: 'ACTD',
  title: 'ACTD Accreditation',
  number: 'Accreditation no. GNA452N',
  validity: 'Valid until 12 September 2027',
  verifyUrl: 'https://www.actd.us/medicalglobalacademy/',
  badge: { src: '/certificates/actd-badge.png', width: 208, height: 200, alt: 'ACTD eagle badge' },
  certificate: {
    title: 'ACTD Certificate of Accreditation',
    src: '/certificates/actd-certificate.webp',
    width: 1600,
    height: 1236,
    alt: 'Certificate of Accreditation awarded to Medical Global Academy by the American Council of Training and Development',
  },
}

// "+" button: opens the certificate full size. A sibling of the link, never inside it.
function ZoomButton({ item, onZoom, className }) {
  return (
    <button
      type="button"
      onClick={(e) => onZoom(item.certificate, e.currentTarget)}
      aria-label={`View the ${item.name} certificate in full size`}
      className={`absolute z-10 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-ink shadow-card transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-ink group-hover:border-brand group-hover:bg-brand group-hover:text-ink ${focusRing} ${className}`}
    >
      <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
    </button>
  )
}

function Badge({ item, onZoom, className }) {
  return (
    <li className={`relative w-32 justify-self-center sm:w-36 lg:w-40 lg:shrink-0 xl:w-44 ${className}`}>
      <div className={`group relative rounded-full border border-slate-200 bg-white shadow-card hover:border-brand/50 ${hoverLift}`}>
        <a
          href={item.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Verify ${item.title} (opens in a new tab)`}
          className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-full p-4 ${focusRing}`}
        >
          <ProtectedImage {...item.badge} loading="lazy" decoding="async" className="h-full w-full object-contain" />
        </a>
        <ZoomButton item={item} onZoom={onZoom} className="-top-1 -right-1 lg:top-0 lg:right-0" />
      </div>
    </li>
  )
}

function CertificateCard({ item, onZoom, className }) {
  const { src, width, height, alt } = item.certificate
  return (
    <li className={`col-span-2 w-full max-w-md justify-self-center sm:col-span-1 lg:max-w-none lg:min-w-0 lg:flex-1 ${className}`}>
      <div className={`group relative rounded-2xl border border-slate-200 bg-white shadow-card hover:border-brand/50 ${hoverLift}`}>
        <a
          href={item.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Verify ${item.title}: ${item.number}, ${item.validity} (opens in a new tab)`}
          className={`block rounded-2xl p-3 ${focusRing}`}
        >
          {/* Both certificates sit in the same 4:3 frame, uncropped, so the two cards match in height. */}
          <span className="relative flex aspect-4/3 items-center justify-center overflow-hidden rounded-xl bg-page p-2">
            <ProtectedImage
              src={src}
              width={width}
              height={height}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="h-auto max-h-full w-full object-contain"
            />
          </span>
          <span className="block px-2 pt-4 pb-2 text-center">
            <span className="block font-display text-base font-semibold leading-snug text-ink">{item.title}</span>
            <span className="mt-1 block text-sm leading-normal text-slate-600">{item.number}</span>
            <span className="block text-sm leading-normal text-slate-600">{item.validity}</span>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-ink">
              Verify accreditation
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </span>
        </a>
        <ZoomButton item={item} onZoom={onZoom} className="-top-3 -right-3" />
      </div>
    </li>
  )
}

// Accreditation gallery: badge, certificate, certificate, badge.
// Every item links to the official verification page; its "+" opens the certificate full size.
// Desktop: one row, with the badges overlapping the outer edges of the larger certificates.
// Tablet: badges on top, certificates side by side below. Phones: the certificates stack.
function AccreditationSection() {
  const [zoomed, setZoomed] = useState(null)
  const triggerRef = useRef(null)

  const openZoom = (certificate, trigger) => {
    triggerRef.current = trigger
    setZoomed(certificate)
  }
  // Stable, because ImageLightbox's effect depends on it. Returns focus to the "+" that opened it.
  const closeZoom = useCallback(() => {
    setZoomed(null)
    triggerRef.current?.focus()
  }, [])

  return (
    <section id="accreditation" aria-labelledby="accreditation-heading" className="bg-page py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <Eyebrow center>Accreditation</Eyebrow>
          <h2
            id="accreditation-heading"
            className="mt-4 font-display text-2xl font-bold leading-[1.15] tracking-tight text-ink md:text-3xl"
          >
            Globally Recognised &amp; <span className="text-brand-ink">CPD/ACTD</span> Aligned Certification
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            Accredited by The CPD Standards Office and the American Council of Training and Development.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:flex lg:items-center lg:gap-0">
          <Badge item={cpd} onZoom={openZoom} className="lg:z-10 lg:-mr-6 lg:mt-24" />
          <CertificateCard item={cpd} onZoom={openZoom} className="order-1 lg:order-none" />
          <CertificateCard item={actd} onZoom={openZoom} className="order-1 lg:order-none lg:ml-8" />
          <Badge item={actd} onZoom={openZoom} className="lg:z-10 lg:-ml-6 lg:mt-24" />
        </ul>
      </div>

      <ImageLightbox item={zoomed} onClose={closeZoom} />
    </section>
  )
}

export default AccreditationSection
