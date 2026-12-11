/**
 * Link für alle öffentlichen Seiten, ohne Vorabladen.
 *
 * `next/link` lädt im App Router die Daten jeder Zielseite, sobald der Link im
 * Bild ist. Auf der Werkliste waren das rund 30 Detailseiten, über 1 MB je
 * Aufruf am Handy, und die Notizseite holte nebenbei die ganze Startseite.
 * Gemessen am 2026-12-09 (Lighthouse mobil, Export alt gegen neu, gzip):
 * Startseite 699 auf 341 KiB, Werkliste 1062 auf 386 KiB, Notiz 505 auf 297 KiB.
 * Ein Klick lädt die Zielseite jetzt erst beim Klick, als Export ist das eine
 * kleine Datei vom selben Server.
 *
 * Wer `next/link` direkt einbindet, bekommt das Vorabladen zurück; ESLint
 * verbietet den Import außerhalb dieser Datei und der Verwaltung.
 */
import Link from 'next/link';
import type { ComponentProps } from 'react';

export default function SeitenLink(props: ComponentProps<typeof Link>) {
  return <Link prefetch={false} {...props} />;
}
