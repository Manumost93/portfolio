import * as m from 'framer-motion/m';
import { Check, Copy, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { useCopy } from '../hooks/useCopy';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import CvButton from './CvButton';
import SectionHeader from './SectionHeader';

const COPY_LABEL = { idle: 'Copiar email', copied: 'Copiado', error: 'No se pudo copiar' };

export default function Contact() {
  const { status, copy } = useCopy();

  return (
    <section id="contact" className="py-14">
      <SectionHeader
        label="Contacto"
        title="¿Hablamos?"
        description="Estoy disponible para oportunidades como desarrollador junior, frontend React, fullstack junior, soporte de aplicaciones, facility tech, BMS junior o posiciones donde pueda combinar software y experiencia técnica real."
      />

      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="card-metal rounded-2xl p-6 md:p-8"
      >
        <p className="mb-2 text-sm text-slate-400">Escríbeme directamente</p>
        <a
          href={`mailto:${profile.email}`}
          className="mb-6 inline-block break-all text-xl font-semibold text-white underline decoration-emerald-400/50 underline-offset-8 transition hover:decoration-emerald-400 sm:text-3xl"
        >
          {profile.email}
        </a>

        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            <Mail size={15} aria-hidden="true" />
            Enviar email
          </a>
          <button type="button" onClick={() => copy(profile.email)} className="btn-ghost">
            {status === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            <span aria-live="polite">{COPY_LABEL[status]}</span>
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <LinkedinIcon size={15} />
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <GithubIcon size={15} />
            GitHub
          </a>
          <CvButton />
        </div>
      </m.div>
    </section>
  );
}
