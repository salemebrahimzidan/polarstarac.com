import { useState, type FormEvent } from 'react'
import { whatsappHref } from '../content/site.ts'
import { useCopy, useLocalized } from '../i18n/context.tsx'

export function ContactForm({ presetService = '' }: { presetService?: string }) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const copy = useCopy()
  const { company, services } = useLocalized()

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const city = String(data.get('city') ?? '').trim()
    const service = String(data.get('service') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (name.length < 2 || phone.length < 9) {
      setError(copy.form.error)
      return
    }
    const text = [
      copy.form.intro,
      `${copy.form.nameLine}: ${name}`,
      `${copy.form.phoneLine}: ${phone}`,
      email ? `${copy.form.emailLine}: ${email}` : '',
      city ? `${copy.form.cityLine}: ${city}` : '',
      service ? `${copy.form.serviceLine}: ${service}` : '',
      message ? `${copy.form.detailsLine}: ${message}` : '',
    ].filter(Boolean).join('\n')
    setError('')
    setSent(true)
    window.open(whatsappHref(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={onSubmit} className="panel grid gap-4 p-6">
      <div>
        <h2 className="text-2xl font-extrabold text-ink">{copy.form.title}</h2>
        <p className="mt-2 text-sm leading-7 text-muted">{copy.form.note.replace('{phone}', company.phoneDisplay)}</p>
      </div>
      <label className="grid gap-1 text-sm font-semibold">{copy.form.name}<input name="name" required autoComplete="name" className="field" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold">{copy.form.phone}<input name="phone" required inputMode="tel" autoComplete="tel" className="field" placeholder="05xxxxxxxx" /></label>
        <label className="grid gap-1 text-sm font-semibold">{copy.form.email}<input name="email" type="email" autoComplete="email" className="field" /></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold">{copy.form.city}<input name="city" className="field" placeholder={copy.form.cityHint} /></label>
        <label className="grid gap-1 text-sm font-semibold">
          {copy.form.service}
          <select name="service" defaultValue={presetService} className="field">
            <option value="">{copy.form.choose}</option>
            {services.map((service) => <option key={service.slug} value={service.title}>{service.menu}</option>)}
          </select>
        </label>
      </div>
      <label className="grid gap-1 text-sm font-semibold">{copy.form.message}<textarea name="message" rows={4} className="field" /></label>
      {error ? <p className="text-sm font-bold text-red-700">{error}</p> : null}
      <button type="submit" className="btn btn-gold">{sent ? copy.form.sent : copy.form.send}</button>
    </form>
  )
}
