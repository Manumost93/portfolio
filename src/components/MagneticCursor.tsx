import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, input, [data-hover]';

/** Punto que sigue al ratón y anillo con retardo. Solo con ratón y sin movimiento reducido. */
export default function MagneticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const supported =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!dot || !ring || !supported) return;

    const root = document.documentElement;
    const mouse = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let raf = 0;
    let started = false;

    const follow = () => {
      pos.x += (mouse.x - pos.x) * 0.16;
      pos.y += (mouse.y - pos.y) * 0.16;
      ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      const moving = Math.abs(mouse.x - pos.x) + Math.abs(mouse.y - pos.y) > 0.2;
      raf = moving ? requestAnimationFrame(follow) : 0;
    };

    const setVisible = (visible: boolean) => {
      dot.style.opacity = ring.style.opacity = visible ? '1' : '0';
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!started) {
        // El cursor del sistema solo se oculta cuando el nuestro ya se ve
        started = true;
        Object.assign(pos, mouse);
        root.classList.add('custom-cursor');
      }
      const target = e.target instanceof Element ? e.target : null;
      // <dialog> se pinta por encima de todo: ahí se usa el cursor normal
      setVisible(!target?.closest('dialog'));
      ring.dataset.hover = String(Boolean(target?.closest(INTERACTIVE)));
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      if (!raf) raf = requestAnimationFrame(follow);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    root.addEventListener('mouseleave', onLeave);
    return () => {
      root.classList.remove('custom-cursor');
      window.removeEventListener('mousemove', onMove);
      root.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
