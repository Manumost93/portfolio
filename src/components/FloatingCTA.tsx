import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import { profile } from '../data/profile';

/** Acceso rápido a contacto. Se oculta en la portada y en Contacto, que ya tienen sus botones. */
export default function FloatingCTA() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setHidden(visible.size > 0);
    });
    ['hero', 'contact'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={`mailto:${profile.email}`}
      aria-label="¿Hablamos? Escríbeme un email"
      className={`fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-emerald-400/50 bg-[#04080e]/95 text-sm font-semibold text-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.18)] transition duration-300 hover:border-emerald-300 hover:text-emerald-200 sm:w-auto sm:px-5 ${
        hidden ? 'invisible translate-y-4 opacity-0' : ''
      }`}
    >
      <Mail size={16} aria-hidden="true" />
      <span className="hidden sm:inline">¿Hablamos?</span>
    </a>
  );
}
