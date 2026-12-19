import type { ReactNode } from 'react';
import { container, display, keyline, Label, Photo } from './ui';

export default function PageIntro({
  label, title, accent, text, image, children,
}: {
  label: string; title: string; accent?: string; text: string; image?: string; children?: ReactNode;
}) {
  return (
    <section className={`relative isolate overflow-hidden ${image ? 'bg-charcoal text-ivory' : 'bg-[#eae2d5]'}`}>
      {image && (
        <>
          <Photo src={image} alt="" eager className="absolute inset-0 -z-20" position="object-[center_35%]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/90 via-black/65 to-black/25" />
        </>
      )}
      <div className={`${container} py-16 sm:py-24`}>
        <Label dark={Boolean(image)}>{label}</Label>
        <h1 className={`${display} mt-6`}>
          {title}{accent && <> <em className={image ? 'text-gold' : 'text-bronze'}>{accent}</em></>}
        </h1>
        <p className={`mt-5 max-w-xl leading-8 ${image ? 'text-ivory' : 'text-[#544a40]'}`}>{text}</p>
        {children}
      </div>
    </section>
  );
}

export function SectionHead({
  index, label, title, accent, link, linkHref,
}: {
  index: string; label: string; title: ReactNode; accent?: ReactNode; link?: string; linkHref?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
      <div>
        <Label>{index} / {label}</Label>
        <h2 className={`${display} mt-4 text-[clamp(2.9rem,4.8vw,5rem)]`}>
          {title}{accent && <> <em className="text-bronze">{accent}</em></>}
        </h2>
      </div>
      {link && linkHref && (
        <a href={linkHref} className={`group/ll inline-flex min-h-11 items-center gap-3 border-b border-current ${keyline} transition-colors hover:text-bronze`}>
          {link}
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/ll:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.35"><path d="M3 12h17m-6-6 6 6-6 6" /></svg>
        </a>
      )}
    </div>
  );
}
