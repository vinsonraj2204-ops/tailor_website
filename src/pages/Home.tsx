import { useState } from 'react';
import PageIntro, { SectionHead } from '@/components/PageIntro';
import ProductCard from '@/components/ProductCard';
import { Action, Arrow, container, ctaUrl, display, keyline, Label, LinkLine, Photo, Reveal, rule } from '@/components/ui';
import { fabrics, process, quotes, services } from '@/data/site';
import { products } from '@/data/products';
import QuickView from '@/components/QuickView';
import type { Product } from '@/lib/types';

function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[max(700px,82svh)] flex-col justify-between overflow-hidden bg-ink pt-[78px] text-ivory">
      <Photo src="/img/ethnic/saree-bridal2.jpg" alt="A South Indian bride in a silk saree, Chennai" eager position="object-[63%_top] sm:object-[center_20%] [animation:kenburns_22s_ease-out_both]" className="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(13,11,9,.88),rgba(13,11,9,.45)_47%,rgba(13,11,9,.06)_83%),linear-gradient(0deg,rgba(10,9,7,.72),transparent_23%,transparent_77%,rgba(10,9,7,.55))] max-sm:bg-[linear-gradient(90deg,rgba(13,11,9,.79),rgba(13,11,9,.42)),linear-gradient(0deg,rgba(10,9,7,.8),transparent_42%)]" />
      <div className={`${container} flex flex-1 items-center pb-9 pt-20 sm:pt-14 lg:pb-7`}>
        <div className="animate-enter">
          <Label dark>THE BESPOKE ATELIER · INDIA</Label>
          <h1 className="mt-6 font-display text-[clamp(3.55rem,8.2vw,9.4rem)] leading-[.78] font-medium tracking-[-.052em]">
            THE ART OF<br /><em className="font-normal text-gold">PERFECT FIT.</em>
          </h1>
          <p className="mt-8 max-w-[390px] text-base leading-7 text-ivory">Kanchipuram silks, handloom cottons and heritage weaves — tailored to the Indian silhouette, finished by hand.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Action href="#/bespoke">Discover Bespoke</Action>
            <Action href={ctaUrl()} variant="ghost">Book your private consultation</Action>
          </div>
        </div>
      </div>
      <div className={container}>
        <div className="flex items-center justify-between gap-3 border-t border-ivory/30 py-3 sm:py-4">
          <a href="#home-intro" className="group/scroll inline-flex min-h-11 items-center gap-3 text-sm font-bold tracking-[.19em] text-ivory hover:text-gold">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 animate-bounce" fill="none" stroke="currentColor" strokeWidth="1.35"><path d="M12 4v16m-6-6 6 6 6-6" /></svg>
            Scroll to explore
          </a>
          <span className="hidden items-center gap-4 text-sm font-bold tracking-[.19em] text-ivory sm:inline-flex">
            <span className="text-gold">01</span><span className="h-px w-10 bg-gold" /> THE BESPOKE CAMPAIGN
          </span>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section id="home-intro" className={`${container} grid items-center gap-9 py-16 sm:py-24 lg:grid-cols-[.9fr_1.1fr] lg:gap-[8%]`}>
      <Reveal>
        <Label>01 / The Philosophy</Label>
        <h2 className={`${display} mt-5 text-[clamp(2.9rem,4.8vw,5rem)]`}>NOT JUST TAILORED.<br /><em className="text-bronze">PERSONALLY CRAFTED.</em></h2>
        <p className="mt-6 max-w-md text-base leading-8 text-[#544a40]">A garment should feel like an extension of who you are. At Thread &amp; Fit, each piece begins with a conversation and ends with a fit that could only belong to you.</p>
        <div className="mt-5"><LinkLine href="#/about">Inside the atelier</LinkLine></div>
      </Reveal>
      <Reveal delay={120}>
        <figure>
          <Photo src="/img/editorial/craft.jpg" alt="A tailor marking chalk lines on charcoal herringbone cloth" className="aspect-[1.42]" />
          <figcaption className="mt-3 flex justify-between gap-3 text-sm text-bronze"><span>FIG. 01 — THE CUTTING TABLE</span><span className="hidden sm:inline">ATELIER</span></figcaption>
        </figure>
      </Reveal>
    </section>
  );
}

function CollectionGrid() {
  const [quick, setQuick] = useState<Product>();
  const picks = ['kanchipuram-silk', 'anarkali-churidar', 'signature-suit', 'bridal-lehenga']
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
  return (
    <section className="bg-[#eae2d5]">
      <div className={`${container} py-16 sm:py-24`}>
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div><Label>02 / The Collection</Label><h2 className={`${display} mt-4`}>Signature <em className="text-bronze">collections.</em></h2></div>
            <LinkLine href="#/collections">View all collections</LinkLine>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-5">
          {picks.map((p, i) => (
            <Reveal key={p.id} delay={i * 90} className="h-full">
              <ProductCard product={p} index={i} onQuickView={setQuick} />
            </Reveal>
          ))}
        </div>
      </div>
      {quick && <QuickView product={quick} close={() => setQuick(undefined)} />}
    </section>
  );
}

