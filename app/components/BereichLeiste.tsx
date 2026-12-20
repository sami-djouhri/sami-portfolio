'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Sprungleiste über „Was es kann“ auf den Detailseiten.
 *
 * Klebt unter der Kopfzeile, solange die Bereiche im Blick sind, und markiert den
 * Bereich, der gerade oben steht. Am Handy war „Was es kann“ eine lange Textwand,
 * die Leiste stand nur ganz oben. Ohne JavaScript bleibt sie eine gewöhnliche
 * Linkleiste, nur ohne Markierung.
 */
export function BereichLeiste({ titel, label }: { titel: string[]; label: string }) {
  const [aktiv, setAktiv] = useState(0);
  const leiste = useRef<HTMLElement>(null);

  useEffect(() => {
    const ziele = titel
      .map((_, i) => document.getElementById(`bereich-${i + 1}`))
      .filter((e): e is HTMLElement => e !== null);
    if (ziele.length === 0) return;
    // Aktiv ist der letzte Bereich, dessen Oberkante die Linie bei 35 % der Höhe passiert hat.
    const neu = () => {
      const linie = window.innerHeight * 0.35;
      let i = 0;
      ziele.forEach((z, j) => {
        if (z.getBoundingClientRect().top <= linie) i = j;
      });
      setAktiv(i);
    };
    // Scroll-Lauscher mit rAF-Drossel statt IntersectionObserver: der feuerte beim
    // sanften Scrollen nach einem Ankersprung nicht mehr und liess die Markierung stehen.
    let rahmen = 0;
    const beimScrollen = () => {
      if (rahmen) return;
      rahmen = requestAnimationFrame(() => {
        rahmen = 0;
        neu();
      });
    };
    window.addEventListener('scroll', beimScrollen, { passive: true });
    window.addEventListener('resize', beimScrollen);
    neu();
    return () => {
      window.removeEventListener('scroll', beimScrollen);
      window.removeEventListener('resize', beimScrollen);
      cancelAnimationFrame(rahmen);
    };
  }, [titel]);

  // Den aktiven Chip in der waagerechten Leiste ins Bild holen (nur die Leiste scrollt).
  useEffect(() => {
    const l = leiste.current;
    const chip = l?.querySelector<HTMLElement>(`[data-index="${aktiv}"]`);
    if (!l || !chip) return;
    const ziel = chip.offsetLeft - (l.clientWidth - chip.offsetWidth) / 2;
    l.scrollTo({ left: ziel, behavior: 'smooth' });
  }, [aktiv]);

  return (
    <nav
      ref={leiste}
      aria-label={label}
      className="sticky top-[3.6rem] z-10 -mx-6 mb-6 flex gap-2 overflow-x-auto border-b border-border/60 bg-bg/85 px-6 py-2.5 backdrop-blur-sm [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:rounded-xl sm:border sm:px-3"
    >
      {titel.map((t, i) => (
        <a
          key={t}
          href={`#bereich-${i + 1}`}
          data-index={i}
          aria-current={i === aktiv ? 'true' : undefined}
          className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-[0.8rem] transition-colors hover:border-border-strong hover:text-accent ${
            i === aktiv ? 'border-accent/60 text-accent' : 'border-border text-muted'
          }`}
        >
          {t}
        </a>
      ))}
    </nav>
  );
}
