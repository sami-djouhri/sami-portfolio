import { istBewerbung } from '@/lib/modus';

// Kanonische Site-URL, einzige Quelle für die öffentliche Domain.
// Domain-Wechsel: nur hier ändern.
export const SITE_URL = 'https://djouhri.de';
export const SITE_HOST = 'djouhri.de'; // für Anzeige-Texte / OG-Spans

export const CV_FREIGEGEBEN = false;

/**
 * Der wirksame Zustand: freigegeben UND im Bewerbungsmodus.
 *
 * Zwei Schalter, weil es zwei verschiedene Gründe sind, den Lebenslauf
 * wegzulassen. `CV_FREIGEGEBEN` ist das Urteil über den Text selbst (ist er
 * soweit, dass er draußen stehen kann). Der Modus ist die Frage, ob diese Seite
 * überhaupt um eine Stelle wirbt. Ein Schaufenster zeigt keinen Lebenslauf,
 * auch wenn der Text in Ordnung ist, und das soll nicht davon abhängen, dass
 * jemand beim Moduswechsel an eine zweite Zeile denkt.
 *
 * Alle Verwender lesen weiterhin `CV_OEFFENTLICH` und brauchen den Modus nicht
 * zu kennen.
 */
export const CV_OEFFENTLICH = CV_FREIGEGEBEN && istBewerbung;

export const PORTFOLIO_REPO_URL = 'https://github.com/sami-djouhri/sami-portfolio';

export type SocialLink = { label: string; href?: string };
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/sami-djouhri' },
];

/**
 * Sichere/direkte Kontaktkanäle, gehören auf die Kontaktseite (nicht in die
 * Footer-Profile). Signal-`me.`-Deeplink öffnet einen Chat, ohne die Nummer
 * preiszugeben. PGP für verschlüsselte Mail: Fingerprint zum Abgleich, der
 * Public Key liegt statisch unter PGP_KEY_URL (auch in security.txt referenziert).
 */
export const SIGNAL_URL =
  'https://signal.me/#eu/4enrNu43UElH-sywxUws50SLK4XjNxNvqONKEQJ4ztgpoE06rw9APKRlDtmj-U9-';
export const PGP_KEY_URL = '/pgp-key.asc';
export const PGP_FINGERPRINT = '1772 5E2E DBE1 F7D4 ADE5 8909 FD3D 1A73 F9AB 4F77';