function Experience({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className={`${container} py-16 sm:py-24`}>
      <Reveal>
        <SectionHead index="03" label="The Bespoke Experience" title={<>From first conversation<br className="hidden sm:block" /> <em>to final fitting.</em></>} link={standalone ? 'Measurement guide' : 'Explore the process'} linkHref={standalone ? '#/measurements' : '#/bespoke'} />
      </Reveal>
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
  );
}

function Craft() {
  return (
    <section className="grid bg-charcoal text-ivory lg:grid-cols-2">
      <Reveal className="min-h-72 lg:min-h-[470px]">
        <Photo src="/img/editorial/craft3.jpg" alt="Tailor’s hands beside shears, chalk, and herringbone suiting cloth" className="h-full min-h-72 lg:min-h-[470px]" />
      </Reveal>
      <div className="self-center px-6 py-16 sm:px-14 lg:px-[12%]">
        <Label dark>04 / Craftsmanship</Label>
        <h2 className={`${display} mt-5 text-[clamp(3.1rem,5.25vw,5.8rem)]`}>EXCELLENCE LIVES<br /><em className="text-gold">IN THE DETAILS.</em></h2>
        <p className="mt-5 max-w-md leading-8 text-stone">A hand-padded lapel, a quiet pick stitch, a button cut from real horn. The details often go unnoticed. Their effect never does.</p>
        <div className="mt-5"><LinkLine href="#/about">The art of craftsmanship</LinkLine></div>
      </div>
    </section>
  );
}

