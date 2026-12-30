import { experience } from './experience';
import { profile } from './profile';
import { projects } from './projects';
import { techCategories } from './skills';

export type LineType = 'normal' | 'error' | 'success' | 'data' | 'progress' | 'input';

export interface TermLine {
  type: LineType;
  text: string;
  label?: string;
}

/** Comandos que se muestran como botones bajo la terminal. */
export const SUGGESTIONS = ['ayuda', 'proyectos', 'stack', 'experiencia', 'contacto'];

const commands: Record<string, { help: string; run: () => TermLine[] }> = {
  'sobre-mi': {
    help: 'quién soy',
    run: () => [{ type: 'normal', text: profile.bio }],
  },
  proyectos: {
    help: 'lista de proyectos',
    run: () => projects.map((p) => ({ type: 'data', label: p.name, text: p.type })),
  },
  stack: {
    help: 'tecnologías por área',
    run: () => techCategories.map((c) => ({ type: 'data', label: c.name, text: c.items.join(', ') })),
  },
  experiencia: {
    help: 'trayectoria',
    run: () =>
      experience.map((e) => ({
        type: 'data',
        label: e.period,
        text: e.company ? `${e.title}, ${e.company}` : e.title,
      })),
  },
  contacto: {
    help: 'cómo escribirme',
    run: () => [
      { type: 'data', label: 'email', text: profile.email },
      { type: 'data', label: 'linkedin', text: profile.linkedin.replace('https://www.', '') },
      { type: 'data', label: 'github', text: profile.github.replace('https://', '') },
    ],
  },
  cv: {
    help: 'currículum',
    run: () => [
      profile.cvEnabled
        ? { type: 'success', text: 'Puedes descargarlo con el botón «Descargar CV».' }
        : { type: 'normal', text: 'CV no disponible temporalmente. Escríbeme y te lo envío.' },
    ],
  },
  sudo: {
    help: '',
    run: () => [{ type: 'error', text: '[ERR] Permiso denegado. Buen intento :)' }],
  },
};

const aliases: Record<string, string> = {
  help: 'ayuda',
  '?': 'ayuda',
  whoami: 'sobre-mi',
  ls: 'proyectos',
  clear: 'limpiar',
  cls: 'limpiar',
  contact: 'contacto',
  projects: 'proyectos',
};

/** Ejecuta un comando de la terminal. Devuelve las líneas de salida, o 'clear' para vaciarla. */
export function runCommand(input: string): TermLine[] | 'clear' {
  const word = input.toLowerCase().split(/\s+/)[0];
  const name = Object.hasOwn(aliases, word) ? aliases[word] : word;

  if (name === 'limpiar') return 'clear';
  if (name === 'ayuda') {
    return [
      ...Object.entries(commands)
        .filter(([, command]) => command.help)
        .map(([label, command]): TermLine => ({ type: 'data', label, text: command.help })),
      { type: 'data', label: 'limpiar', text: 'vacía la pantalla' },
    ];
  }
  if (Object.hasOwn(commands, name)) return commands[name].run();
  return [{ type: 'error', text: `Comando no encontrado: ${word}. Prueba con «ayuda».` }];
}
