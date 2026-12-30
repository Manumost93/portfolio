interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}

export default function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-10">
      <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">
        <span aria-hidden="true" className="h-px w-8 bg-emerald-400/60" />
        {label}
      </p>
      <h2 className="text-metal text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl leading-relaxed text-slate-300">{description}</p>}
    </div>
  );
}
