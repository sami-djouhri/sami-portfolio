import type { Fallstudie } from './typ';

const gartiko: Fallstudie = {
  problem: {
    de: 'Pflanzen-Pflege-Wissen lag an mehreren Stellen, unter anderem in einem Community-Bot. Wer eine Pflanze pflegt, braucht Bestand, Pflegephasen und Wissen an einer Stelle, und zwar als öffentliches Portal. Die Verwaltung des Portals darf dabei nur Menschen mit Admin- oder Moderatorrechten offenstehen.',
    en: 'Plant-care knowledge lived in several places, among them a community bot. Anyone caring for a plant needs inventory, care phases and knowledge in one place, as a public portal. The administration of the portal must only be open to people with admin or moderator rights.',
  },
  approach: [
    {
      de: 'Web-Portal (PHP hinter Apache) und Community-Bot teilen sich dieselbe Grundlage. Pflanzen und Verläufe liegen in einer gemeinsamen SQLite-Datenbank, das Pflanzenwissen in einer versionierten Wissensbasis, die beide lesen. So wird alles einmal gepflegt und kommt an beiden Oberflächen an.',
      en: 'Web portal (PHP behind Apache) and community bot share the same base. Plants and their history live in a shared SQLite database, the plant knowledge in a versioned knowledge base that both read. So everything is maintained once and reaches both surfaces.',
    },
    {
      de: 'Ein Arten-Atlas hält je Pflanzenart Pflege-Vorgaben wie Höhenbereich, Wachstumskurve und Phasen. Daraus zieht ein Arten-Picker beim Anlegen passende Voreinstellungen. Der Atlas ist von einer Handvoll auf über hundert Arten gewachsen.',
      en: 'A species atlas holds care defaults per plant species, such as height range, growth curve and phases. A species picker pulls suitable presets from it when adding a plant. The atlas has grown from a handful to more than a hundred species.',
    },
    {
      de: 'Derselbe Atlas speist die Community-Auskunft. Fragen werden artgenau aus den hinterlegten Daten beantwortet. Zu einer Art ohne eigenen Eintrag sagt der Bot, dass er dazu nichts hat.',
      en: 'The same atlas feeds the community answers. Questions are answered per species from the stored data. For a species without its own entry, the bot says that it has nothing on it.',
    },
    {
      de: 'Der öffentliche Teil läuft hinter einem Tunnel auf eigener Infrastruktur. Am Heim-Anschluss ist kein Port offen, TLS und Schutzschicht sitzen am Rand. In der PHP-Runtime selbst sind gefährliche Funktionen wie exec und shell_exec hart abgeschaltet.',
      en: 'The public part runs behind a tunnel on my own infrastructure. No port is open at the home connection, TLS and a protective layer sit at the edge. Dangerous functions such as exec and shell_exec are switched off in the PHP runtime itself.',
    },
    {
      de: 'Die Verwaltungsseiten prüfen bei jedem Aufruf, ob die Discord-Anmeldung Admin- oder Moderatorrechte trägt, und antworten sonst mit 403.',
      en: 'The admin pages check on every request whether the Discord sign-in carries admin or moderator rights, and answer with 403 otherwise.',
    },
    {
      de: 'Eine Android-App zeigt Garten, Lexikon und Tagebuch. Sie nimmt Einträge auch ohne Netz an und sendet sie später nach.',
      en: 'An Android app shows the garden, the encyclopedia and the journal. It accepts entries without a network and sends them later.',
    },
  ],
  architecture: {
    summary: {
      de: 'Besucher erreichen das Portal über einen Tunnel, der TLS terminiert. Dahinter liegt die Web-Anwendung, die sich Datenbank und Wissensbasis mit dem Community-Bot teilt. Die Verwaltungsseiten verlangen eine Anmeldung über Discord mit Admin- oder Moderatorrolle.',
      en: 'Visitors reach the portal through a tunnel that terminates TLS. Behind it sits the web application, which shares database and knowledge base with the community bot. The admin pages require a Discord sign-in with an admin or moderator role.',
    },
    tiers: [
      {
        label: { de: 'Öffentlich', en: 'Public' },
        nodes: [
          {
            id: 'visitor',
            kind: 'edge',
            label: { de: 'Besucher', en: 'Visitor' },
          },
          {
            id: 'edge',
            kind: 'edge',
            label: { de: 'Tunnel', en: 'Tunnel' },
            note: { de: 'TLS', en: 'TLS' },
          },
        ],
      },
      {
        label: { de: 'Anwendung', en: 'Application' },
        nodes: [
          {
            id: 'web',
            kind: 'core',
            label: { de: 'Web-Portal', en: 'Web portal' },
            note: { de: 'PHP · Apache', en: 'PHP · Apache' },
          },
          {
            id: 'bot',
            kind: 'core',
            label: { de: 'Community-Bot', en: 'Community bot' },
            note: { de: 'gleiche Wissensbasis', en: 'same knowledge base' },
          },
        ],
      },
      {
        label: { de: 'Daten', en: 'Data' },
        nodes: [
          {
            id: 'db',
            kind: 'data',
            label: { de: 'Datenbank', en: 'Database' },
            note: { de: 'SQLite · Bestände + Phasen', en: 'SQLite · inventories + phases' },
          },
          {
            id: 'wissen',
            kind: 'data',
            label: { de: 'Wissensbasis', en: 'Knowledge base' },
            note: { de: 'kuratiert', en: 'curated' },
          },
        ],
      },
    ],
    flows: [
      {
        from: 'visitor',
        to: 'edge',
        label: { de: 'HTTPS', en: 'HTTPS' },
      },
      {
        from: 'edge',
        to: 'web',
        label: { de: 'Anfragen', en: 'requests' },
      },
      {
        from: 'web',
        to: 'db',
      },
      {
        from: 'web',
        to: 'wissen',
        label: { de: 'liest kuratiert', en: 'reads curated' },
      },
      {
        from: 'bot',
        to: 'wissen',
        label: { de: 'gleiche Quelle', en: 'same source' },
      },
    ],
  },
  result: [
    {
      de: 'Das Portal ist öffentlich unter eigener Domain erreichbar und läuft vollständig auf eigener Infrastruktur.',
      en: 'The portal is publicly reachable under its own domain and runs entirely on my own infrastructure.',
    },
    {
      de: 'Web-Oberfläche und Community-Bot schöpfen aus derselben Wissensbasis, Inhalte werden nur einmal gepflegt.',
      en: 'Web interface and community bot draw from the same knowledge base, and content is maintained only once.',
    },
    {
      de: 'Der Arten-Atlas trägt inzwischen über hundert Pflanzenarten mit hinterlegten Pflege-Vorgaben.',
      en: 'The species atlas now carries more than a hundred plant species with stored care defaults.',
    },
  ],
  decisions: [
    {
      title: { de: 'Generisch geschnitten', en: 'Cut generically' },
      body: {
        de: 'Das Datenmodell ist für Pflanzen aller Art geschnitten, nicht für eine bestimmte Gattung. Hätte ich es enger gefasst, wäre die erste Erweiterung auf eine andere Pflanzenart ein Schema-Umbau geworden.',
        en: 'The data model is cut for plants of all kinds, not for one genus. Had I cut it narrower, the first extension to another kind of plant would have meant rebuilding the schema.',
      },
    },
    {
      title: { de: 'Pflege-Vorgaben je Art im Atlas', en: 'Care defaults per species in the atlas' },
      body: {
        de: 'Pflege-Werte pro Pflanze frei eintippen zu lassen, hätte bei jedem Bestand von vorne angefangen. Also liegen Höhe, Wachstumskurve und Phasen je Art im Atlas. Der Arten-Picker zieht daraus Voreinstellungen, und dieselben Daten machen die Community-Auskunft artgenau.',
        en: 'Letting people type in care values freely for each plant would have meant starting from scratch with every inventory. So height, growth curve and phases are stored per species in the atlas. The species picker pulls presets from it, and the same data lets the community answers match the species.',
      },
    },
    {
      title: { de: 'Eine Grundlage für zwei Oberflächen', en: 'One base for two surfaces' },
      body: {
        de: 'Bot und Portal teilen sich Wissensbasis und Betrieb. Zwei getrennte Systeme hätten doppelte Pflege bedeutet und wären inhaltlich auseinandergelaufen.',
        en: 'Bot and portal share knowledge base and operation. Two separate systems would have meant double maintenance and content that drifts apart.',
      },
    },
  ],
  metrics: [
    {
      label: { de: 'Erreichbarkeit', en: 'Availability' },
      value: {
        de: 'öffentlich · eigene Domain · eigene Infrastruktur',
        en: 'public · own domain · own infrastructure',
      },
    },
    {
      label: { de: 'Arten-Atlas', en: 'Species atlas' },
      value: { de: 'über hundert Arten mit Pflege-Vorgaben', en: 'more than a hundred species with care defaults' },
    },
    {
      label: { de: 'Wissensbasis', en: 'Knowledge base' },
      value: { de: 'eine Quelle · Portal + Bot', en: 'one source · portal + bot' },
    },
  ],
  timeline: [
    {
      when: { de: 'H1 2026', en: 'H1 2026' },
      what: {
        de: 'Portal öffentlich unter eigener Domain, Härtung am Tunnel',
        en: 'Portal public under its own domain, hardening at the tunnel',
      },
    },
    {
      when: { de: 'Q2 2026', en: 'Q2 2026' },
      what: {
        de: 'Generisches Pflanzen-Datenmodell, Community-Anschluss',
        en: 'Generic plant data model, community connection',
      },
    },
    {
      when: { de: 'Q2 2026', en: 'Q2 2026' },
      what: {
        de: 'Arten-Atlas mit Pflege-Vorgaben, Arten-Picker, artgenaue Auskunft',
        en: 'Species atlas with care defaults, species picker, species-accurate answers',
      },
    },
    {
      when: { de: 'Nov. 2026', en: 'Nov 2026' },
      what: {
        de: 'Eigene Android-App, Einträge auch ohne Netz',
        en: 'Native Android app, entries also without a network',
      },
    },
    {
      when: { de: 'danach', en: 'later' },
      what: {
        de: 'weitere Pflege-Bereiche und Arten auf derselben Grundlage',
        en: 'further care areas and species on the same base',
      },
    },
  ],
};

export default gartiko;
