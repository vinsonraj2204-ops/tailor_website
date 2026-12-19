import { useState } from 'react';
import PageIntro from '@/components/PageIntro';
import { Action, Arrow, container, ctaUrl, display, keyline, Label, Photo, Reveal, rule } from '@/components/ui';
import { measures } from '@/data/site';

export default function Measurements() {
  const [group, setGroup] = useState(0);
  const [index, setIndex] = useState(0);
  const m = measures[group];
  const [name, tip, y] = m.items[index];

  return (
    <>
      <PageIntro
        label="The Fitting Room"
        title="The measure" accent="of a garment."
        text="Use a flexible tape and ask someone to help. These measurements are a starting point; your tailor will verify them at your fitting."
        image="/img/editorial/measure.jpg"
      />
      <section id="measure-workbench" className={`${container} py-10 sm:py-16`}>
        <Reveal>
          <div className="flex flex-wrap gap-2" aria-label="Garment type">
            {measures.map((g, i) => (
              <button key={g.name} aria-pressed={i === group} onClick={() => { setGroup(i); setIndex(0); }} className={`min-h-11 border px-4 text-sm transition-all duration-300 ${i === group ? 'border-ink bg-ink text-ivory' : 'border-ink/45 hover:border-ink'}`}>
                {g.name}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-7 grid gap-7 lg:grid-cols-2">
          <Reveal>
            <figure className="grid min-h-80 place-items-center bg-[#eae2d5] py-8">
              <svg className="h-72 w-auto" viewBox="0 0 240 300" role="img" aria-label={`Illustrated measurement placement for ${name}`}>
                <path d={group === 2 ? 'M78 146 Q120 139 162 146 L172 186 L163 282 H130 L120 203 L110 282 H77 L68 186 Z' : 'M103 55 L99 70 L76 77 L46 91 L26 150 L53 162 L71 122 L77 191 H163 L169 122 L187 162 L214 150 L194 91 L164 77 L141 70 L137 55 Z M101 70 Q120 92 139 70'} fill="none" stroke="#3d3126" strokeWidth="1.6" />
                <path d={name === 'Sleeve' ? 'M169 82 L198 156' : name === 'Jacket length' ? 'M119 75 V191' : name === 'Inside leg' ? 'M124 198 L133 279' : name === 'Neck' ? 'M100 66 H140' : name === 'Bust' ? 'M69 108 H171' : name === 'Natural waist' ? 'M69 148 H171' : name === 'Hip' ? 'M69 179 H171' : name === 'Shoulder to hem' ? 'M76 82 L164 282' : name === 'Shirt length' ? 'M120 75 V233' : name === 'Waist' ? 'M68 132 H172' : name === 'Thigh' ? 'M72 205 H168' : `M${group === 2 ? 69 : 71} ${y} H${group === 2 ? 171 : 169}`} stroke="#79582f" strokeWidth="3" strokeDasharray="5 4" />
                <text x="120" y={group === 2 ? 297 : name === 'Shirt length' ? 258 : 233} fill="#79582f" textAnchor="middle" fontSize="13" fontFamily="Manrope, sans-serif">{name.toUpperCase()}</text>
              </svg>
              <figcaption className="mt-4 text-sm text-bronze">MEASUREMENT 0{index + 1} / 0{m.items.length} · {m.name.toUpperCase()}</figcaption>
            </figure>
          </Reveal>

          <div className="self-center">
            <Reveal>
              <Label>{m.name} / Step 0{index + 1}</Label>
              <h2 className="mt-4 font-display text-6xl">{name}</h2>
              <p className="my-5 max-w-lg leading-8">{tip}</p>
              <div className="mb-6 flex flex-wrap gap-2">
                {m.items.map(([mn], i) => (
                  <button key={mn} aria-pressed={index === i} onClick={() => setIndex(i)} className={`min-h-11 border px-4 text-sm transition-all duration-300 ${index === i ? 'border-ink bg-ink text-ivory' : 'border-ink/40 hover:border-ink'}`}>
                    {mn}
                  </button>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <Photo src={m.img} alt={`${m.name} measurement guide`} className="aspect-[16/10]" />
              <div className="mt-6 flex flex-wrap gap-4">
                <Action href={ctaUrl(m.name === 'Women’s wear' ? "Women's Bespoke" : m.name === 'Suit' ? 'Bespoke Suiting' : m.name === 'Shirt' ? 'Custom Shirts' : m.name === 'Saree & blouse' ? 'Saree Selection & Styling' : m.name === 'Kurta & ethnic' ? 'Kurta, Veshti & Ethnic Wear' : 'Tailored Trousers')} variant="ink">
                  Book a measurement session
                </Action>
                <a href="#/collections" className="inline-flex min-h-[49px] items-center gap-3 border-b border-current text-sm font-bold uppercase tracking-[.095em] hover:text-bronze">
                  Shop ready-to-order <Arrow />
                </a>
              </div>
              <p className="mt-4 text-xs leading-5 text-[#544a40]">Our fitters measure you properly at your first consultation — these guides simply help you arrive prepared.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* All groups overview */}
      <section className="bg-[#eae2d5]">
        <div className={`${container} py-14 sm:py-20`}>
          <Label>Good to know</Label>
          <h2 className={`${display} mt-4 text-[clamp(2.4rem,4vw,4rem)]`}>Measure once.<br /><em className="text-bronze">Measure right.</em></h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {measures.map((g, i) => (
              <button key={g.name} type="button" onClick={() => { setGroup(i); setIndex(0); document.getElementById('measure-workbench')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className={`group border-t pt-4 text-left ${rule} transition-colors hover:border-bronze`}>
                <span className="font-display text-4xl italic text-bronze">0{i + 1}</span>
                <h3 className="mt-1 font-display text-3xl transition-colors group-hover:text-bronze">{g.name}</h3>
                <p className="mt-1 text-sm text-[#544a40]">{g.items.length} key measurements</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
