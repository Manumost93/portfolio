import { useReducedMotion } from 'framer-motion';
import { stats, type Stat } from '../data/stats';
import { useCounter } from '../hooks/useCounter';
import GlowCard from './GlowCard';

function StatCard({ value, label, icon: Icon, color }: Stat) {
  const digits = value.match(/^\d+/)?.[0] ?? '0';
  const suffix = value.slice(digits.length);
  const { count, ref } = useCounter(Number(digits), !useReducedMotion());

  return (
    <div ref={ref}>
      <GlowCard className="card-metal h-full rounded-2xl p-5">
        <Icon size={20} aria-hidden="true" className={`${color} mb-3`} />
        <p className="mb-1 text-3xl font-bold tabular-nums text-slate-100">
          <span className="sr-only">{value}</span>
          <span aria-hidden="true">{count}{suffix}</span>
        </p>
        <p className="text-sm leading-snug text-slate-300">{label}</p>
      </GlowCard>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" aria-label="Resumen" className="py-12">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
      </div>
    </section>
  );
}
