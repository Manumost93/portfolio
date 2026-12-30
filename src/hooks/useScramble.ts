import { useEffect, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>/\\|';
const TOTAL_FRAMES = 22;

function scramble(target: string, revealed: number) {
  return [...target]
    .map((char, i) =>
      char === ' ' || i < revealed ? char : CHARS[Math.floor(Math.random() * CHARS.length)],
    )
    .join('');
}

/** Revela `target` letra a letra desde caracteres aleatorios. */
export function useScramble(target: string, enabled: boolean, delay = 250) {
  const [display, setDisplay] = useState(() => (enabled ? scramble(target, 0) : target));

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        frame++;
        setDisplay(scramble(target, Math.floor((frame / TOTAL_FRAMES) * target.length)));
        if (frame >= TOTAL_FRAMES) clearInterval(interval);
      }, 45);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [target, enabled, delay]);

  const text = enabled ? display : target;
  return { text, done: text === target };
}
