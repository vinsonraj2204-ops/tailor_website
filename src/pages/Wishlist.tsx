import { useShop } from '@/store/shop';
import { productById } from '@/data/products';
import { inr } from '@/lib/format';
import PageIntro from '@/components/PageIntro';
import ProductCard from '@/components/ProductCard';
import { Action, Arrow, container, display, keyline, Label, Photo, Reveal } from '@/components/ui';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useShop();
  const items = wishlist.map(productById).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <PageIntro
        label="Your Edit"
        title="The wishlist" accent="edit."
        text="Pieces you have set aside — saved on this device for your next visit."
      />
      <section className={`${container} py-10 sm:py-16`}>
        {items.length === 0 ? (
          <div className="border border-ink/20 bg-[#eae2d5] px-6 py-16 text-center">
            <p className="font-display text-4xl">Nothing saved yet.</p>
            <p className="mt-2 text-sm text-[#544a40]">Tap the heart on any piece in the collection to keep it here.</p>
            <div className="mt-6"><Action href="#/collections" variant="ink">Explore the collection</Action></div>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-bronze">{items.length} saved {items.length === 1 ? 'piece' : 'pieces'} · stored locally on this device</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-5">
              {items.map((p, i) => (
                <Reveal key={p.id} delay={Math.min(i * 60, 300)} className="relative">
                  <ProductCard product={p} index={i} />
                  <button
                    type="button"
                    onClick={() => toggleWishlist(p.id)}
                    className="absolute top-1 right-1 z-10 grid size-10 place-items-center border border-ink/30 bg-ivory/90 text-xs font-bold backdrop-blur-sm transition-colors hover:bg-ink hover:text-ivory"
                    aria-label={`Remove ${p.name} from wishlist`}
                  >
                    ×
                  </button>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
