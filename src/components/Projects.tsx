import { useState, type MouseEvent, type ReactNode } from 'react';
import * as m from 'framer-motion/m';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { projectFilters, projects, type Project, type ProjectCategory } from '../data/projects';
import { GithubIcon } from './BrandIcons';
import GlowCard from './GlowCard';
import ProjectBadges from './ProjectBadges';
import ProjectDialog from './ProjectDialog';
import ProjectMockup from './ProjectMockup';
import SectionHeader from './SectionHeader';

const canTilt = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');

/** Inclina la tarjeta hacia el ratón. Escribe en el DOM para no renderizar en cada movimiento. */
function TiltCard({ children, maxDegrees }: { children: ReactNode; maxDegrees: number }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canTilt.matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform =
      `perspective(900px) rotateX(${-y * maxDegrees}deg) rotateY(${x * maxDegrees}deg)`;
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={(e) => { e.currentTarget.style.transform = ''; }}
      className="h-full transition-transform duration-200 ease-out"
    >
      {children}
    </div>
  );
}

interface ProjectCardProps {
  project: Project;
  featured: boolean;
  onOpen: () => void;
}

function ProjectCard({ project, featured, onOpen }: ProjectCardProps) {
  const iconLink = 'flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 transition';

  return (
    <TiltCard maxDegrees={featured ? 3 : 7}>
      <GlowCard className="card-metal h-full rounded-2xl p-5" glowColor={project.glowRgb}>
        <div className={`flex h-full flex-col gap-5 ${featured ? 'md:flex-row md:gap-7' : ''}`}>
          <div aria-hidden="true" className={`shrink-0 ${featured ? 'h-64 md:h-auto md:w-[42%]' : 'h-32'}`}>
            <ProjectMockup type={project.type} large={featured} />
          </div>

          <div className="flex flex-1 flex-col">
            <h3 className={`font-semibold leading-tight text-white ${featured ? 'text-2xl' : 'text-lg'}`}>{project.name}</h3>
            <ProjectBadges project={project} />
            <p className="mb-4 mt-4 text-sm leading-relaxed text-slate-300">{project.description}</p>
            <ul className="mb-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => <li key={tech} className="tag">{tech}</li>)}
            </ul>

            <div className="mt-auto flex items-center gap-2">
              <button
                type="button"
                onClick={onOpen}
                aria-label={`Ver detalles de ${project.name}`}
                className="mr-auto inline-flex min-h-10 items-center gap-1 text-sm font-medium text-emerald-300 transition hover:text-emerald-200"
              >
                Ver detalles
                <ChevronRight size={15} aria-hidden="true" />
              </button>
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver demo de ${project.name}`}
                  title="Ver demo"
                  className={`${iconLink} text-slate-300 hover:border-white/30 hover:text-white`}
                >
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              ) : (
                <span title="Demo no disponible" className={`${iconLink} cursor-not-allowed text-slate-600`}>
                  <ExternalLink size={16} aria-hidden="true" />
                  <span className="sr-only">Demo no disponible</span>
                </span>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver código de ${project.name} en GitHub`}
                title="Ver código"
                className={`${iconLink} text-slate-300 hover:border-white/30 hover:text-white`}
              >
                <GithubIcon size={16} />
              </a>
            </div>
          </div>
        </div>
      </GlowCard>
    </TiltCard>
  );
}

const filters: { id: ProjectCategory | 'all'; label: string }[] = [{ id: 'all', label: 'Todos' }, ...projectFilters];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');
  const [selected, setSelected] = useState<Project | null>(null);

  const matching = (id: ProjectCategory | 'all') =>
    id === 'all' ? projects : projects.filter((p) => p.categories.includes(id));
  const visible = matching(filter);
  // Con un número impar, el primero ocupa toda la fila y no queda un hueco al final
  const hasFeatured = visible.length % 2 === 1;

  return (
    <section id="projects" className="py-14">
      <SectionHeader
        label="Proyectos"
        title="Trabajo destacado"
        description="Proyectos que muestran mis capacidades técnicas y la conexión entre software y entornos operativos reales."
      />

      <div role="group" aria-label="Filtrar proyectos" className="mb-6 flex flex-wrap gap-2">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={`min-h-10 rounded-full border px-4 text-sm transition ${
              filter === id
                ? 'border-slate-200 bg-slate-200 font-medium text-steel-950'
                : 'border-white/16 bg-steel-950/70 text-slate-300 hover:border-white/40 hover:text-white'
            }`}
          >
            {label} <span className="tabular-nums opacity-70">{matching(id).length}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((project, i) => (
          <m.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (i % 2) * 0.07 }}
            className={i === 0 && hasFeatured ? 'md:col-span-2' : ''}
          >
            <ProjectCard project={project} featured={i === 0 && hasFeatured} onOpen={() => setSelected(project)} />
          </m.div>
        ))}
      </div>

      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
