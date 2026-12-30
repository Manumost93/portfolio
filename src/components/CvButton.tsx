import { Download } from 'lucide-react';
import { profile } from '../data/profile';

/** Se activa solo desde profile.cvEnabled. */
export default function CvButton() {
  if (!profile.cvEnabled) {
    return (
      <span className="btn-disabled" title="CV no disponible temporalmente">
        <Download size={15} aria-hidden="true" />
        Descargar CV
        <span className="sr-only"> (no disponible temporalmente)</span>
      </span>
    );
  }
  return (
    <a href={profile.cv} download className="btn-ghost">
      <Download size={15} aria-hidden="true" />
      Descargar CV
    </a>
  );
}
