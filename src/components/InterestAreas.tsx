import * as m from 'framer-motion/m';
import { Monitor, Settings, Building2, Wrench, Shield } from 'lucide-react';
import { interestAreas } from '../data/skills';
import SectionHeader from './SectionHeader';
import GlowCard from './GlowCard';

const iconMap: Record<string, React.ElementType> = {
  Monitor, Settings, Building2, Wrench, Shield,
};

export default function InterestAreas() {
  return (
    <section id="interests" className="py-14">
      <SectionHeader
        label="Intereses"
        title="Áreas de enfoque profesional"
        description="Sectores y dominios donde quiero aplicar y desarrollar mis habilidades técnicas."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {interestAreas.map((area, i) => {
          const Icon = iconMap[area.icon];
          return (
            <m.div
              key={area.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={i < 2 ? 'lg:col-span-3' : i === interestAreas.length - 1 ? 'sm:col-span-2' : 'lg:col-span-2'}
            >
              <GlowCard
                className="card-metal rounded-2xl p-5 h-full transition-all"
                glowColor={area.glowRgb ?? '148,163,184'}
              >
                <div className={`inline-flex p-2.5 rounded-xl border mb-4 ${area.color}`}>
                  <Icon size={18} aria-hidden="true" />
                </div>
                <h3 className="text-slate-200 font-semibold text-base mb-2">{area.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{area.description}</p>
              </GlowCard>
            </m.div>
          );
        })}
      </div>
    </section>
  );
}
