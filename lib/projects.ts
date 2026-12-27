/**
 * Kuratierte Public-Liste, bewusst NICHT aus internen Registern (control-map,
 * Tardis) abgeleitet, weil die interne Hosts/IPs enthalten. Drift ist hier
 * akzeptabel: das Portfolio ist Schaufenster.
 *
 * Privacy-Regel: keine IPs, keine Container-Namen, keine Hostnames.
 */
import type { Locale } from './i18n/config';
import { localizedStackItem } from './stack-begriffe';
import { localizedProject, localizedYear, type LocalizedProjectText } from './projekt-text';
import { ABOUT, getAbout } from './about';
import { GITHUB_REPOS, repoUrl } from './github';
import { SAGANTA_APPS } from './saganta-apps';

export { ABOUT, getAbout, localizedProject, localizedStackItem, localizedYear, type LocalizedProjectText };

export type Domain = 'Suite' | 'AI' | 'Infra' | 'Bots' | 'Web';
export type ProjectStatus = 'live' | 'im-aufbau' | 'wartung' | 'pivot';

/**
 * Architektur-Skizze pro Projekt, bewusst als deklarative Daten, damit das
 * Render-Component sie privacy-safe und on-brand zeichnet. WICHTIG: `label`/`note`
 * tragen NUR generische Rollen ('Browser', 'BFF', 'Control-Plane', 'AI-Compute'),
 * niemals Hostnames, IPs oder Container-Namen (Privacy-Regel).
 */
export type ArchKind = 'edge' | 'core' | 'data' | 'consumer';

export interface ArchNode {
  id: string;
  /** Generische Rolle, kein Hostname. */
  label: string;
  /** Optionale zweite Zeile, generisch ('OIDC', 'WebSocket', 'read-only'). */
  note?: string;
  /** Visuelle Gewichtung: außen/öffentlich · zentral · Speicher · Abnehmer. */
  kind?: ArchKind;
}

export interface ArchTier {
  /** Spalten-Überschrift, generisch ('Öffentlich', 'Intern', 'Daten'). */
  label: string;
  nodes: ArchNode[];
}

export interface Architecture {
  /** Prosa-Beschreibung des Datenflusses, dient als aria-label, figcaption und Crawler-Text. */
  summary: string;
  tiers: ArchTier[];
  /** Optionale beschriftete Kanten zwischen Knoten (per id). */
  flows?: { from: string; to: string; label?: string }[];
}

export interface ProjectDetail {
  problem: string;
  approach: string[];
  architecture?: Architecture;
  result: string[];
  decisions: { title: string; body: string }[];
  metrics?: { label: string; value: string }[];
  timeline?: { when: string; what: string }[];
  /**
   * Optionale, ehrliche Grenzen und Trade-offs des Systems. Bewusst als Eigenbetrieb
   * gerahmt (kein Produktions-/Team-Kontext behauptet): zeigt Selbstauskunft darüber,
   * wo der Bau aufhört, genau das, was ein technischer Reviewer als Erstes hinterfragt.
   * Nur gesetzt, wo es echt etwas zu sagen gibt.
   */
  limits?: string[];
  /**
   * Optionale Modul-Liste für Suiten, die mehrere Apps unter einem Dach bündeln
   * (z. B. Saganta). Rein generische App-Namen, keine Hostnames/interne IDs.
   * Wird als dezente Chip-Leiste oben auf der Detailseite gezeigt, damit das
   * „ein Dach, viele Apps“-Bild scanbar wird statt nur in der Prosa zu stecken.
   */
  modules?: string[];
}

/**
 * Ein benanntes Quelltext-Repo. Ein Projekt (Gartiko, Saganta …) besteht oft aus
 * mehreren öffentlichen Teilen, statt je Teil ein eigenes Portfolio-Projekt anzulegen,
 * bündelt `Project.repos` sie unter EINEM Projekt. `note`/`noteEn` (optional) sagt in
 * einem Halbsatz, was der Teil ist. Nur neutrale, öffentliche Repos, keine internen.
 */
export interface RepoLink {
  url: string;
  label: string;
  /** Englische Bezeichnung, wo `label` deutsche Wörter trägt. Fehlt sie, gilt `label`. */
  labelEn?: string;
  note?: string;
  noteEn?: string;
}

export interface Beleg {
  /** Pfad unter `public/`, WebP. */
  bild: string;
  /** Breite und Höhe der Datei, gegen Layout-Sprung beim Nachladen. */
  breite: number;
  hoehe: number;
  alt: string;
  unterschrift: string;
  altEn?: string;
  unterschriftEn?: string;
}

export interface Project {
  id: string;
  title: string;
  titleEn?: string;
  tagline: string;
  description: string;
  role: string;
  year: string;
  highlight: string;
  stack: string[];
  domain: Domain;
  status: ProjectStatus;
  /** Vier-Felder-Kurzfassung. Fehlt sie, rendert die Detailseite wie bisher. */
  /** Echtes Bildschirmfoto der Anwendung, auch ohne öffentliche Adresse. */
  beleg?: Beleg;
  href?: string;
  /**
   * Eigene Zeile unter dem Bild der Detailseite. Nur setzen, wo das Bild weder
   * ein Foto der verlinkten Seite noch eine gezeichnete Ansicht ist.
   */
  bildtext?: { de: string; en: string };
  repo?: string; // öffentliches Quelltext-Repo (GitHub), falls das Projekt Open Source ist, Kurzform für 1 Repo
  repos?: RepoLink[]; // mehrere benannte Quelltext-Teile (hat Vorrang vor `repo`)
  detail?: ProjectDetail;
  // Optionale englische Varianten (additiv; fehlt eine, greift die deutsche als Fallback).
  // `year` läuft über `localizedYear`, `stack` über `localizedStackItem`, `title` über
  // `titleEn` (nur wo er kein Eigenname ist). `domain` bleibt sprachneutral.
  taglineEn?: string;
  descriptionEn?: string;
  highlightEn?: string;
  roleEn?: string;
  teilVon?: 'saganta';
}

