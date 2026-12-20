import type { NotizText as Notiz } from '@/lib/notizen/typ';
import type { Locale } from '@/lib/i18n/config';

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
export function NotizBloecke({ bloecke, locale }: { bloecke: Notiz['bloecke']; locale: Locale }) {
  // Mehrere Codeblöcke brauchen verschiedene Namen (axe landmark-unique).
  const codeIdx = bloecke.flatMap((b, i) => (b.typ === 'code' ? [i] : []));
  const codeName = (i: number) => {
    const basis = locale === 'en' ? 'Code example' : 'Codebeispiel';
    return codeIdx.length > 1 ? `${basis} ${codeIdx.indexOf(i) + 1}` : basis;
  };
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
          <pre
            key={i}
            tabIndex={0}
            role="region"
            aria-label={codeName(i)}
          >
            <code>{b.code}</code>
          </pre>
        );
      })}
    </div>
  );
}
