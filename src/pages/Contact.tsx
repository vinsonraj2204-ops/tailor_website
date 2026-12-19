import PageIntro from '@/components/PageIntro';
import { Action, Arrow, container, ctaUrl, display, Field, keyline, Label, LinkLine, Photo, Reveal, rule } from '@/components/ui';
import { useState, type FormEvent } from 'react';
import { studios } from '@/data/site';

function Social() {
  return (
    <div className="flex flex-wrap gap-x-4">
      {[
        ['Instagram', 'https://www.instagram.com/explore/tags/bespoketailoring/'],
        ['Pinterest', 'https://www.pinterest.com/search/pins/?q=bespoke%20tailoring'],
      ].map(([name, url]) => (
        <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={`${name} — bespoke tailoring inspiration`} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-bronze">
          {name}
        </a>
      ))}
    </div>
  );
}

const control = 'min-h-12 w-full border border-[#918474] bg-transparent px-3 py-2 text-ink';

export default function Contact() {
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: '', email: '', phone: '', studio: '', message: '' });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) errs.email = 'Please enter a valid email.';
    if (form.phone && !/^[6-9]\d{9}$/.test(form.phone.replace(/[\s\-()+]/g, '').replace(/^(\+91|91|0)/, ''))) errs.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (form.message.trim().length < 10) errs.message = 'Tell us a little more (10+ characters).';
    setErrors(errs);
    if (!Object.keys(errs).length) setDone(true);
  };

  return (
    <>
      <PageIntro
        label="Private Client Enquiries"
        title="A conversation" accent="begins here."
        text="For tailoring, fittings or an occasion on the horizon, tell us what you have in mind."
      />
      <section className={`${container} grid gap-10 py-12 sm:py-20 lg:grid-cols-[.82fr_1.18fr] lg:gap-[10%]`}>
        <Reveal>
          <div>
            <Label>The Atelier Network</Label>
            <h2 className="mt-4 font-display text-5xl">Five cities.<br />One standard.</h2>
            <address className="mt-4 not-italic leading-8">
              {studios.slice(0, 5).map((s) => (
                <p key={s}>{s}</p>
              ))}
            </address>
            <p className="mt-4 text-sm leading-7 text-[#544a40]">
              Tuesday–Saturday · 10:00–18:00 IST<br />Studio visits strictly by private appointment<br />hello@threadandfit.in (demo)
            </p>
            <Social />
            <div className="mt-4"><LinkLine href={ctaUrl()}>Arrange a consultation</LinkLine></div>
            <div className="mt-8"><Photo src="/img/editorial/atelier.jpg" alt="The Thread & Fit atelier" className="aspect-[4/3]" /></div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h2 className="mb-4 font-display text-4xl">Leave a note</h2>
          <p className="mb-5 text-sm">This form previews the experience. Messages are validated but not sent or saved.</p>
          {done ? (
            <div role="status" className="border border-bronze bg-[#eae2d5] p-6">
              <p className="font-display text-2xl">Enquiry preview complete.</p>
              <p className="mt-2 text-sm leading-6">Thank you, {form.name.split(' ')[0]}. No message was actually sent — this is a demo. In a live deployment this would reach the atelier team.</p>
              <button className={`${keyline} mt-3 min-h-11 text-bronze underline underline-offset-4`} onClick={() => { setDone(false); setForm({ name: '', email: '', phone: '', studio: '', message: '' }); }}>
                Write another note
              </button>
            </div>
          ) : (
            <form className="grid gap-4" onSubmit={submit} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name">
                  <input className={control} autoComplete="name" value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: '' }); }} />
                </Field>
                <Field label="Email address">
                  <input className={control} type="email" autoComplete="email" value={form.email} onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: '' }); }} />
                </Field>
              </div>
              {(errors.name || errors.email) && <p className="text-xs font-semibold text-[#8a2f2f]" role="alert">{errors.name || errors.email}</p>}
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Phone (optional)">
                  <input className={control} type="tel" inputMode="tel" placeholder="98765 43210" value={form.phone} onChange={(e) => { setForm({ ...form, phone: e.target.value }); setErrors({ ...errors, phone: '' }); }} />
                </Field>
                <Field label="Preferred studio (optional)">
                  <select className={control} value={form.studio} onChange={(e) => setForm({ ...form, studio: e.target.value })}>
                    <option value="">Any studio</option>
                    {studios.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </Field>
              </div>
              {errors.phone && <p className="text-xs font-semibold text-[#8a2f2f]" role="alert">{errors.phone}</p>}
              <Field label="Your message">
                <textarea className={control} rows={5} value={form.message} onChange={(e) => { setForm({ ...form, message: e.target.value }); setErrors({ ...errors, message: '' }); }} placeholder="The occasion, the timeline, the feeling you are after…" />
              </Field>
              {errors.message && <p className="text-xs font-semibold text-[#8a2f2f]" role="alert">{errors.message}</p>}
              <div>
                <Action variant="ink" type="submit">Preview enquiry</Action>
              </div>
            </form>
          )}
        </Reveal>
      </section>

      {/* Hours strip */}
      <section className="bg-[#eae2d5]">
        <div className={`${container} grid gap-6 py-10 sm:grid-cols-3`}>
          {[
            ['Consultations', 'Tuesday–Saturday · 10:00–18:00 IST'],
            ['Fittings', 'By arrangement · most Saturdays'],
            ['Bespoke lead time', 'Shirts 2–3 weeks · Suits 8–10 weeks'],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80} className={`border-t pt-4 ${rule}`}>
              <h3 className={`${keyline} text-bronze`}>{t}</h3>
              <p className="mt-2 text-sm leading-6 text-[#544a40]">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
