'use client';

import { useEffect, useState } from 'react';

export function Eigenmessung({ beschriftung }: { beschriftung: string }) {
  const [ms, setMs] = useState<number | null>(null);

  useEffect(() => {
    let abgebrochen = false;

    async function messen() {
      const zeiten: number[] = [];
      try {
        for (let i = 0; i < 3; i++) {
          const t0 = performance.now();
          // `cache: 'no-store'` ist der Punkt: aus dem Cache beantwortet waere
          // die Zahl 0 und wuerde etwas messen, das nie stattgefunden hat.
          const antwort = await fetch('/api/health', { cache: 'no-store' });
          if (!antwort.ok) return;
          await antwort.text();
          zeiten.push(performance.now() - t0);
          if (abgebrochen) return;
          await new Promise((r) => setTimeout(r, 120));
        }
      } catch {
        return; // Stille, siehe Kopf: kein Fehlerbild.
      }
      if (abgebrochen || zeiten.length < 3) return;
      const ohneErsten = zeiten.slice(1);
      const mittel = ohneErsten.reduce((a, b) => a + b, 0) / ohneErsten.length;
      setMs(Math.round(mittel));
    }

    // Erst messen, wenn die Seite fertig geladen ist. Waehrend des Ladens
    // konkurriert die Messung mit dem Rest und misst dann vor allem sich selbst.
    const start = window.setTimeout(messen, 600);
    return () => {
      abgebrochen = true;
      window.clearTimeout(start);
    };
  }, []);

  if (ms === null) return null;

  return (
    <span className="eigenmessung" title={beschriftung}>
      <span aria-hidden>{beschriftung} </span>
      <span className="tabular-nums text-term">{ms} ms</span>
      <span className="sr-only">
        {' '}
        {beschriftung}: {ms} Millisekunden, gemessen in diesem Browser.
      </span>
    </span>
  );
}
