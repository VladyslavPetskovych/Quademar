import { useEffect, useRef, useState } from 'react'
import { CHRISTMAS_ORDER } from '../../config/site'
import { isPhone } from '../../lib/phone'

const ERRORS = {
  name: 'Вкажіть, будь ласка, ваше ім’я.',
  phone: 'Вкажіть, будь ласка, правильний номер телефону.',
  consent: 'Щоб продовжити, погодьтеся з обробкою даних.',
  failed: 'Не вдалося надіслати заявку. Спробуйте ще раз або напишіть нам на',
}

const labelClass = 'block font-sans text-[14px] font-medium text-[#171412]'

const inputClass = (invalid) =>
  `mt-2 h-[52px] w-full rounded-sm border bg-white px-4 font-sans text-[17px] text-[#171412] placeholder:text-[#837b73] transition-colors focus:border-[#0a3f35] focus:outline-none focus:ring-2 focus:ring-[#0a3f35]/25 ${
    invalid ? 'border-[#a3182f]' : 'border-[#171412]/25'
  }`

/** Name + phone request, emailed to the hotel through FormSubmit (see CHRISTMAS_ORDER). */
export default function ChristmasOrderForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [honey, setHoney] = useState('')
  const [status, setStatus] = useState('idle')
  const [errorKey, setErrorKey] = useState(null)
  const nameRef = useRef(null)
  const phoneRef = useRef(null)
  const consentRef = useRef(null)
  const successRef = useRef(null)

  // The form unmounts on success — move focus to the confirmation so screen readers announce it.
  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  function fail(key, ref) {
    setStatus('error')
    setErrorKey(key)
    ref?.current?.focus()
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (status === 'loading') return

    const cleanName = name.trim()
    const cleanPhone = phone.trim()
    if (!cleanName) return fail('name', nameRef)
    if (!isPhone(cleanPhone)) return fail('phone', phoneRef)
    if (!consent) return fail('consent', consentRef)
    // Bots fill every input, including the hidden honeypot — pretend success.
    if (honey) return setStatus('success')

    setStatus('loading')
    setErrorKey(null)
    try {
      const res = await fetch(CHRISTMAS_ORDER.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // Field names are in Spanish, like the hotel's other request e-mails.
        body: JSON.stringify({
          _subject: `Cesta de Navidad ucraniana — ${cleanName}`,
          _template: 'table',
          _cc: CHRISTMAS_ORDER.cc,
          Nombre: cleanName,
          Teléfono: cleanPhone,
          Pedido: 'Cesta de Navidad ucraniana (Різдвяний кошик) · 4 personas · 160 €',
          Idioma: 'Ucraniano',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || res.statusText)
      setStatus('success')
    } catch (err) {
      console.warn('Christmas basket request failed:', err)
      fail('failed')
    }
  }

  if (status === 'success') {
    return (
      <div ref={successRef} tabIndex={-1} className="outline-none">
        <h2 className="font-cormorant text-[30px] leading-[1.2] text-[#0a3f35] md:text-[38px]">Дякуємо!</h2>
        <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-[#4a4540]">
          Ми отримали вашу заявку й незабаром зателефонуємо, щоб підтвердити замовлення.
        </p>
      </div>
    )
  }

  const errorProps = (key) =>
    errorKey === key ? { 'aria-invalid': true, 'aria-describedby': 'xmas-error' } : {}

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="font-cormorant text-[30px] leading-[1.2] text-[#171412] md:text-[38px]">
        Замовити різдвяний кошик
      </h2>
      <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-[#4a4540]">
        Залиште ім’я та номер телефону — ми зателефонуємо, щоб підтвердити замовлення.
      </p>

      <div className="mt-8 space-y-5">
        <div>
          <label htmlFor="xmas-name" className={labelClass}>
            Ім’я
          </label>
          <input
            ref={nameRef}
            id="xmas-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass(errorKey === 'name')}
            {...errorProps('name')}
          />
        </div>
        <div>
          <label htmlFor="xmas-phone" className={labelClass}>
            Номер телефону
          </label>
          <input
            ref={phoneRef}
            id="xmas-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="+34 600 000 000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass(errorKey === 'phone')}
            {...errorProps('phone')}
          />
        </div>
      </div>

      {/* Honeypot — hidden from people, filled by bots. */}
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <label className="mt-5 flex items-start gap-3 py-1">
        <input
          ref={consentRef}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#0a3f35]"
          {...errorProps('consent')}
        />
        <span className="text-[14px] leading-[1.5] text-[#4a4540]">
          Погоджуюся на обробку моїх даних для опрацювання цієї заявки згідно з{' '}
          <a
            href="/privacy"
            target="_blank"
            rel="noopener"
            className="underline underline-offset-2 transition-colors hover:text-[#171412]"
          >
            політикою конфіденційності
          </a>
          .
        </span>
      </label>

      <p id="xmas-error" aria-live="polite" className="mt-4 text-[15px] leading-relaxed text-[#a3182f] empty:hidden">
        {status === 'error' ? (
          <>
            {ERRORS[errorKey]}
            {errorKey === 'failed' && (
              <>
                {' '}
                <a href={`mailto:${CHRISTMAS_ORDER.email}`} className="underline underline-offset-2">
                  {CHRISTMAS_ORDER.email}
                </a>
                .
              </>
            )}
          </>
        ) : null}
      </p>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-5 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-[#a3182f] px-9 text-[16px] font-medium text-white transition-colors hover:bg-[#871226] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a3182f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ef] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'loading' ? 'Надсилаємо…' : 'Надіслати заявку'}
      </button>

      <p className="mt-6 text-[17px] leading-relaxed text-[#4a4540]">
        Або зателефонуйте нам:{' '}
        <a
          href={CHRISTMAS_ORDER.phoneHref}
          className="inline-block whitespace-nowrap py-1.5 font-medium text-[#0a3f35] underline underline-offset-4 hover:no-underline"
        >
          {CHRISTMAS_ORDER.phoneDisplay}
        </a>
      </p>
    </form>
  )
}
