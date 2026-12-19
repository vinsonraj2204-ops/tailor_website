import PageIntro from '@/components/PageIntro';
import { Action, Arrow, container, ctaUrl, display, keyline, Label, LinkLine, Photo, Reveal, rule } from '@/components/ui';
import { story } from '@/data/site';

const team = [
  { role: 'Head Cutter', note: 'Drafts every personal pattern. Twenty years at the cutting table.' },
  { role: 'Master Maker', note: 'Canvas work, pick stitching and the final press.' },
  { role: 'Fitting Specialist', note: 'Reads how a garment moves on you — and what to change.' },
  { role: 'Cloth Librarian', note: 'Curates the seasonal fabric library and advises on handle.' },
];

export default function About() {
  return (
    <>
      <PageIntro
        label="Inside the House"
        title="The work" accent="behind the fit."
        text="The philosophy, people and processes behind a garment that could only be yours."
        image="/img/editorial/craft.jpg"
      />
      <div className={`${container} py-12 sm:py-20`}>
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-[9%]">
          <Reveal className="lg:sticky lg:top-10 lg:self-start">
            <Photo src="/img/editorial/craft3.jpg" alt="At the cutting table" className="min-h-72 aspect-[.85]" />
            <p className="mt-3 text-sm text-bronze">FIG. 02 — THE ATELIER, MORNING LIGHT</p>
          </Reveal>
          <div>
            {story.map(([name, text], i) => (
              <Reveal key={name} delay={i * 50} className={`border-b py-6 ${rule}`}>
                <Label>0{i + 1} / Thread &amp; Fit</Label>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl">{name}</h2>
                <p className="mt-3 max-w-lg leading-8">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Atelier strip */}
      <section className="bg-charcoal text-ivory">
        <div className={`${container} grid gap-8 py-14 sm:py-20 lg:grid-cols-2`}>
          <Reveal>
            <Label dark>Visit the atelier</Label>
            <h2 className={`${display} mt-4 text-[clamp(2.6rem,4.5vw,4.5rem)]`}>SEE THE CLOTH<br /><em className="text-gold">BEFORE THE CUT.</em></h2>
            <p className="mt-5 max-w-md leading-8 text-stone">Every consultation begins in the cloth library — not a showroom. You will handle the fabrics, compare weights and watch a pattern being drafted.</p>
            <div className="mt-6"><LinkLine href="#/appointment">Book a studio visit</LinkLine></div>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {[
              { src: '/img/ethnic/tailor-india.jpg', alt: 'A tailor at work in the Thread & Fit atelier' },
              { src: '/img/editorial/atelier2.jpg', alt: 'The cloth library' },
              { src: '/img/editorial/consult.jpg', alt: 'A private consultation' },
              { src: '/img/editorial/fabric.jpg', alt: 'Fabric swatches' },
            ].map((im, i) => (
              <Reveal key={im.src} delay={i * 80} className={i % 2 ? 'mt-8' : ''}>
                <Photo src={im.src} alt={im.alt} className="aspect-[4/5]" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={`${container} py-14 sm:py-20`}>
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div><Label>05 / The People</Label><h2 className={`${display} mt-4`}>Hands <em className="text-bronze">behind the needle.</em></h2></div>
          </div>
        </Reveal>
        <div className="grid gap-px border border-ink/20 bg-ink/20 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((t, i) => (
            <Reveal key={t.role} delay={i * 80} className="bg-ivory p-6">
              <span className="font-display text-4xl italic text-bronze">0{i + 1}</span>
              <h3 className="mt-2 font-display text-2xl">{t.role}</h3>
              <p className="mt-2 text-sm leading-6 text-[#544a40]">{t.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative isolate grid min-h-[380px] place-items-center bg-ink text-center text-ivory">
        <Photo src="/img/editorial/hero2.jpg" alt="" className="absolute inset-0 -z-20" position="object-[center_30%]" />
        <div className="absolute inset-0 -z-10 bg-black/65" />
        <div className="px-5 py-16">
          <Label dark>Your story starts here</Label>
          <h2 className={`${display} my-5`}>COME MEET<br /><em className="text-gold">THE MAKERS.</em></h2>
          <Action href={ctaUrl()}>Book a consultation</Action>
        </div>
      </section>
    </>
  );
}
