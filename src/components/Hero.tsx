import { useReducedMotion } from 'framer-motion';
import * as m from 'framer-motion/m';
import { ChevronRight, Mail } from 'lucide-react';
import avatar from '../assets/avatar.webp';
import { profile } from '../data/profile';
import { useScramble } from '../hooks/useScramble';
import { useTypewriter } from '../hooks/useTypewriter';
import CvButton from './CvButton';
import Terminal from './Terminal';

const roles = [
  profile.title,
  'React + TypeScript Developer',
  'Facility Tech · BMS · Dashboards',
  '.NET · SQL · APIs REST',
  'Herramientas internas útiles',
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

function Name({ animated }: { animated: boolean }) {
  const { text, done } = useScramble(profile.name, animated);
  const [first, middle, last] = text.split(' ');

  return (
    <h1 className="mb-4 text-[2.6rem] font-bold leading-[1.05] tracking-tight text-slate-100 sm:text-6xl xl:text-7xl">
      <span className="sr-only">{profile.name}</span>
      <span aria-hidden="true">
        {first} <span className={done ? 'text-metal' : ''}>{middle}</span> {last}
      </span>
    </h1>
  );
}

export default function Hero() {
  const animated = !useReducedMotion();
  const typed = useTypewriter(roles, animated);

  return (
    <section id="hero" className="flex min-h-[calc(100svh-7rem)] flex-col justify-center gap-10 py-6 lg:py-8">
      <div className="flex flex-col gap-8 lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-12">
        <m.div {...fadeUp(0.1)} className="relative shrink-0 self-start lg:self-center">
          <img
            src={avatar}
            alt={`Retrato de ${profile.name}`}
            width={240}
            height={240}
            className="h-28 w-28 rounded-full border border-white/20 object-cover object-top shadow-[0_0_48px_rgba(0,0,0,0.6)] lg:h-52 lg:w-52 xl:h-60 xl:w-60"
          />
          {profile.available && (
            <span aria-hidden="true" className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-4 border-[#06070b] bg-emerald-400 lg:bottom-4 lg:right-4 lg:h-6 lg:w-6" />
          )}
        </m.div>

        <div className="min-w-0">
          {profile.available && (
            <m.p
              {...fadeUp()}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/40 bg-emerald-950/60 px-4 py-2 text-sm font-medium text-emerald-300"
            >
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availabilityLabel}
            </m.p>
          )}

          <m.div {...fadeUp(0.1)}>
            <p className="mb-2 font-mono text-slate-300">Hola, soy</p>
            <Name animated={animated} />
            <p className="mb-5 flex min-h-8 items-center font-mono text-base text-emerald-300 sm:text-xl">
              <span className="sr-only">{profile.title}</span>
              <span aria-hidden="true">
                {typed}
                {animated && <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-emerald-300 align-middle" />}
              </span>
            </p>
          </m.div>

          <m.p {...fadeUp(0.2)} className="mb-7 max-w-xl leading-relaxed text-slate-200">
            {profile.bio}
          </m.p>

          <m.div {...fadeUp(0.3)} className="flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              Ver proyectos
              <ChevronRight size={15} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail size={15} aria-hidden="true" />
              Contactar conmigo
            </a>
            <CvButton />
          </m.div>
        </div>
      </div>

      <m.div {...fadeUp(0.4)}>
        <Terminal />
      </m.div>
    </section>
  );
}
