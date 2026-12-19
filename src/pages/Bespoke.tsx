import PageIntro, { SectionHead } from '@/components/PageIntro';
import { Action, Arrow, container, ctaUrl, display, Label, LinkLine, Photo, Reveal, rule } from '@/components/ui';
import { fabrics, process, services } from '@/data/site';

export default function Bespoke() {
  return (
    <>
      <PageIntro
        label="The Bespoke Experience"
        title="Cut for one." accent="Considered at every step."
        text="The fit comes from the whole process: what we learn at the first appointment, how we cut the cloth, and what we notice as you move."
        image="/img/editorial/craft3.jpg"
      />

      <section className={`${container} py-16 sm:py-24`}>
        <SectionHead index="01" label="The Journey" title={<>From conversation<br className="hidden sm:block" /> <em>to final fitting.</em></>} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map(([name, text], i) => (
            <Reveal key={name} delay={i * 110} className={`border-t ${rule} pt-5`}>
              <span className="font-display text-4xl italic text-bronze">0{i + 1}</span>
              <h3 className="mt-2 font-display text-3xl">{name}</h3>
              <p className="mt-2 text-sm leading-7 text-[#544a40]">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Fabric library */}
      <section className="bg-[#eae2d5]">
        <div className={`${container} py-16 sm:py-24`}>
          <SectionHead index="02" label="The Cloth Library" title={<>Six families<br /><em>of cloth.</em></>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { img: '/img/editorial/fabric.jpg', name: 'Wool & flannel', text: fabrics[0][1] },
              { img: '/img/editorial/fabric2.jpg', name: 'Linen & cotton', text: fabrics[1][1] + ' ' + fabrics[2][1] },
              { img: '/img/editorial/evening.jpg', name: 'Velvet & silk', text: fabrics[3][1] + ' ' + fabrics[5][1] },
              { img: '/img/editorial/atelier.jpg', name: 'Tweed', text: fabrics[4][1] },
              { img: '/img/ethnic/embroidery2.jpg', name: 'Handle & drape', text: 'Every cloth is handled in daylight before it is chosen. Weight, nap and fall decide the cut.' },
              { img: '/img/ethnic/tailor-india.jpg', name: 'At the cutting table', text: 'Your pattern is drafted by hand, then cut on the table you can watch from the viewing gallery.' },
            ].map((f, i) => (
              <Reveal key={f.name} delay={i * 80}>
                <figure className="group relative overflow-hidden">
                  <Photo src={f.img} alt={f.name} className="aspect-[4/3]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <figcaption className="absolute bottom-0 left-0 p-5 text-ivory">
                    <h3 className="font-display text-2xl italic">{f.name}</h3>
                    <p className="mt-1 max-w-60 text-xs leading-5 text-ivory/85">{f.text}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services strip */}
      <section className={`${container} py-16 sm:py-24`}>
        <SectionHead index="03" label="What we make" title={<>Tailoring, <em>made personal.</em></>} link="All services" linkHref="#/services" />
        <div className="grid gap-x-12 md:grid-cols-2">
          {(['bespoke-suit', 'saree-styling', 'ethnic-womens', 'womens-bespoke'] as const)
            .map((sid) => services.find((s) => s.id === sid))
            .filter((s): s is (typeof services)[number] => Boolean(s))
            .map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <a href={`#/services/${s.id}`} className={`group flex min-h-24 items-center gap-4 border-t py-4 ${rule}`}>
                <span className="text-sm text-bronze">0{i + 1}</span>
                <div className="grow">
                  <h3 className="font-display text-3xl transition-colors group-hover:text-bronze">{s.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#544a40]">{s.desc.split('. ')[0]}.</p>
                </div>
                <Arrow />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative isolate grid min-h-[420px] place-items-center bg-ink text-center text-ivory">
        <Photo src="/img/ethnic/wedding-south2.jpg" alt="" className="absolute inset-0 -z-20" position="object-[center_35%]" />
        <div className="absolute inset-0 -z-10 bg-black/60" />
        <div className="px-5 py-20">
          <Label dark>Step one is a conversation</Label>
          <h2 className={`${display} my-6`}>YOUR FIRST<br /><em className="text-gold">FITTING AWAITS.</em></h2>
          <Action href={ctaUrl()}>Book your private consultation</Action>
        </div>
      </section>
    </>
  );
}
