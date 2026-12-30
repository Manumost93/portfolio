import { useEffect, useState } from 'react';

/** Escribe y borra `words` en bucle. Si `enabled` es false, muestra la primera fija. */
export function useTypewriter(words: string[], enabled: boolean, typingMs = 70, deletingMs = 35, pauseMs = 2200) {
  const [state, setState] = useState({ word: 0, length: 0, deleting: false });

  useEffect(() => {
    if (!enabled) return;
    const { word, length, deleting } = state;
    const full = length === words[word].length;
    const delay = deleting ? deletingMs : full ? pauseMs : typingMs;

    const timeout = setTimeout(() => {
      if (!deleting) {
        setState(full ? { word, length, deleting: true } : { word, length: length + 1, deleting });
      } else if (length > 0) {
        setState({ word, length: length - 1, deleting });
      } else {
        setState({ word: (word + 1) % words.length, length: 0, deleting: false });
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [state, words, enabled, typingMs, deletingMs, pauseMs]);

  return enabled ? words[state.word].slice(0, state.length) : words[0];
}
