import { Award, Briefcase, Cpu, FolderGit2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { certifications } from './experience';
import { projects } from './projects';

export interface Stat {
  value: string;
  label: string;
  icon: LucideIcon;
  color: string;
}

export const stats: Stat[] = [
  {
    value: '1+',
    label: 'Año de experiencia técnica',
    icon: Briefcase,
    color: 'text-blue-400',
  },
  {
    value: String(projects.length),
    label: 'Proyectos desarrollados',
    icon: FolderGit2,
    color: 'text-emerald-400',
  },
  {
    value: '20+',
    label: 'Tecnologías trabajadas',
    icon: Cpu,
    color: 'text-amber-400',
  },
  {
    value: String(certifications.length),
    label: 'Certificaciones y bootcamps',
    icon: Award,
    color: 'text-blue-400',
  },
];