export const PROJECTS: Project[] = [
  {
    id: 'homelab',
    title: 'Homelab',
    tagline: 'Selbst betriebene Dienste auf mehreren Hosts, seit 2024 im Dauerbetrieb.',
    description:
      'Verteilt auf mehrere kleine Rechner, einen Virtualisierungs-Cluster und zwei gemietete Server. Welcher Dienst wo laufen soll, steht in einer einzigen Datei. Ein Abgleich misst alle 15 Minuten dagegen und meldet jeden Dienst, der fehlt. Meldungen laufen über einen gemeinsamen Event-Bus, und der Meldeweg wird selbst geprüft. Die Sicherungen werden jede Woche testweise zurückgespielt.',
    role: 'Aufbau, Design, Betrieb, On-Call',
    year: 'seit 2024',
    highlight: 'Jeder Dienst steht in einer versionierten Service-Map, gegen die der Ist-Zustand gemessen wird',
    stack: ['Docker', 'Prometheus', 'MQTT', 'cloudflared', 'VPN'],
    domain: 'Infra',
    status: 'live',
    repos: [
      {
        url: 'https://github.com/sami-djouhri/brain-bus',
        label: 'Brain-Bus (Event → Aktion)',
        labelEn: 'Brain-Bus (event → action)',
        note: 'Event-getriebene Ops-Automation: gleicht MQTT-Ereignisse gegen ein Regelwerk ab und macht daraus Benachrichtigungen oder Aktionen, die erst nach einer Bestätigung laufen.',
        noteEn: 'Event-driven ops automation: matches MQTT events against a rule set and turns them into notifications or confirmation-gated actions.',
      },
      {
        url: 'https://github.com/sami-djouhri/mqtt-event-tap',
        label: 'MQTT-Event-Tap',
        note: 'Ein schlanker Infrastruktur-Dienst, der einen ganzen MQTT-Themenbaum abonniert und jede Nachricht als strukturierte JSON-Logs ausgibt.',
        noteEn: 'A tiny infrastructure service that subscribes to an entire MQTT topic tree and prints every message as structured JSON logs.',
      },
      {
        url: 'https://github.com/sami-djouhri/service-template',
        label: 'Service-Template',
        note: 'Die Vorlage, aus der die Python-Dienste entstehen: Healthcheck, Logging und sichere Grundeinstellungen.',
        noteEn: 'The template the Python services start from: health checks, logging and secure defaults.',
      },
    ],
  },
  {
    id: 'saganta',
    title: 'Saganta',
    tagline: 'Eigene Apps für den Alltag, von Kalender und Aufgaben bis Lager, Bibliothek und Karte, mit einem Konto und verbundenen Daten.',
    description:
      'Meine private Suite für den Alltag. Die Apps teilen ein Konto und reichen sich Daten weiter. Eine Notiz entsteht am Termin, an der Aufgabe oder am Projekt. Der Kalender plant die Aufgaben in die freie Zeit des Tages. Aus Essensplan und Lager entsteht die Einkaufsliste. Läuft im Browser, auf Android und als Linux-Programm, nur im eigenen Netz.',
    role: 'Architektur, Aufbau, laufender Ausbau',
    year: 'seit 2026',
    highlight: 'Ein Konto, und die Apps reichen sich die Daten weiter.',
    stack: ['SvelteKit', 'FastAPI', 'better-auth', 'SQLite', 'Kotlin'],
    domain: 'Suite',
    status: 'live',
    repos: [
      {
        url: 'https://github.com/sami-djouhri/saganta',
        label: 'Saganta (Shell und Apps)',
        labelEn: 'Saganta (shell and apps)',
        note: 'Die vordere Hälfte: die Shell, in die man sich anmeldet, die Apps darin und die Backends dahinter.',
        noteEn: 'The front half: the shell you sign in to, the apps that live in it, and the backends behind them.',
      },
    ],
  },
  {
    id: 'wissen',
    title: 'Wissen im Haus',
    titleEn: 'Knowledge at home',
    tagline: 'Ein privates Google für das Wissen im Haus, das auf die Frage direkt antwortet.',
    description:
      'Eine Eingabe fragt alle Wissens-Vaults im Haus gleichzeitig ab: Lexikon über Kiwix, Orte und Adressen aus OpenStreetMap, öffentliche Kataloge für Filme, Musik, Bücher und Spiele, handgepflegte Rezepte und Pflanzenwissen, das Bücherregal und eigene Dokumente und Notizen. Ein Sprachmodell im Haus schreibt daraus eine kurze Antwort, jeder Satz trägt eine Ziffer auf seine Quelle, und eine Regel streicht Ziffern ohne Bezug. Karte und Bibliothek hängen am selben System. Die Karte rechnet Routen und kennt den Nahverkehr, die Bibliothek liest vor und schlägt Wörter im Lexikon nach. Wissen aus den Apps wandert als Datei in einen Vault, die Suche fragt nie eine App. Apps fürs Telefon nehmen Pakete mit und schlagen auch ohne Netz nach.',
    role: 'Konzept, Architektur, Datenaufbereitung, Betrieb',
    year: 'seit 2026',
    highlight: 'Eine Frage, eine Antwort mit geprüften Belegen, alles im Haus',
    stack: ['FastAPI', 'SQLite', 'Kiwix', 'MapLibre', 'Valhalla', 'OpenTripPlanner', 'llama.cpp', 'Kotlin'],
    domain: 'AI',
    status: 'live',
  },
  {
    id: 'lokale-ki',
    title: 'Lokale KI',
    titleEn: 'Local AI',
    tagline: 'Sprachmodelle, Spracherkennung und Stimme auf eigenen und gemieteten Rechnern, mit einem Gateway davor.',
    description:
      'Sprachmodelle laufen auf mehreren eigenen Rechnern und einem gemieteten Server, Spracherkennung und Stimme auf eigenen Rechnern. Davor steht ein Gateway. Jeder Dienst hat dort einen eigenen Schlüssel, der festlegt, welche Modelle er erreicht. Fällt ein Rechner aus, geht die Anfrage über eine Ersatzkette an den nächsten. Darüber hängen Sprachassistent, Wissenssuche, Briefing und Bots. Im normalen Betrieb geht kein Aufruf an einen KI-Anbieter. Sprachassistent, Wissenssuche und Briefing bleiben ganz im Haus.',
    role: 'Architektur, Aufbau, Betrieb',
    year: 'seit 2026',
    highlight: 'Ersatzketten über mehrere Rechner, jede endet im Haus',
    stack: ['llama.cpp', 'LiteLLM', 'Python', 'Home Assistant', 'PostgreSQL'],
    domain: 'AI',
    status: 'live',
    repos: [
      {
        url: 'https://github.com/sami-djouhri/tts-gateway',
        label: 'TTS-Gateway (Sprachausgabe)',
        labelEn: 'TTS gateway (speech output)',
        note: 'Eine Warteschlange mit drei Vorrangstufen vor der Sprachsynthese, damit eine kurze Antwort nicht hinter einem langen Vorlesetext wartet.',
        noteEn: 'A queue with three priority levels in front of speech synthesis, so a short answer does not wait behind a long read-aloud text.',
      },
    ],
  },
  {
    id: 'tardis',
    title: 'Tardis',
    tagline: 'Betrieb ohne Shell: Dienste steuern im Browser und am Telefon, root-Schritte erst nach Unterschrift.',
    description:
      'Die Betriebsoberfläche meines Homelabs, als Web-Oberfläche im Heimnetz und als native Android-App. Dienste werden darüber gestartet, gestoppt und gelesen, ohne SSH; Docker erreicht sie nur über einen Proxy ohne Container-Exec. Schritte, die root brauchen, liegen als feste Skripte bereit. Die App zeigt den ganzen Text, ein Schlüssel im Telefon unterschreibt nach Fingerabdruck, und erst der Zielrechner prüft die Unterschrift gegen einen root-eigenen Schlüssel. Deploys laufen nach demselben Muster. Erreichbar ist die App nur über das VPN im eigenen WLAN.',
    role: 'Konzept, Aufbau, Sicherheitsmodell',
    year: 'seit 2026',
    highlight: 'Root-Schritte als feste Skripte, freigegeben per Fingerabdruck und geprüft auf dem Zielrechner',
    stack: ['Kotlin', 'Jetpack Compose', 'Svelte', 'FastAPI', 'Android Keystore'],
    domain: 'Infra',
    status: 'live',
  },
  {
    id: 'ressourcen-arbiter',
    title: 'Ressourcen-Arbiter',
    tagline: 'Ein Regler startet Spielserver und selten genutzte Web-Dienste nach gemessenem Speicher und schaltet sie bei Leerlauf ab.',
    description:
      'Neun schwere Rollen teilen sich einen Wirt, dessen Arbeitsspeicher bei weitem nicht für alle reicht. Ein eigener Regler plant deshalb den Speicher, damit im Ernstfall nicht der Kernel entscheidet, welcher Prozess stirbt. Die Rollen stehen als Einträge in einer Registrierdatei, er fragt jede laufende Rolle nach ihrer tatsächlichen Auslastung, entscheidet über jeden Start am gemessenen freien Platz und schaltet ab, was zwanzig Minuten leer läuft. Erzwungen verdrängt wird nie: ist es zu eng, weicht zuerst, was leer und ungeschützt ist, sonst kommt eine Absage im Klartext. Dasselbe Prinzip trägt inzwischen auch die gewöhnlichen Web-Dienste: 17 selten benutzte Anwendungen auf zwei Rechnern im Haus starten beim ersten Aufruf und schlafen nach einer halben Stunde ohne Zugriff wieder ein.',
    role: 'Konzept, Netz-Design, Aufbau, Betrieb',
    year: 'seit 2026',
    highlight: 'Neun schwere Rollen auf knappem Speicher, gestartet nach gemessenem Platz statt nach festem Slot. Weichen muss nur, was leer und ungeschützt ist.',
    stack: ['Python', 'systemd', 'Docker', 'nginx', 'SSH-Tunnel', 'Paketfilter'],
    domain: 'Infra',
    status: 'live',
    repos: [
      {
        url: 'https://github.com/sami-djouhri/role-arbiter',
        label: 'Rollen-Arbiter (schwere Rollen)',
        labelEn: 'Role arbiter (heavy roles)',
        note: 'Regler für speicherknappe Wirte: entscheidet über jeden Start am gemessenen freien Platz, räumt belegte Rollen nie erzwungen, sichert den Zustand weichender Rollen und schaltet bei Leerlauf ab.',
        noteEn: 'Controller for memory-constrained hosts: decides every start against measured free memory, never evicts occupied roles by force, saves the state of roles that give way and switches off when idle.',
      },
      {
        url: 'https://github.com/sami-djouhri/wake-gateway',
        label: 'Wake-Gateway (Web-Dienste)',
        labelEn: 'Wake gateway (web services)',
        note: 'Selten genutzte Web-Dienste, die beim ersten Aufruf starten und bei Leerlauf wieder einschlafen. Ein nginx hält stellvertretend ihre Ports, eine kleine API startet und stoppt die Container.',
        noteEn: 'Rarely used web services that start on the first request and sleep again when idle. nginx holds their published ports; a small API starts and stops the containers.',
      },
    ],
  },
  {
    id: 'kalender',
    teilVon: 'saganta',
    title: 'Kalender',
    titleEn: 'Calendar',
    tagline: 'Eine Stelle bestimmt den Tagestyp, und Haus, Planer und Apps richten sich danach.',
    description:
      'Ein eigener Kalender mit Terminen, Gewohnheiten und Tagesplanung, Teil von Saganta. Für jeden Tag legt er den Tagestyp fest. Ein Feiertag gewinnt dabei gegen Urlaub, Urlaub gegen Schule, Schule gegen Arbeit. Das Haus fragt diesen Tagestyp ab. Die Schnittstelle dafür bleibt unverändert. Ein Planer misst die freie Zeit je Tag und verteilt Gewohnheiten und Aufgaben nach Vorrang, mit Pausen dazwischen. Die Android-App zeigt ohne Netz den letzten Stand und trägt Änderungen später nach.',
    role: 'Konzept, Engine, Planer, Apps, Betrieb',
    year: 'seit 2026',
    highlight: 'Ein Tagestyp für alle Abnehmer, die Antwort für das Haus eingefroren',
    stack: ['FastAPI', 'SQLite', 'SvelteKit', 'Kotlin', 'iCal'],
    domain: 'Suite',
    status: 'live',
  },
  {
    id: 'lernen',
    title: 'Lernstufe',
    tagline: 'Eine Lern-App für alle Bereiche, vom IT-Zertifikat bis zum Führerschein.',
    description:
      'Eine Lern-App für sechs Bereiche: Ausbildung, IT-Zertifikate, Schule, Führerschein, Allgemeinwissen und Botanik. Bis November 2026 waren das sechs getrennte Apps mit je eigener Datenbank und eigenem Konto. Jetzt gibt es einen Server, eine Datenbank und ein Konto, Konten und Fortschritt der alten Apps sind zusammengeführt. Die Startseite zeigt fällige Wiederholungen über alle Kurse, Probeprüfungen ziehen ihre Fragen aus Pools je Themengebiet. Eine Wissenskarte zeigt alle Kurse und Module: Bekanntes steht in der Mitte, die naheliegenden nächsten Module sind markiert. Die App läuft im Browser und auf Android.',
    role: 'Konzept, Aufbau, Betrieb',
    year: 'seit 2025',
    highlight: 'Sechs Apps zu einer zusammengeführt, ohne Konto- oder Fragenverlust',
    stack: ['Next.js', 'SQLite', 'Kotlin', 'Jetpack Compose'],
    domain: 'Suite',
    status: 'live',
  },
  {
    id: 'gartiko',
    title: 'Gartiko',
    tagline: 'Eine öffentliche Pflanzen-Pflege-App mit Discord-Community, live unter eigener Domain.',
    description: 'Ein öffentliches Pflege-Portal für Pflanzen: Bestände anlegen, Pflegephasen verfolgen, Erinnerungen und Wissen an einer Stelle, live unter eigener Domain auf eigener Infrastruktur. Das Portal teilt sich die Grundlage mit dem Gartiko-Bot in Discord. Ein Wissensartikel wird deshalb einmal gepflegt und erscheint sowohl im Portal als auch im Bot. Die Verwaltungsseiten verlangen eine Anmeldung über Discord mit Admin- oder Moderatorrechten. Dazu gibt es eine Android-App, die auch ohne Netz Einträge annimmt und später nachsendet.',
    role: 'Konzept, Aufbau, Betrieb',
    year: 'seit 2026',
    highlight: 'Öffentlich unter eigener Domain, Portal und Bot aus einer Wissensquelle',
    stack: ['PHP', 'SQLite', 'Apache', 'Docker', 'cloudflared', 'Kotlin'],
    domain: 'Suite',
    status: 'live',
    href: 'https://gartiko.de',
    repos: [
      {
        url: 'https://github.com/sami-djouhri/ha-climate-push',
        label: 'Climate Push (Home-Assistant-Integration)',
        labelEn: 'Climate Push (Home Assistant integration)',
        note: 'Signierter Home-Assistant-Webhook (HMAC), der nur gewählte Klimawerte sendet. Kein Zugriffstoken verlässt das Haus.',
        noteEn: 'Signed Home Assistant webhook (HMAC) that only sends selected climate readings, no access token ever leaves the home.',
      },
    ],
  },
  {
    id: 'stagefall',
    title: 'Stagefall',
    tagline: 'Ein eigenes Raketenspiel für Android und PC, mit dem Sonnensystem in echter Größe.',
    description:
      'Ein 2D-Raketenspiel für Android, Linux und Windows. In der Werkbank entsteht eine Rakete aus Teilen, danach wird sie gestartet, wirft Stufen ab, erreicht eine Umlaufbahn und fliegt weiter zu Mond und Planeten. Das Sonnensystem hat seine echte Größe, die Bahnen folgen der echten Physik. Eine Karriere mit Aufträgen, Lager und Ruf gibt dem Bauen ein Ziel, ein Sandkasten lässt alles frei. Bis zu vier Spieler teilen sich eine Welt auf einem eigenen Server. Die Grafik entsteht vollständig aus dem Code. Die Webseite des Spiels bietet den Download und ein Wiki.',
    role: 'Konzept, Entwicklung, Betrieb des Servers',
    year: 'seit 2026',
    highlight: 'Sonnensystem in echter Größe, Bahnen nach echter Physik, bis zu vier Spieler in einer Welt',
    stack: ['Godot', 'GDScript'],
    domain: 'Suite',
    status: 'live',
    href: 'https://stagefall.de',
    bildtext: { de: 'Bildschirmfoto aus dem Spiel, Aufstieg mit Boostern.', en: 'Screenshot from the game, ascent with boosters.' },
  },
  {
    id: 'cms-baukasten',
    title: 'CMS-Baukasten',
    tagline: 'Ein eigenes, schlankes CMS als Grundlage für kleine Websites.',
    description:
      'Ein schwergewichtiges Fremd-CMS lohnt sich für eine kleine Seite selten, also liegt hier eine eigene Vorlage. Zwei Seiten laufen bereits damit und teilen sich dasselbe Abbild, eine davon öffentlich. Inhalte pflege ich über eine Oberfläche, die nur aus meinem eigenen Netz erreichbar ist; am öffentlichen Rand wird der Admin-Pfad abgewiesen, bevor die Anwendung ihn überhaupt sieht. Der öffentliche Teil liest nur aus einem eigenen Datenspeicher.',
    role: 'Konzept, Aufbau, Inhaltspflege, Betrieb',
    year: 'seit 2026',
    highlight: 'Eigenes CMS als Vorlage: Admin nur im eigenen Netz, öffentlicher Teil nur lesend.',
    stack: ['PHP', 'MariaDB', 'Docker', 'cloudflared', 'Apache'],
    domain: 'Web',
    status: 'live',
    href: 'https://meisterminze.de',
  },
];

