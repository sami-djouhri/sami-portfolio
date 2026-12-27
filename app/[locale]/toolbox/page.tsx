import type { Metadata } from 'next';

import { asLocale, localeAlternates, localeOpenGraph } from '@/lib/i18n/config';
import { t } from '@/lib/i18n/dict';
import { getAbout, getStack } from '@/lib/projects';
import { Footer } from '../../components/Footer';
import { Abschnitt, Seitenkopf, Zeile } from '../../components/Handbuch';
import { TopBar } from '../../components/TopBar';

const BESCHREIBUNG = {
  de: 'Womit ich baue und warum, je Disziplin mit Grenze, dazu das tägliche Setup.',
  en: 'What I build with and why, per discipline with its limits, plus the daily setup.',
};

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = asLocale((await props.params).locale);
  return {
    title: t(locale, 'nav.toolbox'),
    description: BESCHREIBUNG[locale],
    alternates: localeAlternates(locale, '/toolbox'),
    openGraph: localeOpenGraph(locale, '/toolbox', BESCHREIBUNG[locale], getAbout(locale).name),
  };
}

interface Rationale {
  label: string;
  body: string;
  wofur: string;
  nichtfur: string;
}

const RATIONALES_DE: Rationale[] = [
  {
    label: 'Infra & Ops',
    body: 'Docker Compose statt Kubernetes. Ich setze auf lesbare Compose-Dateien mit Härtung je Dienst. Einen Cluster-Scheduler brauche ich hier nicht. Öffentliche Apps im Haus laufen über cloudflared statt über offene Ports, diese Seite und die Mail auf einem gemieteten Server hinter Caddy. Viele interne Dienste stehen hinter einer zentralen Anmeldung (SSO).',
    wofur: 'Viele kleine Dienste, jeder mit einer klaren Aufgabe.',
    nichtfur: 'Viele Mandanten mit Last, die ständig zwischen Rechnern wandert. Dafür ist Kubernetes gebaut.',
  },
  {
    label: 'Backend',
    body: 'FastAPI ist die Vorgabe. Es passt zu kleinen Diensten und erzeugt die API-Beschreibung (OpenAPI) von selbst. Node und TypeScript nehme ich dort, wo die Oberfläche ohnehin in TypeScript geschrieben ist.',
    wofur: 'Eigene Dienste mit einer klaren Schnittstelle vor der Datenbank.',
    nichtfur: 'Große Geschäftsanwendungen mit hundert Tabellen.',
  },
  {
    label: 'Frontend',
    body: 'SvelteKit für die Saganta-Apps, die Seiten entstehen auf dem Server. Next.js, wenn React die Pflege einfacher macht, wie bei dieser Seite. Compose Multiplatform für die Apps auf Android und Linux.',
    wofur: 'Eigene Apps, die im Heimnetz auch ohne Internet laufen.',
    nichtfur: 'Werbeseiten, die mehrmals am Tag neu gebaut werden und an ein CMS gebunden sind.',
  },
  {
    label: 'KI / Daten',
    body: 'Sprachmodelle laufen mit llama.cpp auf eigenen oder gemieteten Rechnern. Dazu kommen BGE-M3 für Embeddings, ein Reranker, Spracherkennung und Sprachausgabe. Ein Gateway gibt jedem Dienst einen eigenen Schlüssel und ein Limit. Im Normalbetrieb ruft kein Dienst einen KI-Anbieter auf.',
    wofur: 'Suche über eigene Texte und der Sprachassistent.',
    nichtfur: 'Ein allgemeiner Chatbot ohne festen Zweck.',
  },
];

