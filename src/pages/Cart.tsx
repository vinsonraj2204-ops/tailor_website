import { useState } from 'react';
import { useShop } from '@/store/shop';
import { productById } from '@/data/products';
import { inr } from '@/lib/format';
import PageIntro from '@/components/PageIntro';
import { Action, Arrow, container, display, keyline, Label, Photo, Reveal, rule } from '@/components/ui';

const DEMO_SHIPPING = 499;

export default function Cart() {
  const { cart, setQty, removeLine, clearCart, cartTotal } = useShop();
  const [checkedOut, setCheckedOut] = useState(false);
  const lines = cart.map((l) => ({ ...l, product: productById(l.productId) })).filter((l) => l.product);
  const subtotal = cartTotal;
  const total = subtotal + (lines.length ? DEMO_SHIPPING : 0);

  if (checkedOut) {
    return (
      <section className="grid min-h-[70svh] place-items-center bg-[#eae2d5]">
        <div className={`${container} max-w-2xl py-16 text-center`}>
          <Reveal>
            <Label>Order preview complete</Label>
            <h1 className={`${display} mt-4`}>Consider it <em className="text-bronze">held.</em></h1>
            <p className="mx-auto mt-5 max-w-md leading-8 text-[#544a40]">
              Thank you — your demo order of {cartTotal ? inr(cartTotal) : ''} has been reviewed. No payment was processed and nothing was charged.
              In a live deployment this would open a secure checkout.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Action href="#/collections" variant="ink">Continue browsing</Action>
              <Action href="#/appointment" variant="gold">Book a fitting</Action>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageIntro label="Your Selection" title="The bag" accent="edit." text="Review your made-to-measure selections before checkout." />
      <section className={`${container} grid gap-10 py-10 sm:py-16 lg:grid-cols-[1.4fr_.6fr]`}>
        <div>
          {lines.length === 0 ? (
            <div className="border border-ink/20 bg-[#eae2d5] px-6 py-16 text-center">
              <p className="font-display text-4xl">Your bag is empty.</p>
              <p className="mt-2 text-sm text-[#544a40]">Every piece is made to order — begin with something you love.</p>
              <div className="mt-6"><Action href="#/collections" variant="ink">Explore the collection</Action></div>
            </div>
          ) : (
            <ul className="divide-y divide-ink/15 border-y border-ink/15">
              {lines.map(({ key, product: p, qty, unitPrice, summary }) => (
                <li key={key} className="grid gap-4 py-6 sm:grid-cols-[110px_1fr_auto] sm:items-center">
                  <a href={`#/product/${p!.id}`} className="block w-28 overflow-hidden">
                    <Photo src={p!.img} alt={p!.name} className="aspect-[4/5]" />
                  </a>
                  <div>
                    <a href={`#/product/${p!.id}`} className="group/name inline-flex items-center gap-2 font-display text-2xl transition-colors hover:text-bronze">
                      {p!.name}<Arrow />
                    </a>
                    <p className="mt-1 text-xs leading-5 text-[#544a40]">{summary}</p>
                    <p className="mt-1 text-sm font-semibold">{inr(unitPrice)} {p!.compareAt && <span className="ml-1 text-xs font-normal text-muted line-through">{inr(p!.compareAt)}</span>}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <label className="flex items-center gap-2 text-sm">
                        <span className="sr-only">Quantity for {p!.name}</span>
                        <button type="button" aria-label="Decrease quantity" onClick={() => setQty(key, qty - 1)} className="grid size-9 place-items-center border border-ink/40 transition-colors hover:bg-ink hover:text-ivory">−</button>
                        <span className="w-8 text-center font-bold" aria-live="polite">{qty}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => setQty(key, qty + 1)} className="grid size-9 place-items-center border border-ink/40 transition-colors hover:bg-ink hover:text-ivory">+</button>
                      </label>
                      <button type="button" onClick={() => removeLine(key)} className={`${keyline} min-h-9 px-2 text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-ink hover:decoration-ink`}>
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="font-display text-3xl sm:text-right">{inr(unitPrice * qty)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className="h-fit border border-ink/20 bg-[#eae2d5] p-6 sm:p-8 lg:sticky lg:top-24">
          <h2 className={`${keyline} text-bronze`}>Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{inr(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Made-to-measure shipping</dt><dd>{lines.length ? inr(DEMO_SHIPPING) : '—'}</dd></div>
            <div className="flex justify-between"><dt>Fittings</dt><dd className="text-bronze">Included</dd></div>
            <div className={`flex justify-between border-t border-ink/20 pt-3 text-base font-bold`}><dt>Total</dt><dd aria-live="polite">{inr(total)}</dd></div>
          </dl>
          <p className="mt-3 text-xs leading-5 text-[#544a40]">Prices are demo estimates in INR. Final pricing is confirmed after your fitting consultation.</p>
          <div className="mt-5 grid gap-3">
            <button
              type="button"
              disabled={!lines.length}
              onClick={() => { setCheckedOut(true); clearCart(); window.scrollTo({ top: 0 }); }}
              className="inline-flex min-h-[49px] items-center justify-center gap-4 border border-ink bg-ink px-5 py-3 text-sm font-bold uppercase tracking-[.095em] text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:bg-transparent hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              Demo checkout <Arrow />
            </button>
            <Action href="#/appointment" variant="gold" className="!border-bronze !bg-transparent !text-bronze hover:!bg-bronze hover:!text-ivory">Book a fitting first</Action>
          </div>
          <p className="mt-3 text-center text-xs text-[#544a40]">No payment is processed. This is a demonstration checkout.</p>
        </aside>
      </section>
    </>
  );
}