/**
 * Englische Projekttexte, zentral gepflegt und beim Modul-Load in PROJECTS gemergt
 * (→ der CMS-Seed trägt die *En-Felder, Admin bleibt editierbar). Fehlt ein Eintrag,
 * fällt localizedProject() feldweise auf Deutsch zurück.
 */
const PROJECTS_TEXT_EN: Record<
  string,
  { title?: string; tagline: string; description: string; highlight: string; role: string }
> = {
  saganta: {
    tagline: 'Apps of my own for everyday life, from calendar and tasks to stock, library and map, under one account with connected data.',
    description: 'My private suite for everyday life. The apps share one account and pass data on to each other. A note is created on the appointment, the task or the project. The calendar schedules the tasks into the free time of the day. The meal plan and the inventory produce the shopping list. Runs in the browser, on Android and as a Linux program, only inside my own network.',
    highlight: 'One account, and the apps pass the data on to each other.',
    role: 'Architecture, build-out, ongoing expansion',
  },
  homelab: {
    tagline: 'Self-run services across several hosts, in continuous operation since 2024.',
    description:
      'Spread across several small computers, a virtualization cluster and two rented servers. Which service should run where is written in a single file. A check measures against it every 15 minutes and reports every service that is missing. Alerts travel over a shared event bus, and the alert path itself is tested. The backups are restored as a test every week.',
    highlight: 'Every service is listed in a version-controlled service map, and the live state is measured against it',
    role: 'Build, design, operations, on-call',
  },
  lernen: {
    tagline: 'One learning app for every area, from IT certification to driving licence.',
    description:
      'One learning app for six areas: vocational training, IT certifications, school, driving licence, general knowledge and botany. Until November 2026 these were six separate apps, each with its own database and account. Now there is one server, one database and one account; accounts and progress from the old apps are merged. The start page shows due reviews across all courses, mock exams draw their questions from per-topic pools. A knowledge map shows every course and module: what you already know sits in the middle, the obvious next modules are marked. The app runs in the browser and on Android.',
    highlight: 'Six apps merged into one, without losing an account or a question',
    role: 'Concept, build-out, operations'
  },
  stagefall: {
    tagline: 'A rocket game of my own for Android and PC, with the solar system at real size.',
    description:
      'A 2D rocket game for Android, Linux and Windows. A rocket is built from parts in the workshop, then launched, drops its stages, reaches orbit and flies on to the moon and the planets. The solar system is at its real size, and orbits follow real physics. A career with contracts, a store room and reputation gives building a goal, and a sandbox leaves everything free. Up to four players share a world on a server of their own. The graphics are drawn entirely from code. The game’s website offers the download and a wiki.',
    highlight: 'Solar system at real size, orbits by real physics, up to four players in one world',
    role: 'Concept, development, running the server',
  },
  'tardis': {
    title: 'Tardis',
    tagline: 'Operations without a shell: control services in the browser and on the phone, root steps only after a signature.',
    description: 'The operations surface of my homelab, as a web interface on the home network and as a native Android app. Services are started, stopped and read through it, without SSH; it reaches Docker only through a proxy without container exec. Steps that need root are kept as fixed scripts. The app shows the full text, a key in the phone signs after a fingerprint, and only the target machine checks the signature against a root-owned key. Deploys follow the same pattern. The app is only reachable through the VPN on the home Wi-Fi.',
    highlight: 'Root steps as fixed scripts, approved by fingerprint and checked on the target machine',
    role: 'Concept, build-out, security model',
  },
  wissen: {
    title: 'Knowledge at home',
    tagline: 'A private Google for the knowledge at home that answers the question directly.',
    description:
      'One input queries every knowledge vault at home at the same time: the encyclopedia through Kiwix, places and addresses from OpenStreetMap, public catalogues for films, music, books and games, hand-maintained recipes and plant knowledge, the bookshelf, and my own documents and notes. A language model at home writes a short answer from them, every sentence carries a number pointing to its source, and a rule removes numbers without a link. Map and library are part of the same system. The map computes routes and knows local transport, the library reads aloud and looks words up in the encyclopedia. Knowledge from the apps moves into a vault as files, and the search never asks an app. Phone apps carry packages and look things up without a network.',
    highlight: 'One question, one answer with checked sources, all at home',
    role: 'Concept, architecture, data preparation, operations',
  },
  'lokale-ki': {
    title: 'Local AI',
    tagline: 'Language models, speech recognition and voice on my own and rented machines, with a gateway in front.',
    description:
      'Language models run on several machines of my own and one rented server, speech recognition and voice on my own machines. A gateway sits in front of them. Every service has its own key there, which decides which models it can reach. If a machine fails, the request goes to the next one along a fallback chain. On top sit the voice assistant, knowledge search, briefing and bots. In normal operation no call goes to an AI provider. The voice assistant, knowledge search and briefing stay entirely in the house.',
    highlight: 'Fallback chains across several machines, each ending in the house',
    role: 'Architecture, build-out, operations',
  },
  kalender: {
    title: 'Calendar',
    tagline: 'One place decides the day type, and house, planner and apps act on it.',
    description:
      'A calendar of my own with appointments, habits and day planning, part of Saganta. For every day it sets the day type. A public holiday wins over vacation, vacation over school, school over work. The house asks for this day type. The interface for it stays unchanged. A planner measures the free time of each day and distributes habits and tasks by priority, with breaks in between. Without a network the Android app shows the last known state and sends changes later.',
    highlight: 'One day type for every consumer, the response for the house frozen',
    role: 'Concept, engine, planner, apps, operations',
  },
  gartiko: {
    tagline: 'A public plant-care app with a Discord community, live on its own domain.',
    description:
      'A public care portal for plants: track inventories, follow care phases, reminders and knowledge in one place, live on its own domain on my own infrastructure. The portal shares its base with the Gartiko bot on Discord. A knowledge article is therefore maintained once and appears both in the portal and in the bot. The admin pages require a Discord sign-in with admin or moderator rights. There is also an Android app that accepts entries without a network and sends them later.',
    highlight: 'Public on its own domain, portal and bot from one knowledge source',
    role: 'Concept, build-out, operations',
  },
  'cms-baukasten': {
    title: 'CMS Toolkit',
    tagline: 'My own lean CMS as a reusable base for small sites.',
    description:
      'A heavyweight third-party CMS rarely pays off for a small site, so there is a template of my own here. Two sites already run on it and share the same image, one of them public. I maintain content through an interface reachable only from my own network; at the public edge the admin path is rejected before the application sees it. The public part only reads from its own data store.',
    highlight: 'My own CMS as a template: admin only on my own network, public part read-only.',
    role: 'Concept, build-out, content upkeep, operations',
  },
  'ressourcen-arbiter': {
    title: 'Resource Arbiter',
    tagline: 'A controller starts game servers and rarely used web services by measured memory and shuts them down when idle.',
    description:
      'Nine heavy roles share a host whose memory is nowhere near enough for all of them. A controller of my own therefore schedules the memory, so that in an emergency the kernel does not decide which process dies. The roles live as entries in a registry file, it asks every running role for its actual occupancy, decides each start against measured headroom, and switches off whatever has been idle for twenty minutes. Nothing is ever evicted by force: when it gets tight, what is empty and unprotected gives way first, otherwise the answer is a plain refusal. The same principle now carries the ordinary web services too: 17 rarely used applications on two machines at home start on the first request and go back to sleep after half an hour without access.',
    highlight: 'Nine heavy roles on tight memory, started against measured headroom rather than a fixed slot. Only roles that are empty and unprotected have to give way.',
    role: 'Concept, network design, build-out, operations',
  },
};