const RATIONALES_EN: Rationale[] = [
  {
    label: 'Infra & Ops',
    body: 'Docker Compose instead of Kubernetes. I rely on readable compose files with hardening per service. I do not need a cluster scheduler here. Public apps at home run through cloudflared instead of open ports, this site and the mail on a rented server behind Caddy. Many internal services sit behind a central sign-in (SSO).',
    wofur: 'Many small services, each with one clear job.',
    nichtfur: 'Many tenants with load that keeps moving between machines. That is what Kubernetes is built for.',
  },
  {
    label: 'Backend',
    body: 'FastAPI is the default. It suits small services and generates the API description (OpenAPI) by itself. I use Node and TypeScript where the interface is written in TypeScript anyway.',
    wofur: 'Own services with a clear interface in front of the database.',
    nichtfur: 'Large business applications with a hundred tables.',
  },
  {
    label: 'Frontend',
    body: 'SvelteKit for the Saganta apps, with pages rendered on the server. Next.js when React makes maintenance easier, as with this site. Compose Multiplatform for the apps on Android and Linux.',
    wofur: 'Own apps that run on the home network without internet access.',
    nichtfur: 'Marketing sites that are rebuilt several times a day and tied to a CMS.',
  },
  {
    label: 'AI / Data',
    body: 'Language models run with llama.cpp on my own or rented machines. BGE-M3 for embeddings, a reranker, speech recognition and speech output are added. A gateway gives each service its own key and limit. In normal operation no service calls an AI provider.',
    wofur: 'Search across my own texts, and the voice assistant.',
    nichtfur: 'A general chatbot without a fixed purpose.',
  },
];

interface UsesEntry {
  /** Gruppen-Titel (menschlich lesbar). */
  group: string;
  /** Kommentar-Header im „# slug“-Stil für den Mono-Look. */
  slug: string;
  items: { name: string; note?: string }[];
}

const USES_DE: UsesEntry[] = [
  {
    group: 'Hardware',
    slug: 'hardware',
    items: [
      { name: 'Raspberry Pi 5, Control-Plane' },
      { name: 'Raspberry Pi 5, Public/Deploy-Runtime' },
      { name: 'Raspberry Pi 5, lokale KI (Embeddings + kleines LLM)' },
      { name: '3-Node-x86-Proxmox-Cluster, schwere KI + Virtualisierung (LLMs, STT, TTS, Reranker, VMs)' },
      { name: 'Eigener Edge-Router im Standalone-Mode, getrennte Netz-Zonen' },
      { name: 'Glasfaser-Anschluss, Anbieter-Router davor' },
      { name: 'Laptop mit Linux, Entwicklung & Pair-Sessions' },
    ],
  },
  {
    group: 'Editor & Workflow',
    slug: 'editor',
    items: [
      { name: 'Neovim · LazyVim', note: 'für gezielte Code-Arbeit' },
      { name: 'VS Code', note: 'wenn Plugins gefragt sind' },
      { name: 'tmux', note: 'persistente Remote-Sessions auf den Pis' },
      { name: 'Obsidian', note: 'Notizen, Ziele und Betriebsanleitungen' },
    ],
  },
  {
    group: 'Backend & Daten',
    slug: 'backend',
    items: [
      { name: 'Python · FastAPI', note: 'Default für eigene Services' },
      { name: 'Node · TypeScript', note: 'wo das Ökosystem näher liegt' },
      { name: 'PostgreSQL', note: 'für alles, was wirklich relational ist' },
      { name: 'SQLite', note: 'für ehrlich kleine Stores' },
      { name: 'SQLAlchemy 2', note: 'sync wie async' },
    ],
  },
  {
    group: 'Frontend',
    slug: 'frontend',
    items: [
      { name: 'Next.js · App Router', note: 'wenn React passt' },
      { name: 'SvelteKit', note: 'für Saganta-Shells' },
      { name: 'Tailwind CSS', note: 'überall' },
      { name: 'Compose Multiplatform', note: 'für die App-Familie' },
    ],
  },
  {
    group: 'Infra & Ops',
    slug: 'infra',
    items: [
      { name: 'Docker Compose', note: 'kein Kubernetes für ein Homelab' },
      { name: 'cloudflared', note: 'Tunnel für die öffentlichen Apps im Haus' },
      { name: 'WireGuard', note: 'nur im eigenen WLAN, kein Fernzugang' },
      { name: 'SSO / OIDC', note: 'zentrale Anmeldung für Eigen-Apps' },
      { name: 'Prometheus + Grafana', note: 'Metriken & Alerts' },
      { name: 'age', note: 'verschlüsseltes Secret-Management' },
    ],
  },
  {
    group: 'AI & RAG',
    slug: 'ai',
    items: [
      { name: 'llama.cpp', note: 'lokale Sprachmodelle in mehreren Größen' },
      { name: 'BGE-M3 via llama.cpp', note: 'lokale Embeddings' },
      { name: 'TEI-Reranker', note: 'ordnet Treffer vor der Antwort' },
      { name: 'LiteLLM', note: 'ein Endpunkt, Schlüssel und Limit je Dienst' },
    ],
  },
  {
    group: 'Dienste',
    slug: 'dienste',
    items: [
      { name: 'Cloudflare', note: 'DNS, Tunnel, kein Hosting' },
      // Anbieter bewusst ungenannt: wo die Sicherungen liegen, ist das zweite Ziel
      // eines Angreifers und trägt fachlich nichts bei.
      { name: 'Off-Site-Backup', note: 'verschlüsselt, bei einem EU-Anbieter' },
      { name: 'Gitea (self-hosted)', note: 'Versionskontrolle; ausgewählte Projekte auf GitHub gespiegelt' },
    ],
  },
];

