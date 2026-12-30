/** Miniatura decorativa de cada proyecto; ocupa el alto de su contenedor. `large` añade detalle a la destacada. */
export default function ProjectMockup({ type, large = false }: { type: string; large?: boolean }) {
  if (type === 'Fullstack App') {
    return (
      <div className="h-full rounded-xl bg-[#080a0e] border border-slate-700/30 overflow-hidden p-3 flex flex-col gap-2">
        <div className="flex gap-1.5 items-center mb-1">
          <div className="w-2 h-2 rounded-full bg-blue-500/60" />
          <div className="h-1.5 w-20 bg-white/10 rounded" />
          <div className="ml-auto h-1.5 w-8 bg-blue-500/30 rounded" />
        </div>
        <div className="flex gap-2 flex-1">
          <div className="flex-1 bg-white/4 rounded-lg border border-white/6 p-2 space-y-1">
            {[70, 90, 55, 80].map((w, i) => <div key={i} className="h-1 bg-white/15 rounded" style={{ width: `${w}%` }} />)}
          </div>
          <div className="w-16 bg-white/4 rounded-lg border border-white/6 p-2 space-y-1.5">
            {['bg-emerald-500/40', 'bg-blue-500/40', 'bg-amber-500/40'].map((c, i) => <div key={i} className={`h-2 w-full rounded ${c}`} />)}
          </div>
        </div>
      </div>
    );
  }
  if (type === 'Facility Tech') {
    return (
      <div className="h-full rounded-xl bg-[#080a0e] border border-slate-700/30 overflow-hidden p-3 flex flex-col gap-2">
        <div className="flex justify-between items-center mb-1">
          <div className="h-1.5 w-24 bg-emerald-500/30 rounded" />
          <div className="h-5 w-12 bg-emerald-500/20 border border-emerald-500/30 rounded text-[9px] text-emerald-400 flex items-center justify-center font-mono">OPEN</div>
        </div>
        <div className="space-y-1.5">
          {[
            { color: 'bg-red-500/50', w: '85%', label: 'CRÍTICA' },
            { color: 'bg-amber-500/50', w: '65%', label: 'MEDIA' },
            { color: 'bg-blue-500/50', w: '45%', label: 'BAJA' },
          ].map((row, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${row.color}`} />
              <div className="flex-1 h-1.5 bg-white/8 rounded overflow-hidden">
                <div className={`h-full ${row.color} rounded`} style={{ width: row.w }} />
              </div>
              <span className="text-[8px] text-slate-500 font-mono w-8">{row.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (type === 'Smart Buildings') {
    return (
      <div className="h-full rounded-xl bg-[#080a0e] border border-slate-700/30 overflow-hidden p-3 flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <div className="h-1.5 w-16 bg-white/10 rounded" />
          <div className="ml-auto flex gap-1">
            {['bg-emerald-500/50', 'bg-emerald-500/50', 'bg-amber-500/50', 'bg-red-500/50'].map((c, i) => (
              <div key={i} className={`w-3 h-3 rounded ${c}`} />
            ))}
          </div>
        </div>
        <div className="flex gap-1.5 items-end h-12">
          {[40, 65, 50, 80, 55, 70, 45, 85].map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-blue-500/40 border-t border-blue-400/30" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="flex justify-between">
          {['22°C', '65%HR', '850W', 'OK'].map((v, i) => (
            <span key={i} className="text-[8px] font-mono text-slate-400">{v}</span>
          ))}
        </div>
      </div>
    );
  }
  if (type === 'Cybersecurity / Fullstack') {
    const small = large ? 'text-[11px]' : 'text-[8px]';
    return (
      <div className={`flex h-full flex-col overflow-hidden rounded-xl border border-cyan-500/20 bg-[#080a0e] font-mono ${large ? 'gap-4 p-5' : 'gap-2 p-3'}`}>
        <div className={`flex items-center gap-1.5 ${small}`}>
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
          <span className="mr-auto text-cyan-400">SOC · LIVE</span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/20 px-1.5 text-emerald-400">JWT</span>
          <span className="rounded border border-cyan-500/30 bg-cyan-500/20 px-1.5 text-cyan-400">ADMIN</span>
        </div>
        <div className="flex flex-1 flex-col justify-evenly">
          {[
            { color: 'bg-red-500/70', label: 'ALERT', msg: 'Brute force detected · /api/auth', w: '90%' },
            { color: 'bg-amber-500/70', label: 'WARN', msg: 'Rate limit triggered · 429', w: '65%' },
            { color: 'bg-cyan-500/60', label: 'INFO', msg: 'Header audit · score 78/100', w: '78%' },
          ].map((row) => (
            <div key={row.label}>
              {large && <p className="mb-1.5 truncate text-[11px] text-slate-400">{row.msg}</p>}
              <div className="flex items-center gap-2">
                <span className={`w-8 shrink-0 text-slate-400 ${small}`}>{row.label}</span>
                <div className="h-1 flex-1 overflow-hidden rounded bg-white/6">
                  <div className={`h-full rounded ${row.color}`} style={{ width: row.w }} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className={`flex gap-1.5 border-t border-slate-700/30 pt-2 text-slate-400 ${small}`}>
          {['bcrypt', 'Helmet', 'OWASP'].map((tag) => (
            <span key={tag} className="rounded border border-slate-700/40 bg-white/4 px-1.5">{tag}</span>
          ))}
        </div>
      </div>
    );
  }
  if (type === 'Salud & Reservas') {
    return (
      <div className="h-full rounded-xl bg-[#080a0e] border border-slate-700/30 overflow-hidden p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-rose-400/70" />
            <div className="h-1.5 w-20 bg-white/10 rounded" />
          </div>
          <div className="h-4 w-14 bg-rose-500/20 border border-rose-500/30 rounded text-[8px] text-rose-400 flex items-center justify-center font-mono">RESERVAR</div>
        </div>
        <div className="grid grid-cols-4 gap-1">
          {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom', '—'].map((d, i) => (
            <div key={i} className={`h-5 rounded text-[7px] font-mono flex items-center justify-center ${i < 5 ? 'bg-rose-500/20 border border-rose-500/20 text-rose-300' : 'bg-white/4 border border-slate-700/20 text-slate-600'}`}>
              {d}
            </div>
          ))}
        </div>
        <div className="flex gap-1.5 mt-auto">
          <div className="flex-1 h-2 bg-emerald-500/30 rounded border border-emerald-500/20" />
          <div className="flex-1 h-2 bg-rose-500/30 rounded border border-rose-500/20" />
          <div className="w-8 h-2 bg-white/8 rounded border border-slate-700/20" />
        </div>
      </div>
    );
  }
  if (type === 'App Portable') {
    return (
      <div className="h-full rounded-xl bg-[#080a0e] border border-slate-700/30 overflow-hidden p-3 flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-1">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-sm bg-orange-500/60" />
            <div className="w-2 h-2 rounded-sm bg-orange-400/40" />
          </div>
          <div className="h-1.5 w-16 bg-white/10 rounded" />
          <div className="ml-auto h-4 w-10 bg-orange-500/20 border border-orange-500/30 rounded text-[8px] text-orange-400 flex items-center justify-center font-mono">APP</div>
        </div>
        <div className="flex gap-2 flex-1">
          <div className="w-14 bg-white/4 rounded border border-slate-700/20 p-1.5 space-y-1">
            {['bg-orange-500/40', 'bg-white/15', 'bg-white/10', 'bg-white/8'].map((c, i) => (
              <div key={i} className={`h-1.5 w-full rounded ${c}`} />
            ))}
          </div>
          <div className="flex-1 bg-white/4 rounded border border-slate-700/20 p-1.5 space-y-1">
            {[80, 60, 90, 50].map((w, i) => (
              <div key={i} className="h-1.5 bg-white/12 rounded" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="h-full rounded-xl bg-[#080a0e] border border-slate-700/30 overflow-hidden p-3 flex flex-col gap-2">
      <div className="flex gap-2 mb-1">
        <div className="h-2 w-2 rounded-full bg-blue-500/50" />
        <div className="h-1.5 w-24 bg-white/10 rounded my-auto" />
      </div>
      <div className="grid grid-cols-3 gap-1.5 flex-1">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded bg-white/5 border border-slate-700/30" />
        ))}
      </div>
    </div>
  );
}
