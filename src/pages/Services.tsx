import PageIntro from '@/components/PageIntro';
import { Action, Arrow, container, control, ctaUrl, display, Field, keyline, Label, LinkLine, Photo, Reveal, rule } from '@/components/ui';
import { inr } from '@/lib/format';
import { services, serviceById } from '@/data/site';
import { useState } from 'react';

export default function Services({ id }: { id?: string }) {
  const svc = id ? serviceById(id) : undefined;
  if (svc) return <ServiceDetail svc={svc} />;
  return <ServicesList />;
}

function ServicesList() {
  return (
    <>
      <PageIntro
        label="The Service Edit"
        title="A wardrobe" accent="made for you."
        text="From a first bespoke suit to the smallest adjustment, get to know what we make and how we make it."
        image="/img/editorial/craft.jpg"
      />
      <div className={`${container} py-10 sm:py-20`}>
        {services.map((s, i) => (
          <Reveal key={s.id} delay={Math.min(i * 60, 300)}>
            <article className={`grid items-center gap-8 border-b py-9 lg:grid-cols-[1.15fr_.85fr] lg:gap-[9%] ${rule} ${i % 2 ? 'lg:grid-cols-[.85fr_1.15fr]' : ''}`}>
              <Photo src={s.img} alt={s.name} className={`group aspect-[1.45] ${i % 2 ? 'lg:order-2' : ''}`} />
              <div>
                <Label>0{i + 1} / Tailoring service</Label>
                <h2 className="mt-4 font-display text-5xl tracking-tight sm:text-6xl">{s.name}</h2>
                <p className="mt-4 leading-7">{s.desc}</p>
                <p className="mt-3 text-sm leading-7 text-[#544a40]">{s.details}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <p className="font-semibold">From {inr(s.price)}</p>
                  <p className="text-sm text-bronze">{s.duration}</p>
                </div>
                <div className="mt-3 flex flex-wrap gap-4">
                  <LinkLine href={`#/services/${s.id}`}>Explore service</LinkLine>
                  <Action href={ctaUrl(s.name)} variant="ink" className="!min-h-11 !px-4 !py-2 !text-xs">Book this service</Action>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <FinalCTA />
    </>
  );
}

function ServiceDetail({ svc }: { svc: (typeof services)[number] }) {
  const [selected, setSelected] = useState(svc.includes[0]);
  return (
    <>
      <PageIntro label="The Service Edit" title={svc.name} accent="by Thread & Fit." text={svc.desc} image={svc.img} />
      <section className={`${container} grid gap-8 py-16 lg:grid-cols-2`}>
        <Photo src={svc.img} alt={svc.name} className="aspect-[1.3]" />
        <div className="self-center">
          <Label>Cloth &amp; customisation</Label>
          <h2 className="mt-4 font-display text-5xl">The choices are yours.</h2>
          <p className="my-5 leading-8">{svc.details}</p>
          <ul className="mb-6 grid gap-2">
            {svc.includes.map((inc) => (
              <li key={inc} className="flex items-start gap-3 text-sm leading-6">
                <span className="mt-1.5 size-1.5 shrink-0 bg-gold" aria-hidden="true" />{inc}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="font-semibold">From {inr(svc.price)}</p>
            <p className="text-sm text-bronze">{svc.duration}</p>
          </div>
          {svc.kind && (
            <div className="mt-6">
              <Field label="What would you like made?"><input className={control} value={selected} onChange={(e) => setSelected(e.target.value)} /></Field>
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-4">
            <Action href={ctaUrl(svc.name, selected ? `Interested in: ${selected}` : undefined)} variant="ink">Book this service</Action>
            <Action href="#/collections" variant="ghost" className="!border-ink !text-ink hover:!bg-ink hover:!text-ivory">Browse the collection</Action>
          </div>
          <div className="mt-5"><LinkLine href="#/services">All services</LinkLine></div>
        </div>
      </section>
      <div className={`${container} pb-16`}>
        <p className={`${keyline} text-bronze`}>More from the house</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.filter((s) => s.id !== svc.id).slice(0, 3).map((s) => (
            <a key={s.id} href={`#/services/${s.id}`} className="group flex items-center justify-between gap-3 border border-ink/20 p-4 transition-all duration-300 hover:border-ink hover:bg-[#eae2d5]">
              <span>
                <span className="block font-display text-2xl">{s.name}</span>
                <span className="text-sm text-bronze">From {inr(s.price)}</span>
              </span>
              <Arrow />
            </a>
          ))}
        </div>
      </div>
      <FinalCTA />
    </>
  );
}

function FinalCTA() {
  return (
    <section className="relative isolate grid min-h-[380px] place-items-center bg-ink text-center text-ivory">
      <Photo src="/img/editorial/atelier.jpg" alt="" className="absolute inset-0 -z-20" position="object-[center_30%]" />
      <div className="absolute inset-0 -z-10 bg-black/65" />
      <div className="px-5 py-16">
        <Label dark>Begin with a conversation</Label>
        <h2 className={`${display} my-5 text-[clamp(2.6rem,5vw,4.6rem)]`}>LET&apos;S FIND<br /><em className="text-gold">YOUR FIT.</em></h2>
        <Action href={ctaUrl()}>Book a private consultation</Action>
      </div>
    </section>
  );
}