const USES_EN: UsesEntry[] = [
  {
    group: 'Hardware',
    slug: 'hardware',
    items: [
      { name: 'Raspberry Pi 5, control plane' },
      { name: 'Raspberry Pi 5, public/deploy runtime' },
      { name: 'Raspberry Pi 5, local AI (embeddings + a small LLM)' },
      { name: '3-node x86 Proxmox cluster, heavy AI + virtualization (LLMs, STT, TTS, reranker, VMs)' },
      // Siehe Kommentar an der deutschen Fassung: keine Modellnamen an der Netzgrenze.
      { name: 'Dedicated edge router in standalone mode, separated network zones' },
      { name: 'Fibre line, carrier router in front' },
      { name: 'Linux laptop, development & pair sessions' },
    ],
  },
  {
    group: 'Editor & Workflow',
    slug: 'editor',
    items: [
      { name: 'Neovim · LazyVim', note: 'for focused code work' },
      { name: 'VS Code', note: 'when plugins are needed' },
      { name: 'tmux', note: 'persistent remote sessions on the Pis' },
      { name: 'Obsidian', note: 'notes, goals and runbooks' },
    ],
  },
  {
    group: 'Backend & Data',
    slug: 'backend',
    items: [
      { name: 'Python · FastAPI', note: 'default for my own services' },
      { name: 'Node · TypeScript', note: 'where the ecosystem is closer' },
      { name: 'PostgreSQL', note: 'for anything that is truly relational' },
      { name: 'SQLite', note: 'for honestly small stores' },
      { name: 'SQLAlchemy 2', note: 'sync and async alike' },
    ],
  },
  {
    group: 'Frontend',
    slug: 'frontend',
    items: [
      { name: 'Next.js · App Router', note: 'when React fits' },
      { name: 'SvelteKit', note: 'for the Saganta shells' },
      { name: 'Tailwind CSS', note: 'everywhere' },
      { name: 'Compose Multiplatform', note: 'for the app family' },
    ],
  },
  {
    group: 'Infra & Ops',
    slug: 'infra',
    items: [
      { name: 'Docker Compose', note: 'no Kubernetes for a homelab' },
      { name: 'cloudflared', note: 'tunnels for the public apps at home' },
      { name: 'WireGuard', note: 'home Wi-Fi only, no remote access' },
      { name: 'SSO / OIDC', note: 'central sign-in for my own apps' },
      { name: 'Prometheus + Grafana', note: 'metrics & alerts' },
      { name: 'age', note: 'encrypted secret management' },
    ],
  },
  {
    group: 'AI & RAG',
    slug: 'ai',
    items: [
      { name: 'llama.cpp', note: 'local language models in several sizes' },
      { name: 'BGE-M3 via llama.cpp', note: 'local embeddings' },
      { name: 'TEI reranker', note: 'ranks hits before the answer' },
      { name: 'LiteLLM', note: 'one endpoint, a key and a limit per service' },
    ],
  },
  {
    group: 'Services',
    slug: 'dienste',
    items: [
      { name: 'Cloudflare', note: 'DNS, tunnels, no hosting' },
      { name: 'Off-site backup', note: 'encrypted, with an EU provider' },
      { name: 'Gitea (self-hosted)', note: 'version control; selected projects mirrored on GitHub' },
    ],
  },
];

