import { useMemo, useState } from 'react';
import { SectionHead } from '@/components/PageIntro';
import ProductCard from '@/components/ProductCard';
import { Action, Arrow, container, control, ctaUrl, display, Field, HeartIcon, keyline, Label, LinkLine, Photo, Reveal, rule } from '@/components/ui';
import { colourways, optionGroups } from '@/data/options';
import { products } from '@/data/products';
import { inr } from '@/lib/format';
import { useShop } from '@/store/shop';
import type { Product } from '@/lib/types';

const galleryViews = (p: Product) => [
  { label: 'Full look', src: p.img, alt: `${p.name}` },
  { label: 'Closer view', src: p.alt?.[0] ?? p.img, alt: `${p.name} — detail` },
  { label: 'Atelier', src: p.alt?.[1] ?? '/img/editorial/craft.jpg', alt: `${p.name} — atelier` },
];

export default function ProductDetail({ product: p }: { product: Product }) {
  const [view, setView] = useState(0);
  const [fabric, setFabric] = useState(p.materials[0]);
  const [colour, setColour] = useState(colourways[0]);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [size, setSize] = useState('');
  const [notes, setNotes] = useState('');
  const [added, setAdded] = useState(false);
  const { inWishlist, toggleWishlist, addToCart } = useShop();
  const saved = inWishlist(p.id);

  const groups = optionGroups[p.kind];
  const delta = useMemo(
    () =>
      groups.reduce((sum, g) => {
        const sel = selections[g.key];
        if (!sel) return sum;
        const opt = g.options.find((o) => o.label === sel);
        return sum + (opt?.delta ?? 0);
      }, 0),
    [groups, selections],
  );
  const estimate = Math.max(0, p.price + delta);

  const sizeOptions = useMemo(() => {
    if (p.kind === 'saree') return ['Free size (with blouse)', 'Free size (blouse custom)', 'Custom measurements'];
    if (p.kind === 'salwar' || p.kind === 'kurti' || p.kind === 'kurta' || p.kind === 'womens') return ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', 'Custom measurements'];
    if (p.kind === 'casual' || p.kind === 'shirt') return ['S', 'M', 'L', 'XL', 'XXL', '3XL'];
    return ['36', '38', '40', '42', '44', '46', '48', 'Custom measurements'];
  }, [p.kind]);

  const summary = useMemo(() => {
    const parts = [`${fabric}`, colour.label];
    if (size) parts.push(`Size: ${size}`);
    groups.forEach((g) => {
      const sel = selections[g.key] ?? g.options[0].label;
      parts.push(`${g.label}: ${sel}`);
    });
    return parts.join(' · ');
  }, [groups, selections, fabric, colour, size]);

  const gallery = galleryViews(p);

  const requestNotes = `Customise: ${p.name}. ${summary}${notes ? ` — Notes: ${notes}` : ''}`;

  return (
    <section className={`${container} py-9 sm:py-16`}>
      <LinkLine href="#/collections">Back to collections</LinkLine>
      <div className="mt-7 grid gap-9 lg:grid-cols-[1.12fr_.88fr] lg:gap-[7%]">
        {/* Gallery */}
        <div>
          <Photo key={`${p.id}-${view}`} src={gallery[view].src} alt={gallery[view].alt} eager className={`aspect-[.92] animate-enter ${view === 1 ? '[&_img]:scale-[1.55] [&_img]:origin-[50%_34%]' : ''}`} />
          <div className="mt-3 grid grid-cols-3 gap-2">
            {gallery.map((g, i) => (
              <button key={g.label} onClick={() => setView(i)} aria-pressed={view === i} className={`group/thumb min-h-11 border px-1 text-sm transition-all duration-300 ${view === i ? 'bg-ink text-ivory' : 'border-ink/40 hover:border-ink'}`}>
                {g.label}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {[p.img, ...gallery.slice(1).map((g) => g.src)].map((src, i) => (
              <button key={i} onClick={() => setView(Math.min(i, 2))} aria-label={`View image ${i + 1}`} className={`overflow-hidden border-2 transition-all duration-300 ${view === Math.min(i, 2) ? 'border-bronze' : 'border-transparent opacity-70 hover:opacity-100'}`}>
                <img src={src} alt="" loading="lazy" className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details + customisation */}
        <div>
          <Label>{p.category} / Made to order</Label>
          <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
            <h1 className={`${display} text-[clamp(3.3rem,6vw,6rem)]`}>{p.name}</h1>
            <button
              type="button" aria-pressed={saved} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              onClick={() => toggleWishlist(p.id)}
              className={`grid size-11 place-items-center border transition-all duration-300 ${saved ? 'border-gold bg-gold text-ink' : 'border-ink/35 hover:border-ink'}`}
            >
              <HeartIcon className="size-5" filled={saved} />
            </button>
          </div>
          {p.badge && <p className={`${keyline} mt-2 text-bronze`}>{p.badge} · {p.gender} · {p.gender === 'Unisex' ? 'Made to measure for all' : `Made to measure for ${p.gender.toLowerCase()}`}</p>}
          <p className="my-5 leading-8 text-[#544a40]">{p.desc}</p>
          <p className="mb-6 text-lg">
            {p.compareAt && <span className="mr-3 text-muted line-through">{inr(p.compareAt)}</span>}
            <span className="font-semibold">From {inr(p.price)}</span>
            <span className="ml-2 text-sm font-normal text-[#544a40]">· demo estimate updates with options</span>
          </p>

          <div className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Fabric">
                <select className={control} value={fabric} onChange={(e) => setFabric(e.target.value)}>
                  {p.materials.map((m) => <option key={m}>{m}</option>)}
                </select>
              </Field>
              <Field label="Size">
                <select className={control} value={size} onChange={(e) => setSize(e.target.value)}>
                  <option value="">Select size</option>
                  {sizeOptions.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-bold">Colour</legend>
              <div className="flex flex-wrap gap-3">
                {colourways.map((c) => (
                  <button
                    key={c.label} type="button" aria-label={c.label} aria-pressed={colour.label === c.label}
                    onClick={() => setColour(c)}
                    className={`grid size-11 place-items-center border transition-all duration-300 ${colour.label === c.label ? 'border-ink scale-105' : 'border-transparent hover:scale-105'}`}
                  >
                    <span className="size-7 border border-black/10" style={{ background: c.hex }} />
                  </button>
                ))}
              </div>
              <p className="mt-2 text-sm text-[#544a40]">Selected: {colour.label}</p>
            </fieldset>

            {groups.map((g) => (
              <Field key={g.key} label={g.label}>
                <select
                  className={control}
                  value={selections[g.key] ?? g.options[0].label}
                  onChange={(e) => setSelections({ ...selections, [g.key]: e.target.value })}
                >
                  {g.options.map((o) => (
                    <option key={o.label} value={o.label}>
                      {o.label}{o.delta ? ` (+${inr(o.delta)})` : ''}
                    </option>
                  ))}
                </select>
              </Field>
            ))}

            <Field label={`Customisation notes · ${p.detail}`}>
              <textarea className={control} rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Tell us what you have in mind" />
            </Field>
          </div>

          {/* Live estimate */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-ink/20 py-4">
            <div>
              <p className={`${keyline} text-bronze`}>Estimated price</p>
              <p className="mt-1 font-display text-4xl" aria-live="polite">{inr(estimate)}</p>
            </div>
            <p className="max-w-55 text-xs leading-5 text-[#544a40]">Final price confirmed after fitting consultation. Demo pricing only.</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => { addToCart({ productId: p.id, unitPrice: estimate, summary }); setAdded(true); setTimeout(() => setAdded(false), 2500); }}
              className="inline-flex min-h-[49px] items-center justify-center gap-4 border border-ink bg-ink px-5 py-3 text-sm font-bold uppercase tracking-[.095em] text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:bg-transparent hover:text-ink"
            >
              {added ? 'Added to bag ✓' : 'Add to bag'} <Arrow />
            </button>
            <Action href={ctaUrl(undefined, requestNotes)} variant="ink">Request this customisation</Action>
          </div>
          <p className="mt-3 text-xs leading-5 text-[#544a40]">
            “Request this customisation” opens the booking flow with your selections pre-filled. No payment is taken — this is a demonstration.
          </p>
        </div>
      </div>

      {/* Related */}
      <Related product={p} />
    </section>
  );
}

function Related({ product }: { product: Product }) {
  const related = products.filter((x) => x.id !== product.id && (x.category === product.category || x.gender === product.gender)).slice(0, 4);
  if (!related.length) return null;
  return (
    <div className="mt-16 border-t border-ink/15 pt-12">
      <SectionHead index="You may also" label="Consider" title={<>More in <em>this world.</em></>} link="View all" linkHref="#/collections" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-5">
        {related.map((p, i) => <Reveal key={p.id} delay={i * 80} className="h-full"><ProductCard product={p} index={i} /></Reveal>)}
      </div>
    </div>
  );
}
