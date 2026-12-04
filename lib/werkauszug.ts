
import type { Locale } from './i18n/config';

export interface Werkauszug {
  de: string;
  en: string;
}

/**
 * Obergrenze in Zeichen. Steht hier und nicht im Pruefer, damit Regel und
 * Daten an derselben Stelle liegen.
 */
export const AUSZUG_MAX = 165;

export const WERKAUSZUEGE: Record<string, Werkauszug> = {
  saganta: {
    de: 'Notiz am Termin, Aufgaben in freier Zeit, Einkaufsliste aus Essensplan und Lager.',
    en: 'A note on the appointment, tasks in free time, a shopping list from meal plan and pantry.',
  },
  homelab: {
    de: 'In einem Heimlabor sammeln sich dreißig Container an, jeder mit eigener Compose-Datei und ohne gemeinsame Liste.',
    en: 'A home lab grows to thirty containers, each with its own compose file and no shared map.',
  },
  lernen: {
    de: 'Sechs Lern-Apps mit je eigenem Konto sind seit November 2026 eine App mit einem Konto.',
    en: 'Since November 2026, six learning apps with separate accounts are one app with one account.',
  },
  kalender: {
    de: 'Ob Arbeit, Schule, Urlaub oder Feiertag, entscheidet eine Stelle. Das Haus, der Planer und die Apps fragen alle dort.',
    en: 'Whether a day is work, school, holiday or a public holiday is decided in one place. House, planner and apps all ask there.',
  },
  wissen: {
    de: 'Ich wollte ein privates Google für das Wissen im Haus, das auf eine Frage gleich mit Belegen antwortet.',
    en: 'I wanted a private Google for the knowledge at home that answers a question right away, with sources.',
  },
  'lokale-ki': {
    de: 'Viele Dienste brauchen ein Sprachmodell, und Termine und Fragen sollen dabei nicht zu einem fremden Anbieter.',
    en: 'Many services need a language model, and appointments and questions should not go to an outside provider.',
  },
  'news-engine': {
    de: 'Wer mehrere Nachrichtenquellen ernst nimmt, ertrinkt in Dubletten.',
    en: 'Take several news sources seriously and you drown in duplicates.',
  },
  gartiko: {
    de: 'Pflanzen-Pflege-Wissen lebte verstreut, im Community-Bot, in Notizen und in Köpfen.',
    en: 'Plant-care knowledge lived scattered, in a community bot, in notes and in people’s heads.',
  },
  'homelab-app': {
    de: 'Im Homelab endete fast jeder Handgriff in einer Shell, und ein eingefügter Befehl hinterlässt keine Freigabe.',
    en: 'In the homelab almost every task ended in a shell, and a pasted command leaves no record of approval.',
  },
  'cms-baukasten': {
    de: 'Kleine Websites brauchen ein Content-Management, aber ein schweres Fremd-CMS ist dafür überdimensioniert.',
    en: 'Small websites need content management, but a heavyweight third-party CMS is oversized for them.',
  },
  'ressourcen-arbiter': {
    de: 'Ein gemieteter Server soll neun Spielserver tragen, deren Speicherbedarf zusammen nicht hineinpasst.',
    en: 'One rented server is meant to carry nine game servers whose memory does not fit together.',
  },
};

/** Der Satz zur Arbeit in der gewaehlten Sprache, oder `null`. */
export function getWerkauszug(id: string, locale: Locale): string | null {
  const a = WERKAUSZUEGE[id];
  if (!a) return null;
  return locale === 'en' ? a.en : a.de;
}
