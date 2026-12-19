import { useEffect, useRef, useState } from 'react';
import { useShop } from '@/store/shop';
import { Arrow, BagIcon, container, HeartIcon, Wordmark } from './ui';
import { ctaUrl } from './ui';

const nav = [
  ['Bespoke', '/bespoke'],
  ['Collections', '/collections'],
  ['Services', '/services'],
  ['The Atelier', '/about'],
  ['Contact', '/contact'],
] as const;

export default function Header({ home, path }: { home: boolean; path: string }) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const { wishlist, cartCount } = useShop();

  useEffect(() => setOpen(false), [path]);

  return (
    <header
      className={`${home ? 'absolute inset-x-0 top-0' : 'relative bg-ink'} z-20 text-ivory`}
      onKeyDown={(e) => { if (e.key === 'Escape' && open) { setOpen(false); menu.current?.focus(); } }}
    >
      <div className={`${container} flex min-h-[78px] items-center justify-between gap-3`}>
        <a href="#/" className="grid min-h-11 place-items-center" aria-label="Thread & Fit home">
          <Wordmark />
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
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
        <nav id="mobile-nav" aria-label="Mobile navigation" className={`${container} absolute top-full left-0 bg-ink py-4 lg:hidden`}>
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