for (const p of PROJECTS) {
  const en = PROJECTS_TEXT_EN[p.id];
  if (en) {
    if (en.title) p.titleEn = en.title;
    p.taglineEn = en.tagline;
    p.descriptionEn = en.description;
    p.highlightEn = en.highlight;
    p.roleEn = en.role;
  }
}

function appRepos(id: string): Pick<Project, 'repos'> {
  const r = GITHUB_REPOS.filter((g) => g.arbeit === id);
  if (r.length === 0) return {};
  return { repos: r.map((g) => ({ url: repoUrl(g.name), label: g.name, note: g.satz.de, noteEn: g.satz.en })) };
}

for (const a of SAGANTA_APPS) {
  if (a.arbeit) continue;
  PROJECTS.push({
    id: a.id,
    teilVon: 'saganta',
    title: a.name,
    ...(a.nameEn ? { titleEn: a.nameEn } : {}),
    tagline: a.satz.de,
    taglineEn: a.satz.en,
    description: `${a.satz.de} ${a.funktionen.de.slice(0, 3).join('. ')}.`,
    descriptionEn: `${a.satz.en} ${a.funktionen.en.slice(0, 3).join('. ')}.`,
    role: 'Konzept, Aufbau, Betrieb',
    roleEn: 'Concept, build-out, operations',
    year: 'seit 2026',
    highlight: a.kurz.de,
    highlightEn: a.kurz.en,
    stack: a.stack,
    domain: 'Suite',
    status: 'live',
    ...appRepos(a.id),
  });
}

