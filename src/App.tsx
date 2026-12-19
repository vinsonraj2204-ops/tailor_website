import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ShopProvider } from '@/store/shop';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Bespoke from '@/pages/Bespoke';
import Collections from '@/pages/Collections';
import ProductDetail from '@/pages/ProductDetail';
import Services from '@/pages/Services';
import Appointment from '@/pages/Appointment';
import Measurements from '@/pages/Measurements';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Wishlist from '@/pages/Wishlist';
import Cart from '@/pages/Cart';
import PageIntro from '@/components/PageIntro';
import { productById } from '@/data/products';

const titles: Record<string, string> = {
  bespoke: 'The Bespoke Experience',
  collections: 'Signature Collections',
  services: 'Tailoring Services',
  appointment: 'Private Appointment',
  measurements: 'Measurement Guide',
  about: 'The Atelier',
  contact: 'Contact',
  wishlist: 'Wishlist',
  cart: 'Your Bag',
};

function getRoute() {
  const hash = window.location.hash.slice(1);
  return hash.startsWith('/') ? hash : '/';
}

function NotFound() {
  return (
    <PageIntro label="The House" title="This page is not available." text="Use the main navigation to find your way back to the atelier." />
  );
}

export default function App() {
  const [route, setRoute] = useState(getRoute);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const handle = () => {
      if (window.location.hash === '#home-intro') return;
      const next = getRoute();
      setRoute((previous) => {
        if (previous !== next)
          requestAnimationFrame(() => {
            window.scrollTo({ top: 0, behavior: 'instant' });
            main.current?.focus({ preventScroll: true });
          });
        return next;
      });
    };
    window.addEventListener('hashchange', handle);
    return () => window.removeEventListener('hashchange', handle);
  }, []);

  const [path, query] = route.split('?');
  const [, page, id] = path.split('/');
  const p = productById(id);
  const params = new URLSearchParams(query || '');

  useEffect(() => {
    document.title = page
      ? `${p?.name || titles[page] || 'The Atelier'} | THREAD & FIT`
      : 'THREAD & FIT — The Art of Perfect Fit';
  }, [page, p]);

  const views: Record<string, ReactNode> = {
    '': <Home />,
    bespoke: <Bespoke />,
    collections: <Collections params={params} />,
    services: <Services id={page === 'services' ? id : undefined} />,
    product: p ? <ProductDetail key={id} product={p} /> : <Collections params={new URLSearchParams()} />,
    appointment: <Appointment params={params} />,
    measurements: <Measurements />,
    about: <About />,
    contact: <Contact />,
    wishlist: <Wishlist />,
    cart: <Cart />,
  };

  return (
    <ShopProvider>
      <a
        href="#main-content"
        onClick={(e) => { e.preventDefault(); main.current?.focus(); }}
        className="fixed top-2 left-2 z-50 -translate-y-[150%] bg-ivory px-4 py-3 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header key={route} home={!page} path={path} />
      <main ref={main} id="main-content" tabIndex={-1} className="focus:outline-none">
        <div key={route}>{views[page] ?? <NotFound />}</div>
      </main>
      <Footer />
    </ShopProvider>
  );
}
