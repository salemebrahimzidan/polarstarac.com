import { useState, type FormEvent } from 'react'
import { company, whatsappHref } from '../content/site.ts'
import { services } from '../content/services.ts'

type Props = { presetService?: string }

export function ContactForm({ presetService = '' }: Props) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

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
      setError('أدخل الاسم ورقم الجوال لنجهّز رسالة واتساب.')
      return
    }
    const text = [
      'طلب من موقع بولار ستار',
      `الاسم: ${name}`,
      `الجوال: ${phone}`,
      email ? `البريد: ${email}` : '',
      city ? `المدينة: ${city}` : '',
      service ? `الخدمة: ${service}` : '',
      message ? `التفاصيل: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    setError('')
    setSent(true)
    window.open(whatsappHref(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={onSubmit} className="panel grid gap-4 border-t-4 border-t-gold p-6 md:p-8">
      <div>
        <h2 className="text-2xl font-extrabold text-ink">اطلب عرض سعر</h2>
        <p className="mt-2 text-sm leading-7 text-muted">
          يجهّز النموذج رسالة واتساب إلى {company.phoneDisplay}. لا يُحفظ الطلب في قاعدة بيانات.
        </p>
      </div>
      <label className="grid gap-1 text-sm font-semibold">
        الاسم
        <input name="name" required autoComplete="name" className="field" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold">
          الجوال
          <input name="phone" required inputMode="tel" autoComplete="tel" className="field" placeholder="05xxxxxxxx" />
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          البريد
          <input name="email" type="email" autoComplete="email" className="field" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold">
          المدينة
          <input name="city" className="field" placeholder="جدة أو مكة" />
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          الخدمة
          <select name="service" defaultValue={presetService} className="field">
            <option value="">اختر الخدمة</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.menu}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="grid gap-1 text-sm font-semibold">
        تفاصيل الطلب
        <textarea name="message" rows={4} className="field resize-y" />
      </label>
      {error ? <p className="text-sm font-semibold text-red-700">{error}</p> : null}
      {sent ? <p className="text-sm font-semibold text-emerald-700">تم تجهيز الرسالة في واتساب. أكمل الإرسال من التطبيق.</p> : null}
      <button type="submit" className="btn btn-gold">
        إرسال عبر واتساب
      </button>
    </form>
  )
}
