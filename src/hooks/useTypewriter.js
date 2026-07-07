import { useEffect, useState } from 'react';

export function useTypewriter(phrases, prefersReducedMotion) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(phrases[0]?.length || 0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setPhraseIndex(0);
    setCharIndex(prefersReducedMotion ? phrases[0]?.length || 0 : 0);
    setIsDeleting(false);
  }, [phrases, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || phrases.length === 0) {
      return undefined;
    }

    const phrase = phrases[phraseIndex];
    const hasTypedPhrase = !isDeleting && charIndex === phrase.length;
    const hasDeletedPhrase = isDeleting && charIndex === 0;
    const delay = hasTypedPhrase ? 1300 : isDeleting ? 48 : 90;

    const timeoutId = window.setTimeout(() => {
      if (hasTypedPhrase) {
        setIsDeleting(true);
        return;
      }

      if (hasDeletedPhrase) {
        setIsDeleting(false);
        setPhraseIndex((current) => (current + 1) % phrases.length);
        return;
      }

      setCharIndex((current) => current + (isDeleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [charIndex, isDeleting, phraseIndex, phrases, prefersReducedMotion]);

  if (phrases.length === 0) {
    return '';
  }

  return phrases[phraseIndex].slice(0, charIndex);
}
