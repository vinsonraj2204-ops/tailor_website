import { useMemo, useRef, useState, type FormEvent } from 'react';
import { Action, Arrow, container, control, display, Field, keyline, Label, Photo, rule } from '@/components/ui';
import { services, studios, times } from '@/data/site';

const steps = ['Service', 'Visit', 'Details', 'Requirements', 'Review', 'Confirmed'];

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v: string) => {
  const d = v.replace(/[\s\-()]/g, '').replace(/^(\+91|91|0)/, '');
  return /^[6-9]\d{9}$/.test(d);
};

interface Booking {
  service: string; studio: string; date: string; time: string;
  name: string; email: string; phone: string; notes: string;
}

export default function Appointment({ params }: { params: URLSearchParams }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof Booking, string>>>({});
  const title = useRef<HTMLHeadingElement>(null);
  const today = new Date();
  const min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const max = `${today.getFullYear() + 1}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const [data, setData] = useState<Booking>({
    service: services.some((s) => s.name === params.get('service')) ? params.get('service')! : '',
    studio: '', date: '', time: '',
    name: '', email: '', phone: '', notes: params.get('notes') || '',
  });

  const update = (key: keyof Booking, value: string) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (s: number): boolean => {
    const e: typeof errors = {};
    if (s === 0) {
      if (!data.service) e.service = 'Choose a service.';
      if (!data.studio) e.studio = 'Choose a studio.';
    }
    if (s === 1) {
      if (!data.date) e.date = 'Choose a date.';
      else if (data.date < min || data.date > max) e.date = 'Choose a date within the next year.';
      if (!data.time) e.time = 'Choose a time.';
    }
    if (s === 2) {
      if (data.name.trim().length < 2) e.name = 'Enter your full name.';
      if (!isEmail(data.email)) e.email = 'Enter a valid email address.';
      if (!isPhone(data.phone)) e.phone = 'Enter a valid Indian mobile number (10 digits, starting 6–9).';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const go = (i: number) => { setStep(i); requestAnimationFrame(() => title.current?.focus()); };
  const next = (ev: FormEvent) => {
    ev.preventDefault();
    if (step < 4 && !validate(step)) return;
    if (step === 4) { setDone(true); return; }
    go(step + 1);
  };

  const summary = useMemo(() => [
    ['Service', data.service],
    ['Studio', data.studio],
    ['Preferred date', data.date ? new Date(`${data.date}T12:00:00`).toLocaleDateString('en-GB', { dateStyle: 'long' }) : ''],
    ['Preferred time', data.time],
    ['Name', data.name],
    ['Email', data.email],
    ['Phone', data.phone],
    ...(data.notes ? [['Requirements', data.notes]] : []),
  ], []);

  const err = (k: keyof Booking) => errors[k] ? <p className="text-xs font-semibold text-[#8a2f2f]" role="alert">{errors[k]}</p> : null;

  return (
    <section className="grid bg-[#eae2d5] lg:grid-cols-[.75fr_1.25fr]">
      <aside className="relative isolate flex min-h-72 flex-col justify-end overflow-hidden bg-charcoal p-7 text-ivory sm:p-12 lg:p-[12%]">
        <Photo src="/img/editorial/consult.jpg" alt="" className="absolute inset-0 -z-20" position="object-[68%_center]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/50 to-black/15" />
        <Label dark>By private appointment</Label>
        <h1 className={`${display} mt-4 text-[clamp(3.5rem,6.5vw,7rem)]`}>A moment<br /><em className="text-gold">for you.</em></h1>
        <p className="mt-5 max-w-sm leading-7">Set aside time with an atelier specialist to talk through cloth, cut and the possibilities for your wardrobe.</p>
        <p className="mt-4 text-xs leading-5 text-stone/80">Demo booking — nothing is sent or saved. Fields are validated for demonstration.</p>
      </aside>

      <div className="min-w-0 px-6 py-12 sm:px-12 lg:px-[11%] lg:py-20">
        {!done ? (
          <>
            <ol className="mb-9 grid grid-cols-3 gap-2 sm:grid-cols-6" aria-label="Booking progress">
              {steps.slice(0, 5).map((s, i) => (
                <li key={s} aria-current={step === i ? 'step' : undefined} className={`border-t-2 pt-3 text-sm font-semibold ${i <= step ? 'border-bronze text-bronze' : 'border-[#a79887] text-[#544a40]'}`}>
                  0{i + 1} <span className="hidden sm:inline">{s}</span>
                </li>
              ))}
            </ol>
            <h2 ref={title} tabIndex={-1} className="mb-5 font-display text-5xl leading-none focus:outline-none">
              {['Choose your service', 'Plan your visit', 'Tell us about yourself', 'Anything else?', 'Review your consultation'][step]}
            </h2>
            <p className="mb-6 text-sm leading-7 text-[#544a40]">
              {['What would you like to create or adjust?', 'Pick a studio, date and time that suit you.', 'We use these details only to shape your consultation.', 'Measurements, occasions, inspirations — anything helps.', 'Check everything before we mark this as a demo booking.'][step]}
            </p>

            <form onSubmit={next} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                {step === 0 && (
                  <>
                    <div className="sm:col-span-2">
                      <Field label="Preferred service">
                        <select required className={control} value={data.service} onChange={(e) => update('service', e.target.value)}>
                          <option value="">Select a service</option>
                          {services.map((s) => <option key={s.id} value={s.name}>{s.name} — from {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(s.price)}</option>)}
                          <option value="General consultation">General consultation</option>
                          <option value="Bridal / occasion enquiry">Bridal / occasion enquiry</option>
                          <option value="Gift a bespoke experience">Gift a bespoke experience</option>
                        </select>
                      </Field>
                      {err('service')}
                    </div>
                    <div>
                      <Field label="Preferred studio / location">
                        <select required className={control} value={data.studio} onChange={(e) => update('studio', e.target.value)}>
                          <option value="">Select a studio</option>
                          {studios.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </Field>
                      {err('studio')}
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <div>
                      <Field label="Preferred date">
                        <input required type="date" min={min} max={max} className={control} value={data.date} onChange={(e) => update('date', e.target.value)} />
                      </Field>
                      {err('date')}
                    </div>
                    <div>
                      <Field label="Preferred time (studio local)">
                        <select required className={control} value={data.time} onChange={(e) => update('time', e.target.value)}>
                          <option value="">Select a time</option>
                          {times.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </Field>
                      {err('time')}
                    </div>
                    <p className="sm:col-span-2 text-sm leading-6 text-[#544a40]">Consultations run Tuesday–Saturday, 10:00–18:00 IST. Demo slots are illustrative.</p>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div>
                      <Field label="Full name">
                        <input autoComplete="name" required className={control} value={data.name} onChange={(e) => update('name', e.target.value)} />
                      </Field>
                      {err('name')}
                    </div>
                    <div>
                      <Field label="Email address">
                        <input autoComplete="email" type="email" required className={control} value={data.email} onChange={(e) => update('email', e.target.value)} />
                      </Field>
                      {err('email')}
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="Indian phone number">
                        <input autoComplete="tel" type="tel" required inputMode="tel" placeholder="98765 43210" className={control} value={data.phone} onChange={(e) => update('phone', e.target.value)} />
                      </Field>
                      {err('phone')}
                      <p className="mt-1 text-xs text-[#544a40]">10-digit mobile starting with 6–9. +91 prefix accepted.</p>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <div className="sm:col-span-2">
                    <Field label="Additional requirements (optional)">
                      <textarea className={control} rows={5} value={data.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Occasion, timeline, fabric preferences, measurements you already have…" />
                    </Field>
                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                      {['Wedding / occasion', 'Ethnic / festive wear', 'First bespoke suit', 'Alterations only', 'Gift'].map((chip) => (
                        <button key={chip} type="button" onClick={() => update('notes', data.notes ? `${data.notes}\n${chip}` : chip)} className={`min-h-11 border px-3 text-sm transition-colors ${data.notes.includes(chip) ? 'border-ink bg-ink text-ivory' : 'border-ink/35 hover:border-ink'}`}>
                          {chip}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <dl className="sm:col-span-2">
                    {summary.map(([label, value]) => (
                      <div key={label} className={`grid grid-cols-[.8fr_1.2fr] gap-4 border-b py-3 text-sm ${rule}`}>
                        <dt className="font-bold">{label}</dt>
                        <dd className="break-words">{value || '—'}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                {step > 0 && step < 4 && (
                  <button type="button" className="group/back inline-flex min-h-11 items-center gap-2 px-2 text-sm font-bold underline underline-offset-4" onClick={() => go(step - 1)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 transition-transform group-hover/back:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.35"><path d="M21 12H4m6 6-6-6 6-6" /></svg>
                    Back
                  </button>
                )}
                {step < 4 ? (
                  <Action variant="ink" type="submit">{step === 3 ? 'Review booking' : 'Continue'}</Action>
                ) : (
                  <Action variant="ink" type="submit">Confirm demo booking</Action>
                )}
                <a href="#/collections" className="text-sm font-bold underline underline-offset-4">Or keep browsing</a>
              </div>
            </form>
          </>
        ) : (
          <div className="animate-enter">
            <div className={`${keyline} text-bronze`}>Consultation preview complete</div>
            <h2 ref={title} tabIndex={-1} className="mt-4 font-display text-6xl leading-[.95] focus:outline-none">Consider it<br /><em className="text-bronze">noted.</em></h2>
            <p className="mt-5 max-w-lg leading-8 text-[#544a40]">
              Thank you, {data.name.split(' ')[0] || 'friend'}. Your consultation preferences are summarised below.
              This is a demonstration — no appointment was created and nothing was sent.
            </p>
            <dl className="mt-8 max-w-xl">
              {summary.map(([label, value]) => (
                <div key={label} className={`grid grid-cols-[.8fr_1.2fr] gap-4 border-b py-3 text-sm ${rule}`}>
                  <dt className="font-bold">{label}</dt>
                  <dd className="break-words">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-4">
              <Action href="#/collections" variant="ink">Return to the collection</Action>
              <Action href="#/" variant="gold">Back to the house</Action>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