export function getProject(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}


export const FEATURED_PROJECT_IDS = ['homelab', 'saganta', 'wissen'] as const;

export interface FocusItem {
  title: string;
  status: 'aktiv' | 'als-nächstes' | 'design';
  description: string;
  /** Optional: verlinkt den Fokus-Punkt auf ein Projekt (/projekte/{projectId}). */
  projectId?: string;
}

export const CURRENT_FOCUS: FocusItem[] = [
  {
    title: 'Dienste laufen lassen, wenn sie gebraucht werden',
    status: 'aktiv',
    description:
      'Ein Wirt trägt neun schwere, selten gleichzeitig gebrauchte Rollen, aber nicht genug Arbeitsspeicher für alle. Ein Regler entscheidet am gemessenen freien Speicher, wer starten darf: reicht er, weicht niemand, sonst weichen zuerst die leeren Rollen, die am längsten ungenutzt sind, sauber mit Zustandssicherung. Wer eine Rolle gerade benutzt, wird nie verdrängt; reicht der Speicher trotzdem nicht, kommt eine Absage im Klartext statt eines Abschusses. Ungenutzte Rollen schalten sich nach zwanzig Minuten Leerlauf selbst ab. Dasselbe gilt inzwischen für gewöhnliche Web-Dienste: 17 selten benutzte Anwendungen starten beim ersten Aufruf und schlafen danach wieder ein. Als Nächstes will ich wissen, welche Dienste diese Behandlung noch verdienen, ohne dass jemand es merkt.',
    projectId: 'ressourcen-arbiter',
  },
  {
    title: 'Offline nachschlagen und navigieren',
    status: 'aktiv',
    description:
      'Nachschlagewerk, Karte, Adress-Suche und Routenplanung liegen vollständig im Haus. Der Adress-Index war der interessante Teil: die verbreitete Standardlösung verlangt hundert Gigabyte Datenbank und mehr Arbeitsspeicher, als der Rechner hat, also liegt hier ein eigener Index, der auf genau eine Frage zugeschnitten ist. Offen ist, die Adress-Suche direkt an die Routenplanung zu hängen.',
    projectId: 'wissen',
  },
  {
    title: 'Schwere Last auf den x86-Cluster verteilen',
    status: 'aktiv',
    description:
      'Der Verbund hat einen x86-Cluster dazubekommen, und die Verlagerung ist über den ersten Dienst hinaus: das zentrale KI-Gateway, ein großes Sprachmodell für die langsame Qualitäts-Spur und die Sprach-Synthese liegen inzwischen dort, jeweils in einem eigenen Gast. Die kleinen Rechner behalten, was latenzkritisch ist.',
  },
  {
    title: 'Windows- und Active-Directory-Lab',
    status: 'aktiv',
    description:
      'Auf dem Cluster läuft ein Windows-Server- und Active-Directory-Lab: der Domänencontroller steht mit eigener Domäne und integriertem DNS, erste Benutzer, Gruppen und Organisationseinheiten sind angelegt. Als Nächstes die Gruppenrichtlinien in der Tiefe und der Domänen-Beitritt eines Clients. Dazu arbeite ich die klassischen Administrations-Themen strukturiert durch, weil mein Homelab sonst reines Linux wäre.',
  },
  {
    title: 'Den Wiederanlauf üben, nicht nur einrichten',
    status: 'aktiv',
    description:
      'Die Off-Site-Sicherung deckt inzwischen jeden Host ab, inklusive des Arbeitsrechners und des verschlüsselten Bündels mit den Zugangsdaten, und eine tägliche Vollständigkeits-Prüfung meldet jede Lücke von selbst. Zur vierteljährlichen Byte-Probe ist eine monatliche auf Dienst-Ebene gekommen: die Datenbank fährt aus der Sicherung in einem Wegwerf-Container hoch, und ihr Schema wird gegen die laufende Instanz gehalten. Als Nächstes will ich kontrollierte Ausfälle auslösen und zusehen, ob das System sie abfängt oder nur meldet.',
  },
  {
    title: 'Automatiken sollen sagen, warum sie handeln',
    status: 'als-nächstes',
    description:
      'Jede automatische Aktion im Haus soll eine Spur hinterlassen: was sie ausgelöst hat, wie sicher sie sich war, warum sie so entschieden hat. Im Moment handeln die Automatiken stillschweigend, und genau das stört mich daran. Die Bausteine sind gebaut und getestet; der Anschluss an den laufenden Melde-Pfad steht noch aus, weil er einen Umbau nah an den sicherheitskritischen Diensten bedeutet.',
  },
];

