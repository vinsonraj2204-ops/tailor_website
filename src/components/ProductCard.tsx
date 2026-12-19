import type { Product } from '@/lib/types';
import { inr } from '@/lib/format';
import { useShop } from '@/store/shop';
import { Arrow, HeartIcon, keyline, Photo } from './ui';

export default function ProductCard({
  product, index = 0, onQuickView,
}: {
  product: Product; index?: number; onQuickView?: (p: Product) => void;
}) {
  const { inWishlist, toggleWishlist, addToCart } = useShop();
  const saved = inWishlist(product.id);
  return (
    <article className="group/card flex h-full flex-col">
      <a href={`#/product/${product.id}`} className="relative block">
        <Photo src={product.img} alt={product.name} className="aspect-[.9]" />
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {product.badge && (
            <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.18em] ${product.badge === 'New' ? 'bg-gold text-ink' : product.badge === 'Limited' ? 'bg-[#5e2430] text-ivory' : 'bg-ink/80 text-ivory backdrop-blur-sm'}`}>
              {product.badge}
            </span>
          )}
        </div>
        <button
          type="button"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
          className={`absolute top-3 right-3 grid size-10 place-items-center rounded-full border backdrop-blur-sm transition-all duration-300 ${saved ? 'border-gold bg-gold text-ink' : 'border-ivory/50 bg-ink/30 text-ivory opacity-0 hover:bg-ivory hover:text-ink group-hover/card:opacity-100 focus-visible:opacity-100 max-sm:opacity-100'}`}
        >
          <HeartIcon className="size-4" filled={saved} />
        </button>
      </a>
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-sm font-bold text-bronze">
          {String(index + 1).padStart(2, '0')} / {product.gender} · {product.category}
        </p>
        <h3 className="mt-1">
          <a href={`#/product/${product.id}`} className="group/name flex min-h-11 items-center justify-between gap-1 font-display text-2xl leading-none transition-colors hover:text-bronze md:text-3xl">
            {product.name}
            <Arrow />
          </a>
        </h3>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 pt-2">
          <p className="text-sm">
            {product.compareAt && <span className="mr-2 text-muted line-through">{inr(product.compareAt)}</span>}
            <span className="font-semibold">{inr(product.price)}</span>
          </p>
          <div className="flex items-center gap-3">
            {onQuickView && (
              <button
                type="button"
                onClick={() => onQuickView(product)}
                className={`${keyline} min-h-11 text-bronze underline decoration-bronze/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink`}
              >
                Quick view
              </button>
            )}
            <button
              type="button"
              onClick={() => addToCart({ productId: product.id, unitPrice: product.price, summary: 'As pictured — customise on product page' })}
              className={`${keyline} min-h-11 border border-ink/35 px-3 transition-all duration-300 hover:border-ink hover:bg-ink hover:text-ivory`}
            >
              Add to bag
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
