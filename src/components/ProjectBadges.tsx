import type { Project } from '../data/projects';

const STATUS = {
  completado:      { label: 'Completado',    color: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/25' },
  'en-desarrollo': { label: 'En desarrollo', color: 'text-amber-300 bg-amber-400/10 border-amber-400/25' },
};

export default function ProjectBadges({ project }: { project: Project }) {
  const status = STATUS[project.status];
  return (
    <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
      <span className={`rounded-full border px-2 py-0.5 ${project.typeColor}`}>{project.type}</span>
      <span className={`rounded-full border px-2 py-0.5 ${status.color}`}>{status.label}</span>
    </div>
  );
}