/** Sprachunabhängiger Schlüssel je Disziplin. Trägt das Icon. */
export type StackKey = 'infra' | 'backend' | 'frontend' | 'ai';

export interface StackCategory {
  /** Stabil über Sprachen hinweg. `label` wird übersetzt und taugt NICHT als
   *  Schlüssel, ein Icon-Mapping über den Label-String bräche auf /en still. */
  key: StackKey;
  label: string;
  items: string[];
}

// Admin-first: Infra & Ops zuerst, passend zur Junior-IT-Admin-Positionierung
// und deckungsgleich mit den CV-Skills. Entwicklung folgt, bleibt aber ehrlich sichtbar.
export const STACK: StackCategory[] = [
  {
    key: 'infra',
    label: 'Infra & Ops',
    items: ['Proxmox · LXC · KVM', 'Docker Compose', 'systemd · Units & Timer', 'nginx · Caddy · cloudflared', 'VPN', 'Paketfilter', 'better-auth · SSO', 'Backup & Restore', 'Prometheus · Grafana', 'Mailserver', 'Windows Server · Active Directory'],
  },
  {
    key: 'backend',
    label: 'Backend',
    items: ['Python · FastAPI', 'Node · TypeScript', 'PHP', 'PostgreSQL · SQLite', 'asyncio'],
  },
  {
    key: 'frontend',
    label: 'Frontend',
    items: ['SvelteKit', 'Next.js · App Router', 'Tailwind', 'React', 'Compose Multiplatform'],
  },
  {
    key: 'ai',
    label: 'AI / Daten',
    items: ['llama.cpp · lokale LLMs', 'BGE-M3 · Reranker', 'LiteLLM · Modell-Gateway', 'RAG · Eval-Harness'],
  },
];

