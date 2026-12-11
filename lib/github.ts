import type { Paar } from './umfang/typ';

export const GITHUB_PROFIL = 'https://github.com/sami-djouhri';

export type GithubRepo = {
  name: string;
  arbeit?: string;
  satz: Paar;
};

export const GITHUB_REPOS: GithubRepo[] = [
  {
    name: 'saganta',
    arbeit: 'saganta',
    satz: { de: 'Die Shell zum Anmelden, die Apps darin und ihre Dienste dahinter.', en: 'The shell you sign into, the apps inside it and the services behind them.' },
  },
  {
    name: 'kalender',
    arbeit: 'kalender',
    satz: { de: 'Termine, Aufgaben, Ziele und Gewohnheiten, dazu ein Tagestyp für andere Systeme.', en: 'Appointments, tasks, goals and habits, plus a day type for other systems.' },
  },
  {
    name: 'lager',
    arbeit: 'lager',
    satz: { de: 'Vorrat im Haus: was da ist, wie viel noch übrig ist und was wann abläuft.', en: 'Household stock: what is there, how much is left and what expires when.' },
  },
  {
    name: 'mealprep',
    arbeit: 'mealprep',
    satz: { de: 'Rezepte und Wochenplan, daraus entsteht die Einkaufsliste.', en: 'Recipes and a weekly plan, and the shopping list that comes out of them.' },
  },
  {
    name: 'fitness',
    arbeit: 'fitness',
    satz: { de: 'Trainingstagebuch mit Übungen, Gewichten und dem Verlauf über die Wochen.', en: 'Training log with exercises, weights and progress over the weeks.' },
  },
  {
    name: 'postfach',
    arbeit: 'post',
    satz: { de: 'Briefpost digital: scannen, Texterkennung, ablegen, wiederfinden, als PDF exportieren.', en: 'Paper mail made digital: scan, OCR, file, find again, export as PDF.' },
  },
  {
    name: 'tardis-android',
    arbeit: 'homelab-app',
    satz: { de: 'Android-App für den Betrieb des Homelabs: Messwerte, Dienste steuern, Logs, Posteingang.', en: 'Android app to run the homelab: metrics, service control, logs, inbox.' },
  },
  {
    name: 'role-arbiter',
    arbeit: 'ressourcen-arbiter',
    satz: { de: 'Entscheidet, welche schwere Rolle weichen muss, wenn der Speicher eines Wirts knapp wird.', en: 'Decides which heavy role has to give way when a host runs short on memory.' },
  },
  {
    name: 'wake-gateway',
    arbeit: 'ressourcen-arbiter',
    satz: { de: 'Startet selten genutzte Webdienste beim ersten Aufruf und legt sie danach wieder schlafen.', en: 'Starts rarely used web services on the first request and puts them back to sleep afterwards.' },
  },
  {
    name: 'brain-bus',
    arbeit: 'homelab',
    satz: { de: 'Hört auf MQTT, prüft Ereignisse gegen Regeln und macht daraus Meldungen oder freigegebene Aktionen.', en: 'Listens on MQTT, matches events against rules and turns them into notifications or confirmed actions.' },
  },
  {
    name: 'mqtt-event-tap',
    arbeit: 'homelab',
    satz: { de: 'Liest einen ganzen MQTT-Themenbaum mit und schreibt jede Nachricht als JSON ins Log.', en: 'Subscribes to a whole MQTT topic tree and logs every message as JSON.' },
  },
  {
    name: 'trivy-scanner',
    arbeit: 'homelab',
    satz: { de: 'Prüft jedes laufende Image auf bekannte Lücken, mit fester Speichergrenze, und meldet an Prometheus.', en: 'Scans every running image for known CVEs under a fixed memory limit and reports to Prometheus.' },
  },
  {
    name: 'service-template',
    arbeit: 'homelab',
    satz: { de: 'Vorlage für Python-Dienste mit Healthcheck, Logging und sicheren Grundeinstellungen.', en: 'Template for Python services with health checks, logging and secure defaults.' },
  },
  {
    name: 'tts-gateway',
    arbeit: 'lokale-ki',
    satz: { de: 'Warteschlange vor der Sprachausgabe, damit kurze Anfragen nicht hinter langen Aufträgen warten.', en: 'A queue in front of speech output, so short requests do not wait behind long jobs.' },
  },
  {
    name: 'ha-climate-push',
    arbeit: 'gartiko',
    satz: { de: 'Home-Assistant-Integration, die Klimawerte signiert nach außen schickt, ohne Zugangsschlüssel herauszugeben.', en: 'Home Assistant integration that sends climate readings out signed, without handing out an access token.' },
  },
  {
    name: 'sami-portfolio',
    satz: { de: 'Diese Seite: Next.js als fertige Dateien, ein kleiner Dienst für das Kontaktformular.', en: 'This site: Next.js exported as plain files, plus a small service for the contact form.' },
  },
];

export const repoUrl = (name: string) => `${GITHUB_PROFIL}/${name}`;
