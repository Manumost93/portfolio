import { useEffect, useRef, useState } from 'react';
import { BarChart2, Briefcase, Compass, Cpu, FolderGit2, GraduationCap, Mail, Menu, Terminal, X } from 'lucide-react';
import { profile } from '../data/profile';

const navItems = [
  { id: 'hero',       label: 'Inicio',      icon: Terminal },
  { id: 'stats',      label: 'Resumen',     icon: BarChart2 },
  { id: 'projects',   label: 'Proyectos',   icon: FolderGit2 },
  { id: 'skills',     label: 'Stack',       icon: Cpu },
  { id: 'interests',  label: 'Intereses',   icon: Compass },
  { id: 'experience', label: 'Experiencia', icon: Briefcase },
  { id: 'education',  label: 'Formación',   icon: GraduationCap },
  { id: 'contact',    label: 'Contacto',    icon: Mail },
];

function useActiveSection() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

function NavLinks({ active, onNavigate }: { active: string; onNavigate?: () => void }) {
  return (
    <ul className="space-y-0.5">
      {navItems.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={onNavigate}
              aria-current={isActive ? 'location' : undefined}
              className={`relative flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition ${
                isActive
                  ? 'border-white/10 bg-white/6 text-white'
                  : 'border-transparent text-slate-400 hover:bg-white/4 hover:text-slate-200'
              }`}
            >
              {isActive && <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-r-full bg-emerald-400" />}
              <Icon size={15} aria-hidden="true" className={isActive ? 'text-emerald-400' : ''} />
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMobileOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <>
      {/* Móvil */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#06070b]/95 lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <a href="#hero" className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Manuel Honrado
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-slate-300 transition hover:text-white"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            aria-controls="menu-movil"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav
          id="menu-movil"
          aria-label="Secciones"
          hidden={!mobileOpen}
          className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-white/8 p-2"
        >
          <NavLinks active={active} onNavigate={() => setMobileOpen(false)} />
        </nav>
      </header>
      {mobileOpen && (
        <div aria-hidden="true" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />
      )}

      {/* Escritorio */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-60 flex-col overflow-y-auto border-r border-white/8 bg-[#05060a]/95 py-8 lg:flex">
        <div className="mx-6 mb-6 border-b border-white/8 pb-6">
          <p className="text-sm font-semibold text-slate-100">{profile.name}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">{profile.subtitle}</p>
        </div>

        <nav aria-label="Secciones" className="flex-1 px-3">
          <NavLinks active={active} />
        </nav>

        {profile.available && (
          <div className="mx-6 mt-6 rounded-lg border border-white/8 bg-white/4 px-3 py-3">
            <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-slate-400">status</p>
            <p className="font-mono text-xs leading-relaxed text-emerald-400">
              available_for_<br />opportunities
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