// ─── Englische Varianten der Code-Konstanten + Locale-Getter ────────────────────



const CURRENT_FOCUS_EN: FocusItem[] = [
  {
    title: 'Running services when they are actually wanted',
    status: 'aktiv',
    description:
      'One host carries nine heavy roles that are rarely needed at the same time, but not enough memory for all of them. A controller decides by measured free memory who gets to start: if there is enough, nobody has to yield, otherwise the empty roles that have been unused longest yield first, cleanly and with their state saved. Anyone actually using a role is never evicted; if memory still falls short, the answer is a plain refusal rather than a kill. Idle roles switch themselves off after twenty minutes. The same now applies to ordinary web services: 17 rarely used applications start on the first request and go back to sleep afterwards. Next I want to know which further services deserve the same treatment without anyone noticing.',
    projectId: 'ressourcen-arbiter',
  },
  {
    title: 'Looking things up and navigating offline',
    status: 'aktiv',
    description:
      'Reference library, map, address lookup and route planning all live at home. The address index was the interesting part: the common off-the-shelf option wants a hundred gigabytes of database and more memory than the machine has, so there is an index of its own, cut to exactly one question. Still open is wiring address lookup straight into route planning.',
    projectId: 'wissen',
  },
  {
    title: 'Spreading heavy load onto the x86 cluster',
    status: 'aktiv',
    description:
      'The homelab gained an x86 cluster, and the move is well past its first service: the central AI gateway, a large language model for the slow quality lane and speech synthesis all live there now, each in its own guest. The small machines keep what is latency-critical.',
  },
  {
    title: 'Windows and Active Directory lab',
    status: 'aktiv',
    description:
      'A hands-on Windows Server and Active Directory lab runs on the cluster: the domain controller is up with its own domain and integrated DNS, and the first users, groups and organizational units exist. Next come group policy in depth and joining a client to the domain, deliberately alongside the Linux focus. Plus structured learning along the classic administration topics, to broaden my practice beyond the Linux homelab.',
  },
  {
    title: 'Making recovery antifragile',
    status: 'aktiv',
    description:
      'Off-site backup now covers every host, including my workstation and the encrypted bundle holding the credentials, and a daily completeness check reports any gap on its own. Alongside the quarterly byte-level drill there is now a monthly one at service level: the database boots from the backup in a throwaway container and its schema is held against the live instance. Next come controlled failure exercises, so the system absorbs disruptions on its own and does not merely report them.',
  },
  {
    title: 'Glass-box autonomy',
    status: 'als-nächstes',
    description:
      'Every automated action in the house should carry a traceable reasoning trail, with confidence, rationale and trigger recorded. Right now the automations act silently, and that is the part that bothers me. The building blocks are written and tested; wiring them into the live notification path is still pending, because it means rebuilding close to the safety-critical services.',
  },
];

export function getFocus(locale: Locale): FocusItem[] {
  return locale === 'en' ? CURRENT_FOCUS_EN : CURRENT_FOCUS;
}

const STACK_LABEL_EN: Record<string, string> = { 'AI / Daten': 'AI / Data' };

/** Stack-Kategorien; Rubrik-Labels und die deutschen Begriffe werden übersetzt, die Tech-Namen bleiben. */
export function getStack(locale: Locale): StackCategory[] {
  if (locale !== 'en') return STACK;
  return STACK.map((c) => ({
    ...c,
    label: STACK_LABEL_EN[c.label] ?? c.label,
    items: c.items.map((i) => localizedStackItem(i, locale)),
  }));
}

