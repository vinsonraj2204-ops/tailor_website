import { useEffect, useMemo, useState } from 'react';
import PageIntro from '@/components/PageIntro';
import ProductCard from '@/components/ProductCard';
import QuickView from '@/components/QuickView';
import { container, keyline } from '@/components/ui';
import { categories, products } from '@/data/products';
import type { Gender, Product } from '@/lib/types';

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'popular' | 'new';

const sorts: [Sort, string][] = [
  ['featured', 'Featured'],
  ['popular', 'Most popular'],
  ['new', 'New arrivals'],
  ['price-asc', 'Price: low to high'],
  ['price-desc', 'Price: high to low'],
];

export default function Collections({ params }: { params: URLSearchParams }) {
  const [gender, setGender] = useState<Gender | 'All'>('All');
  const [category, setCategory] = useState<string>(params.get('cat') || 'All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>((params.get('sort') as Sort) || 'featured');
  const [quick, setQuick] = useState<Product>();

  useEffect(() => {
    const cat = params.get('cat');
    if (cat && (categories as readonly string[]).includes(cat)) setCategory(cat);
    const s = params.get('sort') as Sort | null;
    if (s && sorts.some(([v]) => v === s)) setSort(s);
  }, [params]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        (gender === 'All' || p.gender === gender || p.gender === 'Unisex') &&
        (category === 'All' || p.category === category) &&
        (!q || `${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(q)),
    );
    switch (sort) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'popular': list = [...list].sort((a, b) => (b.popular ?? 0) - (a.popular ?? 0)); break;
      case 'new': list = [...list].sort((a, b) => Number(b.badge === 'New') - Number(a.badge === 'New')); break;
      default: list = [...list].sort((a, b) => Number(!!b.badge) - Number(!!a.badge) || (b.popular ?? 0) - (a.popular ?? 0));
    }
    return list;
  }, [gender, category, query, sort]);

  const pill = (active: boolean) =>
    `min-h-11 border px-4 text-sm transition-all duration-300 ${active ? 'border-ink bg-ink text-ivory' : 'border-ink/35 hover:border-ink'}`;

  return (
    <>
      <PageIntro
        label="The Collection"
        title="The signature" accent="edit."
        text={`${products.length} expressions of the house cut — each a starting point for a piece of your own.`}
      />
      <section className={`${container} py-9 sm:py-12`}>
        {/* Search + sort row */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <label className="relative min-w-56 flex-1 sm:max-w-xs">
            <span className="sr-only">Search the collection</span>
            <input
              type="search" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search suits, shirts, gowns…"
              className="min-h-11 w-full border border-ink/35 bg-transparent px-4 pr-10 text-sm placeholder:text-[#544a40]/70 focus:border-ink"
            />
            <svg viewBox="0 0 24 24" aria-hidden="true" className="absolute top-1/2 right-3 size-4 -translate-y-1/2 text-bronze" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </label>
          <label className="flex items-center gap-2 text-sm font-bold">
            <span className="text-bronze">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="min-h-11 border border-ink/35 bg-transparent px-3 text-sm">
              {sorts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
        </div>

        {/* Gender filter */}
        <div className="mb-4 flex flex-wrap gap-2" aria-label="Filter by gender">
          {(['All', 'Men', 'Women'] as const).map((g) => (
            <button key={g} aria-pressed={gender === g} onClick={() => setGender(g)} className={pill(gender === g)}>{g === 'All' ? 'Everyone' : g}</button>
          ))}
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 border-b border-ink/20 pb-5" aria-label="Filter by category">
          {['All', ...categories].map((c) => (
            <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)} className={pill(category === c)}>{c}</button>
          ))}
        </div>

        <p className="my-5 text-sm text-bronze" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
          {query && <> for “{query}”</>}
        </p>

        {filtered.length === 0 ? (
          <div className="border border-ink/20 bg-[#eae2d5] px-6 py-16 text-center">
            <p className="font-display text-3xl">Nothing matches — yet.</p>
            <p className="mt-2 text-sm text-[#544a40]">Try a different search, or tell us what you have in mind and we will cut it.</p>
            <a href="#/contact" className={`${keyline} mt-4 inline-flex min-h-11 items-center gap-3 border-b border-current text-bronze hover:text-ink`}>Request a consultation →</a>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} onQuickView={setQuick} />)}
          </div>
        )}
      </section>
      {quick && <QuickView product={quick} close={() => setQuick(undefined)} />}
    </>
  );
}
