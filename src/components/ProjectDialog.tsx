import { useEffect, useRef } from 'react';
import { Check, ExternalLink, X } from 'lucide-react';
import type { Project } from '../data/projects';
import { GithubIcon } from './BrandIcons';
import ProjectBadges from './ProjectBadges';
import ProjectMockup from './ProjectMockup';

interface ProjectDialogProps {
  project: Project;
  onClose: () => void;
}

/** Ficha completa del proyecto. <dialog> gestiona Escape y retiene el foco mientras está abierta. */
export default function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = '';
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="project-dialog m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-white/16 bg-steel-900 p-0 text-slate-200"
    >
      <div className="p-5 sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3 id="project-dialog-title" className="text-2xl font-semibold leading-tight text-white">{project.name}</h3>
            <ProjectBadges project={project} />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/8 hover:text-white"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div aria-hidden="true" className="mb-5 h-28"><ProjectMockup type={project.type} /></div>
        <p className="mb-6 leading-relaxed text-slate-300">{project.description}</p>

        <h4 className="mb-3 text-sm font-semibold text-white">Lo más destacado</h4>
        <ul className="mb-6 space-y-2 text-sm text-slate-300">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2.5">
              <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-400" />
              {highlight}
            </li>
          ))}
        </ul>

        <h4 className="mb-3 text-sm font-semibold text-white">Tecnologías</h4>
        <ul className="mb-7 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => <li key={tech} className="tag">{tech}</li>)}
        </ul>

        <div className="flex flex-wrap items-center gap-3">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <ExternalLink size={15} aria-hidden="true" />
              Ver demo
            </a>
          )}
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <GithubIcon size={15} />
            Ver código
          </a>
          {!project.demoUrl && <p className="text-sm text-slate-400">Demo no disponible</p>}
        </div>
      </div>
    </dialog>
  );
}
