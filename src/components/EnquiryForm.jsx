import { useMemo, useState } from 'react'
import { typeLabel, useSurgeryCourses } from '../data/surgeryCourseApi.js'

const QUALIFICATIONS = ['MBBS', 'BDS', 'MD / MS / DNB', 'DM / MCh / DrNB', 'Other']

const GENERAL = 'General enquiry'
// Course types in the order the Courses page uses
const TYPE_ORDER = ['Fellowship', 'Pg Diploma', 'Certificate']
const rank = (type) => {
  const i = TYPE_ORDER.indexOf(type)
  return i === -1 ? TYPE_ORDER.length : i
}

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-colors'

const labelClass = 'mb-1.5 block text-sm font-medium text-ink'

const initialState = {
  doctor_name: '',
  email: '',
  mobile_number: '',
  country: '',
  course_programme: GENERAL,
  highest_qualification: '',
  hp_check_field: '',
}

function EnquiryForm({ onSuccess }) {
  const { status: coursesStatus, courses } = useSurgeryCourses()
  const [formData, setFormData] = useState(initialState)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')

  // Live surgery courses grouped by type, for the "Course / Programme" dropdown
  const groups = useMemo(() => {
    const byType = {}
    for (const c of courses) if (c.title) (byType[c.type || 'Other'] ||= []).push(c.title)
    return Object.entries(byType)
      .sort(([a], [b]) => rank(a) - rank(b))
      .map(([type, titles]) => [type, [...new Set(titles)].sort((a, b) => a.localeCompare(b))])
  }, [courses])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (status === 'error') {
      setStatus('idle')
      setErrorMsg('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 20000)

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctor_name: formData.doctor_name,
          email: formData.email,
          mobile_number: formData.mobile_number,
          country: formData.country,
          course_programme: formData.course_programme,
          highest_qualification: formData.highest_qualification,
          website: formData.hp_check_field,
        }),
        signal: controller.signal,
      })

      clearTimeout(timeout)
      const data = await res.json().catch(() => ({}))

      if (res.ok && data.success === true) {
        setStatus('success')
        setFormData(initialState)
        onSuccess?.()
      } else {
        setStatus('error')
        setErrorMsg(data?.error || 'Sorry, we could not send your enquiry. Please check your connection and try again.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Sorry, we could not send your enquiry. Please check your connection and try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-brand/30 bg-brand/5 p-6 text-center">
        <p className="text-lg font-semibold text-ink">Thank you!</p>
        <p className="mt-1 text-sm text-slate-600">We'll be in touch with you shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Honeypot — hidden from real users, bots often fill it */}
      <div className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="hp_check_field">Leave this empty</label>
        <input
          type="text"
          id="hp_check_field"
          name="hp_check_field"
          tabIndex={-1}
          autoComplete="off"
          value={formData.hp_check_field}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="doctor_name" className={labelClass}>Doctor full name *</label>
          <input
            type="text"
            id="doctor_name"
            name="doctor_name"
            required
            value={formData.doctor_name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="mobile_number" className={labelClass}>Mobile number *</label>
          <input
            type="tel"
            id="mobile_number"
            name="mobile_number"
            required
            value={formData.mobile_number}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="country" className={labelClass}>Country *</label>
          <input
            type="text"
            id="country"
            name="country"
            required
            value={formData.country}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="course_programme" className={labelClass}>Course / Programme</label>
          <select
            id="course_programme"
            name="course_programme"
            value={formData.course_programme}
            onChange={handleChange}
            className={`${inputClass} cursor-pointer`}
          >
            <option value={GENERAL}>{GENERAL}</option>
            {groups.map(([type, titles]) => (
              <optgroup key={type} label={typeLabel(type)}>
                {titles.map((title) => (
                  <option key={title} value={title}>
                    {title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {coursesStatus === 'loading' && (
            <p className="mt-1.5 text-xs text-slate-500">Loading programs…</p>
          )}
          {coursesStatus === 'error' && (
            <p className="mt-1.5 text-xs text-slate-500">
              Programs couldn&apos;t be loaded. Choose General enquiry and mention the program in follow-up.
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="highest_qualification" className={labelClass}>Highest qualification *</label>
          <select
            id="highest_qualification"
            name="highest_qualification"
            required
            value={formData.highest_qualification}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="" disabled>Select qualification</option>
            {QUALIFICATIONS.map((q) => (
              <option key={q} value={q}>{q}</option>
            ))}
          </select>
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-4 text-sm font-medium text-red-600">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-lg border border-brand bg-brand px-6 text-sm font-semibold text-ink transition-all duration-200 hover:border-glow hover:bg-glow hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending…' : 'Submit application →'}
      </button>
    </form>
  )
}

export default EnquiryForm