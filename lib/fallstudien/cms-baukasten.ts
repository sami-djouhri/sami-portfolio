import type { Fallstudie } from './typ';

const cmsBaukasten: Fallstudie = {
  problem: {
    de: 'Kleine Websites brauchen ein Content-Management, aber ein schwergewichtiges Fremd-CMS ist für eine simple Seite überdimensioniert: ständige Updates, große Angriffsfläche, am Ende mehr Plugin als Inhalt. Jede Seite neu aufzusetzen ist aber auch keine Lösung. Gesucht war eine eigene, schlanke Grundlage, auf der sich Inhalte bequem pflegen lassen und bei der eine neue Seite vor allem eine Konfigurations-Frage ist.',
    en: 'Small websites need content management, but a heavyweight third-party CMS is oversized for a simple site: constant updates, a large attack surface, more plugin than content. At the same time, you do not want to set up every small site anew. What was needed was an own, deliberately lean foundation: enough to maintain content comfortably, and cut so a new site is essentially a configuration question.',
  },
  approach: [],
  result: [],
  decisions: [],
  metrics: [
    {
      label: { de: 'Basis', en: 'Base' },
      value: { de: 'eigenes CMS · PHP · Apache · MySQL', en: 'own CMS · PHP · Apache · MySQL' },
    },
    {
      label: { de: 'Admin-Zugang', en: 'Admin access' },
      value: { de: 'nur eigenes Netz', en: 'own network only' },
    },
    {
      label: { de: 'Auslieferung', en: 'Delivery' },
      value: { de: 'öffentlich nur lesend', en: 'public read-only' },
    },
    {
      label: { de: 'Ziel', en: 'Goal' },
      value: { de: 'Vorlage für weitere Seiten', en: 'template for further sites' },
    },
  ],
};

export default cmsBaukasten;
