import { useEffect, useRef, useState, type ReactNode } from 'react';

export const container = 'mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-[6.25%]';
export const display = 'font-display font-medium text-[clamp(3rem,6.1vw,6.5rem)] leading-[.9] tracking-[-.044em]';
export const rule = 'border-ink/20';
export const control =
  'min-h-12 w-full border border-[#918474] bg-transparent px-3 py-2 text-ink';
export const keyline = 'text-sm font-bold uppercase tracking-[.17em]';

export const ctaUrl = (service?: string, notes?: string) =>
  `#/appointment${service ? `?${new URLSearchParams({ service, ...(notes ? { notes } : {}) })}` : ''}`;

export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-4 shrink-0 ${down ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M3 12h17m-6-6 6 6-6 6" />
    </svg>
  );
}

export function Action({
  children, href, variant = 'gold', onClick, type = 'button', className = '',
}: {
  children: ReactNode; href?: string; variant?: 'gold' | 'ghost' | 'ink';
  onClick?: () => void; type?: 'button' | 'submit'; className?: string;
}) {
  const classes = `group/btn inline-flex min-h-[49px] items-center justify-center gap-4 border px-5 py-3 text-center text-sm font-bold uppercase tracking-[.095em] transition-all duration-300 sm:px-6 ${
    variant === 'gold'
      ? 'border-gold bg-gold text-ink hover:-translate-y-0.5 hover:bg-transparent hover:text-gold'
      : variant === 'ghost'
        ? 'border-ivory/55 text-ivory hover:-translate-y-0.5 hover:bg-ivory hover:text-ink'
        : 'border-ink bg-ink text-ivory hover:-translate-y-0.5 hover:bg-transparent hover:text-ink'
  } ${className}`;
  return href ? (
    <a className={classes} href={href}>{children}<span className="transition-transform duration-300 group-hover/btn:translate-x-1"><Arrow /></span></a>
  ) : (
    <button type={type} onClick={onClick} className={classes}>{children}<span className="transition-transform duration-300 group-hover/btn:translate-x-1"><Arrow /></span></button>
  );
}

export function Label({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${keyline} ${dark ? 'text-gold' : 'text-bronze'}`}>
      <span className="h-px w-7 shrink-0 bg-current" aria-hidden="true" />{children}
    </div>
  );
}

export function Photo({
  src, alt, className = '', eager = false, position = '', overlay = false,
}: {
  src: string; alt: string; className?: string; eager?: boolean; position?: string; overlay?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div data-photo className={`min-w-0 overflow-hidden bg-[#322a22] ${className.includes('absolute') ? '' : 'relative'} ${className}`}>
      {!failed ? (
        <img
          src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] ${position}`}
        />
      ) : (
        <div className="grid h-full min-h-32 place-items-center bg-linear-to-br from-charcoal to-[#655340] px-5 text-center font-display text-2xl text-ivory">
          {alt || 'THREAD & FIT'}
        </div>
      )}
      {overlay && <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />}
    </div>
  );
}

export function Wordmark() {
  return (
    <span className="inline-flex flex-col items-center text-nowrap">
      <span className="font-display text-[25px] leading-none font-semibold tracking-[.09em] sm:text-[29px]">
        THREAD <em className="font-medium">&amp;</em> FIT
      </span>
      <span className="mt-1 text-[12px] font-bold tracking-[.24em] text-gold">BESPOKE ATELIER</span>
    </span>
  );
}

export function LinkLine({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={`group/ll inline-flex min-h-11 w-fit items-center gap-4 border-b border-current ${keyline} transition-colors duration-300 hover:text-bronze`}>
      {children}
      <span className="transition-transform duration-300 group-hover/ll:translate-x-1"><Arrow /></span>
    </a>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-2 text-sm font-bold">
      {label}{children}
    </label>
  );
}

// Scroll-reveal wrapper: fades/slides children in when they enter the viewport.
export function Reveal({
  children, className = '', delay = 0, as: Tag = 'div',
}: {
  children: ReactNode; className?: string; delay?: number; as?: 'div' | 'section' | 'article' | 'figure' | 'li';
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setShown(true); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition-all duration-700 ease-out motion-reduce:transition-none ${shown ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
    >
      {children}
    </Tag>
  );
}

// Small heart icon for wishlist toggles.
export function HeartIcon({ filled = false, className = '' }: { filled?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.3 3.5 6.4 5.7 4.5 8.2 4.5c1.5 0 2.9.8 3.8 2 .9-1.2 2.3-2 3.8-2 2.5 0 4.7 1.9 4.7 4.8 0 4-3.5 7.2-8.5 11.2Z" />
    </svg>
  );
}

export function BagIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M5.5 8h13l-1 12.5h-11L5.5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </svg>
  );
}
