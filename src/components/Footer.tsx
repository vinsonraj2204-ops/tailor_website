import { useState } from 'react';
import { services } from '@/data/site';
import { categories } from '@/data/products';
import { Arrow, container, keyline, LinkLine, Wordmark } from './ui';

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

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="bg-ink text-ivory">
      <div className={`${container} py-14 sm:py-20`}>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_.8fr_1fr_1fr_.9fr]">
          <div>
            <a href="#/" className="inline-flex min-h-11 items-center"><Wordmark /></a>
            <p className="mt-5 max-w-64 text-sm leading-7 text-stone">Premium Indian fashion — Kanjivaram silks, ethnic wear and bespoke tailoring, cut by hand and crafted for one.</p>
            <div className="mt-5">
              <p className={`${keyline} mb-2 text-gold`}>The House Letter</p>
              {subscribed ? (
                <p role="status" className="text-sm text-stone">Welcome to the house. Watch your inbox for the first letter. <span className="text-xs text-muted">(Demo — nothing is actually sent.)</span></p>
              ) : (
                <form
                  className="flex max-w-xs gap-2"
                  onSubmit={(e) => { e.preventDefault(); if (email.includes('@')) setSubscribed(true); }}
                >
                  <label className="sr-only" htmlFor="footer-email">Email address</label>
                  <input id="footer-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className="min-h-11 w-full border border-ivory/30 bg-transparent px-3 text-sm placeholder:text-stone/60" />
                  <button type="submit" aria-label="Subscribe" className="grid size-11 shrink-0 place-items-center border border-gold text-gold transition hover:bg-gold hover:text-ink"><Arrow /></button>
                </form>
              )}
            </div>
          </div>
          {[
            ['Explore', [['Bespoke Experience', '#/bespoke'], ['Collections', '#/collections'], ['Services', '#/services'], ['The Atelier', '#/about'], ['Measurement Guide', '#/measurements'], ['Contact', '#/contact']]],
            ['Collections', [...categories.map((c) => [c, `#/collections?cat=${encodeURIComponent(c)}`] as const).slice(0, 6), ['Wishlist', '#/wishlist'], ['Cart', '#/cart']].map(([n, u]) => [n, u] as const)],
            ['Services', ...services.map((s) => [s.name, `#/services/${s.id}`] as const)],
          ].map(([title, ...items]) => (
            <div key={String(title)}>
              <h2 className={`${keyline} mb-2 text-gold`}>{title}</h2>
              {(items as readonly (readonly [string, string])[]).map(([n, u]) => (
                <a key={n} href={u} className="flex min-h-11 items-center text-sm text-stone transition-colors hover:text-gold">{n}</a>
              ))}
            </div>
          ))}
          <div>
            <h2 className={`${keyline} mb-2 text-gold`}>The Atelier</h2>
            <p className="text-sm leading-7 text-stone">
              Kala Ghoda, Mumbai<br />New Delhi · Bengaluru · Chennai<br />Tuesday–Saturday · 10:00–18:00<br />By private appointment
            </p>
            <div className="mt-2"><LinkLine href="#/contact">Get in touch</LinkLine></div>
            <div className="mt-4"><Social /></div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-white/20 pt-6 text-sm text-stone">
          <span>© {new Date().getFullYear()} Thread &amp; Fit · Demo experience — no real orders, appointments or payments are processed.</span>
          <span className="font-display text-xl italic">The art of perfect fit.</span>
        </div>
      </div>
    </footer>
  );
}
