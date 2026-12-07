import type { NotizText as Notiz } from '@/lib/notizen/typ';

/**
 * Fließtext einer Notiz mit Inline-Code: was in `Backticks` steht, wird zu
 * <code>. Mehr Auszeichnung gibt es bewusst nicht, die Notizen sind Klartext.
 */
export function MitCode({ text }: { text: string }) {
  const teile = text.split('`');
  // Kurze Stücke (Flags, Dateinamen) bleiben ganz: am Handy brach `--dport`
  // sonst am Bindestrich. Lange Pfade dürfen weiter umbrechen (overflow-wrap
  // in globals.css), sonst schneidet html{overflow-x:clip} sie ab.
  return (
    <>
      {teile.map((t, i) =>
        i % 2 === 1 ? (
          <code key={i} className={t.length <= 24 ? 'whitespace-nowrap' : undefined}>
            {t}
          </code>
        ) : (
          t
        ),
      )}
    </>
  );
}

/** Die Blöcke einer Notiz in der Reihenfolge der Datei, gesetzt mit `prose-editorial`. */
export function NotizBloecke({ bloecke }: { bloecke: Notiz['bloecke'] }) {
  return (
    <div className="prose-editorial">
      {bloecke.map((b, i) => {
        if (b.typ === 'titel') return <h2 key={i}>{b.text}</h2>;
        if (b.typ === 'absatz')
          return (
            <p key={i}>
              <MitCode text={b.text} />
            </p>
          );
        if (b.typ === 'liste')
          return (
            <ul key={i}>
              {b.punkte.map((p) => (
                <li key={p}>
                  <MitCode text={p} />
                </li>
              ))}
            </ul>
          );
        return (
          <pre key={i}>
            <code>{b.code}</code>
          </pre>
        );
      })}
    </div>
  );
}
