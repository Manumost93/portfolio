import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
import * as m from 'framer-motion/m';
import { runCommand, SUGGESTIONS, type LineType, type TermLine } from '../data/terminal';
import { profile } from '../data/profile';

const BOOT_SEQUENCE: Array<{ delay: number; line: TermLine }> = [
  { delay: 300,  line: { type: 'normal',   text: 'Initializing system v2.4.1...' } },
  { delay: 700,  line: { type: 'normal',   text: 'Checking auth_token...' } },
  { delay: 1100, line: { type: 'error',    text: '[ERR] Authentication failed — 401 Unauthorized' } },
  { delay: 1500, line: { type: 'progress', text: 'Retrying connection...' } },
  { delay: 2500, line: { type: 'success',  text: '[OK] Access granted ✓' } },
  { delay: 2900, line: { type: 'data',     text: profile.name, label: 'name' } },
  { delay: 3150, line: { type: 'data',     text: 'React · TS · Node.js · .NET · SQL', label: 'stack' } },
  { delay: 3400, line: { type: 'data',     text: profile.title, label: 'role' } },
  { delay: 3700, line: { type: 'success',  text: 'Escribe «ayuda» o pulsa un comando.' } },
];

/** Líneas que se conservan, para que la salida no crezca sin límite. */
const MAX_LINES = 200;

const LINE_COLOR: Record<LineType, string> = {
  normal: 'text-slate-300',
  progress: 'text-slate-300',
  data: 'text-slate-100',
  error: 'text-red-400',
  success: 'text-emerald-400',
  input: 'text-white',
};

function Line({ line }: { line: TermLine }) {
  return (
    <div className="flex items-start gap-2">
      <span aria-hidden="true" className={`shrink-0 select-none ${line.type === 'input' ? 'text-emerald-400' : 'text-slate-500'}`}>
        {line.type === 'input' ? '$' : '>'}
      </span>
      <div className={`min-w-0 flex-1 break-words ${LINE_COLOR[line.type]}`}>
        {line.label && <span className="text-slate-400">{line.label} → </span>}
        {line.text}
        {line.type === 'progress' && (
          <div aria-hidden="true" className="mt-1.5 h-1 overflow-hidden rounded-full bg-slate-800">
            <m.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="h-full origin-left rounded-full bg-gradient-to-r from-slate-600 to-emerald-400"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Terminal() {
  const reducedMotion = useReducedMotion();
  const [bootCount, setBootCount] = useState(0);
  const [output, setOutput] = useState<TermLine[]>([]);
  const [cleared, setCleared] = useState(false);
  const [value, setValue] = useState('');
  const history = useRef<string[]>([]);
  const historyIndex = useRef(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const timers = BOOT_SEQUENCE.map(({ delay }, i) => setTimeout(() => setBootCount(i + 1), delay));
    return () => timers.forEach(clearTimeout);
  }, [reducedMotion]);

  const visibleBoot = reducedMotion ? BOOT_SEQUENCE.length : bootCount;
  const ready = visibleBoot === BOOT_SEQUENCE.length;

  // Mueve solo el interior de la terminal, nunca la página
  useEffect(() => {
    const el = screenRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [visibleBoot, output]);

  const execute = (raw: string) => {
    const command = raw.trim();
    if (!command) return;
    history.current = [...history.current.slice(-49), command];
    historyIndex.current = history.current.length;
    const result = runCommand(command);
    if (result === 'clear') {
      setCleared(true);
      setOutput([]);
    } else {
      setOutput((prev) => [...prev, { type: 'input' as const, text: command }, ...result].slice(-MAX_LINES));
    }
    setValue('');
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    execute(value);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    const next = historyIndex.current + (e.key === 'ArrowUp' ? -1 : 1);
    historyIndex.current = Math.min(Math.max(next, 0), history.current.length);
    setValue(history.current[historyIndex.current] ?? '');
  };

  return (
    <div className="card-metal overflow-hidden rounded-xl font-mono text-xs leading-relaxed">
      <div className="flex items-center gap-1.5 border-b border-white/8 bg-black/30 px-4 py-2.5">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
        <span className="ml-2 text-[11px] tracking-wider text-slate-400">manuel@portfolio: ~</span>
      </div>

      <div
        ref={screenRef}
        role="log"
        aria-label="Salida de la terminal"
        aria-live={ready ? 'polite' : 'off'}
        tabIndex={0}
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
        }}
        className="h-72 space-y-1.5 overflow-y-auto p-4 [scrollbar-color:#334155_transparent] [scrollbar-width:thin]"
      >
        {!cleared && BOOT_SEQUENCE.slice(0, visibleBoot).map(({ line }) => <Line key={line.text} line={line} />)}
        {output.map((line, i) => <Line key={i} line={line} />)}
      </div>

      <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-white/8 px-4">
        <label htmlFor="terminal-input" className="text-emerald-400">
          $<span className="sr-only"> Escribe un comando</span>
        </label>
        <input
          ref={inputRef}
          id="terminal-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="ayuda"
          maxLength={60}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="send"
          className="h-11 min-w-0 flex-1 bg-transparent text-base text-white caret-emerald-400 outline-none placeholder:text-slate-500 sm:text-xs"
        />
      </form>

      <div className="flex flex-wrap gap-1.5 border-t border-white/8 px-4 py-3">
        {SUGGESTIONS.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => execute(command)}
            className="rounded border border-white/12 px-2.5 py-1.5 text-slate-300 transition hover:border-emerald-400/50 hover:text-emerald-300"
          >
            {command}
          </button>
        ))}
      </div>
    </div>
  );
}
