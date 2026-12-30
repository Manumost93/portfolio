import { useEffect, useRef, useState } from 'react';

/** Cuenta de 0 a `end` la primera vez que el elemento entra en pantalla. */
export function useCounter(end: number, enabled: boolean, duration = 1400) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    let raf = 0;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(Math.max(now - start, 0) / duration, 1);
        setCount(Math.round((1 - (1 - progress) ** 3) * end));
        if (progress < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, enabled, duration]);

  return { count: enabled ? count : end, ref };
}
