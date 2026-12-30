import { type ReactNode, useEffect, useRef } from 'react';
import background from '../assets/bg-baroque.webp';
import backgroundSmall from '../assets/bg-baroque-sm.webp';
import Sidebar from './Sidebar';
import ScrollProgress from './ScrollProgress';
import MagneticCursor from './MagneticCursor';

const STRENGTH = 14;
const EASE = 0.055;

/** Desplaza el fondo siguiendo al ratón; se detiene cuando ya no hay movimiento. */
function useParallax() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;

    const tick = () => {
      current.x += (target.x - current.x) * EASE;
      current.y += (target.y - current.y) * EASE;
      if (ref.current) ref.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      const moving = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.05;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: MouseEvent) => {
      target.x = -(e.clientX / window.innerWidth - 0.5) * 2 * STRENGTH;
      target.y = -(e.clientY / window.innerHeight - 0.5) * 2 * STRENGTH;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
}

export default function Layout({ children }: { children: ReactNode }) {
  const bgRef = useParallax();

  return (
    <div className="relative min-h-screen">
      <a
        href="#contenido"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-steel-950 focus:translate-y-0"
      >
        Saltar al contenido
      </a>

      {/* Fresco barroco con parallax */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div ref={bgRef} className="absolute -inset-6">
          <picture>
            <source media="(max-width: 768px)" srcSet={backgroundSmall} />
            <img src={background} alt="" fetchPriority="high" className="h-full w-full object-cover" />
          </picture>
        </div>
        <div className="absolute inset-0 bg-[#06070b]/75" />
      </div>

      <MagneticCursor />
      <ScrollProgress />
      <Sidebar />
      <main id="contenido" tabIndex={-1} className="relative z-10 pt-14 outline-none lg:ml-60 lg:pt-0">
        <div className="mx-auto max-w-5xl px-4 py-8 md:px-8 lg:px-12 lg:py-12">{children}</div>
      </main>
    </div>
  );
}
