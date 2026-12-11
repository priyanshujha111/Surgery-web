import { useEffect } from 'react'
import EnquiryForm from './EnquiryForm'

function EnquiryModal({ onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-card sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          ✕
        </button>

        <h2 className="font-display text-xl font-bold text-ink">Get in touch</h2>
        <p className="mt-1 text-sm text-slate-600">
          Tell us a little about you and our team will help you choose the right programme.
        </p>

        <div className="mt-6">
          <EnquiryForm onSuccess={() => {}} />
        </div>
      </div>
    </div>
  )
}

export default EnquiryModal