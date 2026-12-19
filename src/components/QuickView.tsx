import { useEffect, useRef } from 'react';
import type { Product } from '@/lib/types';
import { inr } from '@/lib/format';
import { useShop } from '@/store/shop';
import { Action, Arrow, HeartIcon, Label, Photo } from './ui';

export default function QuickView({ product, close }: { product: Product; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { inWishlist, toggleWishlist, addToCart } = useShop();
  const saved = inWishlist(product.id);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={(e) => { e.preventDefault(); close(); }}
      aria-labelledby="quick-title"
      className="fixed inset-0 m-auto max-h-[90svh] w-[min(92vw,780px)] overflow-auto bg-ivory p-0 text-ink backdrop:bg-black/75"
    >
      <div className="relative grid sm:grid-cols-2">
        <Photo src={product.img} alt={product.name} className="aspect-[1.6] sm:aspect-auto" />
        <button autoFocus onClick={close} className="absolute top-3 right-3 grid size-11 place-items-center border bg-ivory text-2xl transition-colors hover:bg-ink hover:text-ivory" aria-label="Close quick view">×</button>
        <div className="p-7 pt-12 sm:p-10 sm:pt-14">
          <Label>{product.category}</Label>
          <h2 id="quick-title" className="mt-4 font-display text-5xl">{product.name}</h2>
          <p className="my-4 text-sm leading-7">{product.desc}</p>
          <p className="mb-5 font-semibold">
            {product.compareAt && <span className="mr-2 text-muted line-through">{inr(product.compareAt)}</span>}
            From {inr(product.price)}
          </p>
          <div className="flex flex-wrap gap-3">
            <Action href={`#/product/${product.id}`} onClick={close} variant="ink">View &amp; customise</Action>
            <button
              type="button"
              onClick={() => addToCart({ productId: product.id, unitPrice: product.price, summary: 'As pictured — customise on product page' })}
              className="inline-flex min-h-[49px] items-center justify-center gap-3 border border-ink px-5 text-sm font-bold uppercase tracking-[.095em] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-ivory"
            >
              Add to bag <Arrow />
            </button>
            <button
              type="button"
              aria-pressed={saved}
              onClick={() => toggleWishlist(product.id)}
              className={`inline-flex min-h-[49px] items-center justify-center gap-2 border px-5 text-sm font-bold uppercase tracking-[.095em] transition-all duration-300 ${saved ? 'border-gold bg-gold text-ink' : 'border-ink/35 hover:border-ink'}`}
            >
              <HeartIcon className="size-4" filled={saved} /> {saved ? 'Saved' : 'Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