function FabricShowcase() {
  return (
    <section className={`${container} py-16 sm:py-24`}>
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <Label>07 / The Cloth Library</Label>
            <h2 className={`${display} mt-4`}>Woven for <em className="text-bronze">one person.</em></h2>
          </div>
          <LinkLine href="#/collections">Explore the collection</LinkLine>
        </div>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { img: '/img/ethnic/saree-kanchipuram.jpg', label: 'Kanjivaram silk' },
          { img: '/img/ethnic/saree-cotton.jpg', label: 'Handloom cotton' },
          { img: '/img/ethnic/embroidery2.jpg', label: 'Zardozi & gota work' },
        ].map((f, i) => (
          <Reveal key={f.label} delay={i * 100}>
            <a href="#/collections" className="group relative block overflow-hidden">
              <Photo src={f.img} alt={f.label} className="aspect-[4/3]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 flex items-center gap-3 p-5 text-ivory">
                <span className="font-display text-2xl italic">{f.label}</span>
                <span className="grid size-9 place-items-center border border-ivory/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"><Arrow /></span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal delay={150} className="mt-10">
        <div className="grid gap-4 border-y border-ink/15 py-6 sm:grid-cols-3">
          {fabrics.slice(6, 10).map(([name, text]) => (
            <div key={name} className="px-2">
              <h3 className={`${keyline} text-bronze`}>{name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#544a40]">{text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function ServicesTeaser() {
  const teaser = ['bespoke-suit', 'saree-styling', 'ethnic-mens', 'womens-bespoke']
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is (typeof services)[number] => Boolean(s));
  return (
    <section className={`${container} py-16 sm:py-24`}>
      <Reveal><Label>08 / Signature Services</Label><h2 className={`${display} mt-4`}>Tailoring, <em className="text-bronze">made personal.</em></h2></Reveal>
      <div className="mt-8 grid gap-x-12 md:grid-cols-2">
        {teaser.map((s, i) => (
          <Reveal key={s.id} delay={i * 80}>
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
      <Reveal delay={200} className="mt-6"><LinkLine href="#/services">All services & prices</LinkLine></Reveal>
    </section>
  );
}

function FestiveEdit() {
  const cards = [
    { img: '/img/ethnic/wedding-south2.jpg', title: 'Wedding Collection', text: 'Kanjivaram silks, madisar drapes and bridal lehengas — cut for the biggest days.', cat: 'Occasion Wear' },
    { img: '/img/ethnic/saree-bridal.jpg', title: 'Bridal Collection', text: 'Temple borders, handwoven zari and nine-yard drapes from the weavers of Kanchipuram.', cat: 'Sarees' },
    { img: '/img/ethnic/festive-women.jpg', title: 'Festive Collection', text: 'Pongal mornings, Diwali evenings and Thai Poosam — dressed for every lamp lit.', cat: 'Churidars & Kurtis' },
    { img: '/img/ethnic/kurta-set.jpg', title: 'Family & Traditional', text: 'Kurtas, veshti sets and achkans for the whole family, from baraat to temple.', cat: "Men's Ethnic" },
  ];
  return (
    <section className="bg-charcoal text-ivory">
      <div className={`${container} py-16 sm:py-24`}>
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <Label dark>05 / The Festive Edit</Label>
              <h2 className={`${display} mt-4`}>Dressed for <em className="text-gold">every celebration.</em></h2>
            </div>
            <LinkLine href="#/collections">Shop festive wear</LinkLine>
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 90}>
              <a href={`#/collections?cat=${encodeURIComponent(c.cat)}`} className="group relative block overflow-hidden">
                <Photo src={c.img} alt={c.title} className="aspect-[3/4]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-3xl italic transition-transform duration-500 group-hover:-translate-y-1">{c.title}</h3>
                  <p className="mt-1 max-w-55 text-xs leading-5 text-ivory/85">{c.text}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-bold tracking-[.2em] text-gold uppercase">
                    Explore <span className="transition-transform duration-300 group-hover:translate-x-1"><Arrow /></span>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SouthHeritage() {
  return (
    <section className={`${container} grid items-center gap-9 py-16 sm:py-24 lg:grid-cols-2 lg:gap-[7%]`}>
      <Reveal>
        <div className="grid grid-cols-2 gap-4">
          <Photo src="/img/ethnic/langa-voni.jpg" alt="Pavadai davani — South Indian half-saree" className="aspect-[3/4]" />
          <Photo src="/img/ethnic/tamil-girls.jpg" alt="Young women in traditional Tamil attire" className="mt-8 aspect-[3/4]" />
        </div>
      </Reveal>
      <Reveal delay={120}>
        <Label>06 / South Indian Heritage</Label>
        <h2 className={`${display} mt-4 text-[clamp(2.6rem,4.5vw,4.6rem)]`}>FROM KANCHIPURAM<br /><em className="text-bronze">TO YOUR WARDROBE.</em></h2>
        <p className="mt-5 max-w-md leading-8 text-[#544a40]">
          Our sarees begin on the looms of Kanchipuram and our veshti sets in the handloom clusters of Tamil Nadu. Every weave is sourced directly, then finished — blouse, border and blouse-piece alike — in our atelier.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <LinkLine href="#/collections?cat=Sarees">Explore sarees</LinkLine>
          <LinkLine href="#/collections?cat=Men%27s%20Ethnic">Men&rsquo;s ethnic wear</LinkLine>
        </div>
      </Reveal>
    </section>
  );
}

function NewArrivals() {
  const [quick, setQuick] = useState<Product>();
  const news = ['cotton-kurti', 'party-zardozi', 'pastel-lehenga', 'nehru-jacket']
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
  if (!news.length) return null;
  return (
    <section className="bg-[#eae2d5]">
      <div className={`${container} py-16 sm:py-24`}>
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div><Label>09 / New Arrivals</Label><h2 className={`${display} mt-4`}>Just <em className="text-bronze">landed.</em></h2></div>
            <LinkLine href="#/collections?sort=new">Shop new arrivals</LinkLine>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-5">
          {news.map((p, i) => (
            <Reveal key={p.id} delay={i * 90} className="h-full">
              <ProductCard product={p} index={i} onQuickView={setQuick} />
            </Reveal>
          ))}
        </div>
      </div>
      {quick && <QuickView product={quick} close={() => setQuick(undefined)} />}
    </section>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);
  return (
    <section className="bg-[#eae2d5] text-center">
      <div className={`${container} py-16 sm:py-24`}>
        <Reveal><div className="flex justify-center"><Label>10 / The Client Experience</Label></div></Reveal>
        <div aria-live="polite" className="mx-auto mt-6 max-w-4xl">
          <blockquote key={index} className="animate-enter font-display text-[clamp(2.4rem,5.5vw,5.3rem)] leading-[.98] italic">“{quotes[index][0]}”</blockquote>
          <p className={`${keyline} mt-6 text-bronze`}>{quotes[index][1]} · Illustrative client voice</p>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          {[-1, 1].map((d) => (
            <button key={d} aria-label={d < 0 ? 'Previous quote' : 'Next quote'} onClick={() => setIndex((index + d + quotes.length) % quotes.length)} className={`grid size-11 place-items-center border border-ink/45 transition-all duration-300 hover:bg-ink hover:text-ivory ${d < 0 ? 'rotate-180' : ''}`}>
              <Arrow />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCall() {
  return (
    <section className="relative isolate grid min-h-[450px] place-items-center bg-ink text-center text-ivory">
      <Photo src="/img/editorial/hero2.jpg" alt="" className="absolute inset-0 -z-20" position="object-[center_26%]" />
      <div className="absolute inset-0 -z-10 bg-black/65" />
      <div className="px-5 py-20">
        <div className="flex justify-center"><Label dark>By private appointment</Label></div>
        <h2 className={`${display} my-6`}>YOUR STYLE.<br /><em className="text-gold">YOUR SIGNATURE.</em></h2>
        <Action href={ctaUrl()}>Begin your bespoke journey</Action>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <Intro />
      <CollectionGrid />
      <Experience />
      <Craft />
      <FestiveEdit />
      <SouthHeritage />
      <FabricShowcase />
      <ServicesTeaser />
      <NewArrivals />
      <Testimonials />
      <FinalCall />
    </>
  );
}
