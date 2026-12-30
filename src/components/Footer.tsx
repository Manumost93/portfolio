import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-xs text-slate-400 sm:flex-row">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p>Hecho con React, TypeScript y Tailwind CSS</p>
      <div className="flex items-center gap-4">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">LinkedIn</a>
        <a href="#hero" className="transition hover:text-white">Volver arriba</a>
      </div>
    </footer>
  );
}
