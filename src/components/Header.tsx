import { useEffect, useRef, useState } from 'react';
import { useShop } from '@/store/shop';
import { Arrow, BagIcon, container, HeartIcon, Wordmark, ctaUrl } from './ui';

const nav = [
  ['Bespoke', '/bespoke'],
  ['Services', '/services'],
  ['The Atelier', '/about'],
  ['Contact', '/contact'],
] as const;

const collectionGroups = [
  { title: 'Women', cats: ['Sarees', 'Churidars & Kurtis', 'Occasion Wear', "Women's Wear"] },
  { title: 'Men', cats: ["Men's Ethnic", 'Casual Wear', "Men's Suits", 'Shirts', 'Trousers', 'Blazers & Waistcoats'] },
];

export default function Header({ home, path }: { home: boolean; path: string }) {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const dropTimer = useRef<ReturnType<typeof setTimeout>>(null);
  const { wishlist, cartCount } = useShop();

  useEffect(() => setOpen(false), [path]);
  const showDrop = () => { if (dropTimer.current) clearTimeout(dropTimer.current); setDrop(true); };
  const hideDrop = () => { dropTimer.current = setTimeout(() => setDrop(false), 160); };

  return (
    <header
      className={`${home ? 'absolute inset-x-0 top-0' : 'relative bg-ink'} z-20 text-ivory`}
      onKeyDown={(e) => { if (e.key === 'Escape') { setOpen(false); setDrop(false); menu.current?.focus(); } }}
    >
      <div className={`${container} flex min-h-[78px] items-center justify-between gap-3`}>
        <a href="#/" className="grid min-h-11 place-items-center" aria-label="Thread & Fit home">
          <Wordmark />
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {/* Collections mega-dropdown */}
          <div
            className="relative"
            onMouseEnter={showDrop} onMouseLeave={hideDrop}
            onFocus={showDrop} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) hideDrop(); }}
          >
            <a
              href="#/collections" aria-haspopup="true" aria-expanded={drop}
              className={`group/nav relative inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold uppercase tracking-[.105em] transition-colors hover:text-gold ${path.startsWith('/collections') || path.startsWith('/product') ? 'text-gold' : ''}`}
            >
              Collections
              <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-3 transition-transform duration-300 ${drop ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
              <span className={`absolute bottom-2 left-0 h-px w-full origin-left bg-gold transition-transform duration-300 ${path.startsWith('/collections') || path.startsWith('/product') || drop ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'}`} />
            </a>
            {drop && (
              <div className="absolute top-full left-1/2 w-[560px] -translate-x-1/2 pt-2">
                <div className="grid grid-cols-2 gap-6 border border-ivory/15 bg-ink/97 p-6 shadow-2xl backdrop-blur-md">
                  {collectionGroups.map((g) => (
                    <div key={g.title}>
                      <p className="mb-2 text-[11px] font-bold tracking-[.22em] text-gold uppercase">{g.title}</p>
                      {g.cats.map((c) => (
                        <a key={c} href={`#/collections?cat=${encodeURIComponent(c)}`} className="group/cat flex min-h-10 items-center justify-between text-sm text-stone transition-colors hover:text-gold">
                          {c}
                          <Arrow />
                        </a>
                      ))}
                    </div>
                  ))}
                  <a href="#/collections" className="col-span-2 mt-1 flex min-h-11 items-center justify-center border border-gold/60 text-sm font-bold tracking-[.11em] text-gold uppercase transition hover:bg-gold hover:text-ink">
                    View all collections <Arrow />
                  </a>
                </div>
              </div>
            )}
          </div>
          {nav.map(([name, url]) => (
            <a
              key={url} href={`#${url}`}
              aria-current={path === url ? 'page' : undefined}
              className={`group/nav relative inline-flex min-h-11 items-center text-sm font-semibold uppercase tracking-[.105em] transition-colors hover:text-gold ${path === url ? 'text-gold' : ''}`}
            >
              {name}
              <span className={`absolute bottom-2 left-0 h-px w-full origin-left bg-gold transition-transform duration-300 ${path === url ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'}`} />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <a href="#/wishlist" aria-label={`Wishlist, ${wishlist.length} saved`} className="relative grid size-11 place-items-center transition-colors hover:text-gold">
            <HeartIcon className="size-5" filled={wishlist.length > 0} />
            {wishlist.length > 0 && <span className="absolute top-1 right-0 grid size-4 place-items-center rounded-full bg-gold text-[10px] font-bold text-ink">{wishlist.length}</span>}
          </a>
          <a href="#/cart" aria-label={`Cart, ${cartCount} items`} className="relative grid size-11 place-items-center transition-colors hover:text-gold">
            <BagIcon className="size-5" />
            {cartCount > 0 && <span className="absolute top-1 right-0 grid size-4 place-items-center rounded-full bg-gold text-[10px] font-bold text-ink">{cartCount}</span>}
          </a>
          <a href={ctaUrl()} className="hidden min-h-11 items-center gap-3 border border-gold/65 px-4 text-sm font-bold uppercase tracking-[.11em] text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-ink lg:inline-flex">
            Book an appointment <Arrow />
          </a>
          <button
            ref={menu} aria-expanded={open} aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
            className="min-h-11 border border-gold/65 px-3 text-sm font-bold uppercase tracking-widest text-gold lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      <div className={`${container} pointer-events-none`}><div className="h-px bg-ivory/25" /></div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className={`${container} absolute top-full left-0 max-h-[75svh] overflow-y-auto bg-ink py-4 lg:hidden`}>
          <a href="#/collections" onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between border-b border-white/20 text-sm font-bold tracking-widest text-gold uppercase">
            All Collections <Arrow />
          </a>
          {collectionGroups.map((g) => (
            <div key={g.title}>
              <p className="px-0 pt-3 pb-1 text-[11px] font-bold tracking-[.22em] text-stone uppercase">{g.title}</p>
              {g.cats.map((c) => (
                <a key={c} href={`#/collections?cat=${encodeURIComponent(c)}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center justify-between border-b border-white/10 pl-4 text-sm text-stone">
                  {c}<Arrow />
                </a>
              ))}
            </div>
          ))}
          {[...nav, ['Appointment', '/appointment'], ['Measurement Guide', '/measurements'], ['Wishlist', '/wishlist'], ['Cart', '/cart'] as const].map(([name, url]) => (
            <a key={url} href={`#${url}`} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between border-b border-white/20 text-sm uppercase tracking-widest">
              {name}<Arrow />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