// status → menschliches Label je Sprache.

export default async function ToolboxPage(props: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await props.params).locale);
  const en = locale === 'en';
  const STACK = getStack(locale);
  const RATIONALES = en ? RATIONALES_EN : RATIONALES_DE;
  const USES = en ? USES_EN : USES_DE;

  return (
    <div className="relative">
      <TopBar active="/toolbox" locale={locale} />

      <main id="main" className="mx-auto max-w-4xl px-6 pb-24 pt-10 sm:px-8 sm:pt-16">
        <Seitenkopf
          command="cat ~/toolbox"
          title="Toolbox"
          lead={
            en
              ? 'Four disciplines, kept small on purpose. The tools are chosen by how easy they are to maintain. Each discipline names what it fits and where its limit lies.'
              : 'Vier Disziplinen, bewusst klein gehalten. Die Werkzeuge sind danach gewählt, wie leicht sie sich pflegen lassen. Zu jeder Disziplin steht, wofür sie passt und wo ihre Grenze liegt.'
          }
        />

        <div className="mt-10 border-t border-border">
          {STACK.map((cat, i) => {
            const r = RATIONALES[i];
            return (
              <Abschnitt key={cat.key} label={cat.label} id={cat.key}>
                <p className="font-mono text-[0.82rem] leading-[1.8] text-text/85">{cat.items.join(' · ')}</p>
                {r ? (
                  <>
                    <p className="mt-5 leading-[1.7] text-text/90">{r.body}</p>
                    <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <dt className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted-dim">
                          {en ? 'Fits' : 'Passt für'}
                        </dt>
                        <dd className="mt-1.5 text-[0.95rem] leading-[1.6] text-text/85">{r.wofur}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted-dim">
                          {en ? 'Does not fit' : 'Passt nicht für'}
                        </dt>
                        <dd className="mt-1.5 text-[0.95rem] leading-[1.6] text-muted">{r.nichtfur}</dd>
                      </div>
                    </dl>
                  </>
                ) : null}
              </Abschnitt>
            );
          })}

          <Abschnitt label={en ? 'Daily setup' : 'Tägliches Setup'} id="setup">
            <p className="leading-[1.7] text-muted">
              {en
                ? 'Where it fits, a self-hosted alternative replaces a commercial service. Where it does not, the commercial service is named.'
                : 'Wo es passt, ersetzt eine selbst betriebene Alternative einen kommerziellen Dienst. Wo nicht, steht der kommerzielle Dienst.'}
            </p>
            <div className="mt-6 space-y-7">
              {USES.map((g) => (
                <div key={g.slug}>
                  <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted-dim">{g.group}</h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {g.items.map((it) => (
                      <Zeile key={it.name}>
                        {it.name}
                        {it.note ? <span className="text-muted-dim">{'\u00A0\u00B7 '}{it.note}</span> : null}
                      </Zeile>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Abschnitt>
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
