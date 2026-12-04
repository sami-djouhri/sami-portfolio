import type { Fallstudie } from './typ';

const lokaleKi: Fallstudie = {
  steckbrief: {
    beschreibung: {
      de: 'Sprachmodelle, Spracherkennung und Stimme auf eigenen Rechnern. Davor ein Gateway, das jedem Dienst seine erlaubten Modelle zuteilt und bei einem Ausfall auf den nächsten Rechner ausweicht. Darüber hängen Sprachassistent, Wissenssuche, Briefing und Bots.',
      en: 'Language models, speech recognition and voice on my own machines. In front of them a gateway that assigns each service its allowed models and falls back to the next machine when one fails. On top sit the voice assistant, knowledge search, briefing and bots.',
    },
    funktionen: [
      {
        de: 'Ein Endpunkt für alle Hintergrunddienste, mit eigenem Schlüssel und eigener Modell-Liste je Dienst',
        en: 'One endpoint for all background services, with its own key and its own model list per service',
      },
      {
        de: 'Ersatzketten über mehrere Rechner, jede endet im Haus',
        en: 'Fallback chains across several machines, each one ends in the house',
      },
      {
        de: 'Sprachassistent mit Weckwort, Erkennung und Stimme im eigenen Netz',
        en: 'Voice assistant with wake word, recognition and voice inside my own network',
      },
      {
        de: 'Antwort auf eine Suchfrage aus den gefundenen Treffern',
        en: 'An answer to a search question built from the hits found',
      },
      {
        de: 'Tägliches Briefing als Text und vorab vertonte Audiodatei',
        en: 'A daily briefing as text and a pre-rendered audio file',
      },
    ],
    umfang: {
      de: 'Offene Modelle mit wenigen bis rund zwanzig Milliarden Parametern, verteilt auf Einplatinenrechner, Gäste im x86-Cluster und einen gemieteten Server.',
      en: 'Open models from a few to around twenty billion parameters, spread over single-board computers, guests in the x86 cluster and one rented server.',
    },
    entschieden: {
      de: 'Kein Aufruf geht an einen KI-Anbieter. Termine, Notizen und Fragen sollen im eigenen Netz bleiben, das war mir wichtiger als Tempo.',
      en: 'No call goes to an AI provider. Appointments, notes and questions should stay inside my own network, and that mattered more to me than speed.',
    },
    laeuft: {
      de: 'Sprachweg seit Juni 2026, Gateway seit Juli 2026. Seit September 2026 steht kein Cloud-Modell mehr in einer Kette.',
      en: 'Voice path since June 2026, gateway since July 2026. Since September 2026 no cloud model sits in any chain.',
    },
  },
  problem: {
    de: 'Viele Dienste im Haus brauchen ein Sprachmodell. Früher trug jeder seinen eigenen Zugang und sein fest eingetragenes Modell, und keiner wusste, was die anderen gerade belasten. Die Rechner im Haus sind klein, und einzelne fallen aus oder werden umgebaut. Ein Dienst, der dann keine Antwort bekommt, sieht oft nicht kaputt aus und liefert trotzdem nichts. Dazu tragen Sprachbefehle, Briefing und Suche private Inhalte, die nicht zu einem fremden Anbieter sollen.',
    en: 'Many services in the house need a language model. Each of them used to carry its own access and its own hard-coded model, and none knew what the others were loading at the time. The machines in the house are small, and individual ones fail or are being rebuilt. A service that then gets no answer often does not look broken and still delivers nothing. On top of that, voice commands, briefing and search carry private content that should not go to an outside provider.',
  },
  approach: [
    {
      de: 'Die Modelle laufen mit llama.cpp auf mehreren Rechnern. Dasselbe kleine Modell steht auf einem Einplatinenrechner und auf einem x86-Gast, ein größeres auf einem zweiten x86-Gast. Die Spracherkennung teilt sich den Gast mit dem kleinen x86-Modell, die Stimme hat einen eigenen.',
      en: 'The models run with llama.cpp on several machines. The same small model sits on a single-board computer and on an x86 guest, a larger one on a second x86 guest. Speech recognition shares its guest with the small x86 model, the voice has one of its own.',
    },
    {
      de: 'Ein Gateway auf Basis von LiteLLM steht vor den Modellen. Dienste fragen nach einer Absicht wie „schnell“ oder „gründlich“ statt nach einem Modellnamen. Jeder Dienst hat einen eigenen Schlüssel, und der legt fest, welche Modelle er überhaupt erreicht.',
      en: 'A gateway based on LiteLLM sits in front of the models. Services ask for an intent such as "fast" or "thorough" instead of a model name. Every service has its own key, and that key decides which models it can reach at all.',
    },
    {
      de: 'Zu jeder Absicht gehört eine Ersatzkette über andere Rechner. Läuft eine Anfrage in ihre Zeitgrenze, geht sie ohne zweiten Versuch an das nächste Glied.',
      en: 'Each intent has a fallback chain across other machines. When a request runs into its time limit, it goes to the next link without a second attempt.',
    },
    {
      de: 'Der Sprachweg läuft über Home Assistant. Ein Router beantwortet Hausbefehle direkt und gibt alles andere an das kleine Modell. Rechnet es nach acht Sekunden noch, fragt er das zweite Modell parallel und nimmt die erste Antwort. Aktionen mit Risiko legt er als Freigabe mit Ablaufzeit ab. Ausgeführt werden sie erst nach einer eigenen Bestätigung.',
      en: 'The voice path runs through Home Assistant. A router answers home commands directly and passes everything else to the small model. If it is still computing after eight seconds, the router asks the second model in parallel and takes the first answer. Risky actions are stored as an approval with an expiry time. They only run after a separate confirmation.',
    },
    {
      de: 'Vor der Stimme steht eine Warteschlange mit drei Vorrangstufen. Eine kurze Sprachantwort wartet damit nicht hinter einem langen Vorlesetext. Fällt die Stimme aus, spricht eine einfache Stimme auf dem Hausautomations-Rechner.',
      en: 'The voice has a queue with three priority levels in front of it. A short spoken answer therefore does not wait behind a long read-aloud text. If the voice fails, a simple voice on the home automation machine speaks instead.',
    },
    {
      de: 'Die Wissenssuche fragt eine Schnittstelle über die Wissensquellen ab, und ein Rangmodell ordnet die Treffer. Ein Modell im Cluster formuliert daraus die Antwort.',
      en: 'Knowledge search queries an interface across the knowledge sources, and a ranking model orders the hits. A model in the cluster writes the answer from them.',
    },
  ],
  architecture: {
    summary: {
      de: 'Oben die Abnehmer. Bots, Briefing und andere Hintergrunddienste gehen über das Gateway, das nach Schlüssel und Absicht ein Modell wählt und bei Ausfall die Kette entlanggeht. Sprachassistent und Wissenssuche sprechen ihre Modelle direkt an, weil dort ein Mensch auf die Antwort wartet. Unten die Rechner, alle im Haus bis auf einen gemieteten Server, der nur Bots und Nachrichten bedient.',
      en: 'At the top are the consumers. Bots, briefing and other background services go through the gateway, which picks a model by key and intent and walks down the chain on failure. The voice assistant and knowledge search address their models directly, because a person is waiting for the answer there. At the bottom are the machines, all in the house except one rented server that serves only bots and news.',
    },
    tiers: [
      {
        label: { de: 'Abnehmer', en: 'Consumers' },
        nodes: [
          {
            id: 'sprache',
            kind: 'edge',
            label: { de: 'Sprachassistent', en: 'Voice assistant' },
            note: { de: 'Weckwort · Home Assistant', en: 'wake word · Home Assistant' },
          },
          {
            id: 'suche',
            kind: 'edge',
            label: { de: 'Wissenssuche', en: 'Knowledge search' },
            note: { de: 'Antwort aus Treffern', en: 'answer from hits' },
          },
          {
            id: 'briefing',
            kind: 'edge',
            label: { de: 'Briefing', en: 'Briefing' },
            note: { de: 'Text und Audio', en: 'text and audio' },
          },
          {
            id: 'bots',
            kind: 'edge',
            label: { de: 'Bots und Hintergrunddienste', en: 'Bots and background services' },
          },
        ],
      },
      {
        label: { de: 'Vermittlung', en: 'Routing' },
        nodes: [
          {
            id: 'router',
            kind: 'core',
            label: { de: 'Sprachrouter', en: 'Voice router' },
            note: { de: 'Hausbefehle zuerst · Freigaben', en: 'home commands first · approvals' },
          },
          {
            id: 'wissen',
            kind: 'core',
            label: { de: 'Wissens-Schnittstelle', en: 'Knowledge interface' },
            note: { de: 'sucht und ordnet', en: 'searches and ranks' },
          },
          {
            id: 'gateway',
            kind: 'core',
            label: { de: 'Gateway', en: 'Gateway' },
            note: { de: 'Schlüssel je Dienst · Ersatzketten', en: 'key per service · fallback chains' },
          },
          {
            id: 'warteschlange',
            kind: 'core',
            label: { de: 'Sprachausgabe', en: 'Speech output' },
            note: { de: 'drei Vorrangstufen', en: 'three priority levels' },
          },
        ],
      },
      {
        label: { de: 'Modelle', en: 'Models' },
        nodes: [
          {
            id: 'klein-arm',
            kind: 'consumer',
            label: { de: 'Kleines Modell', en: 'Small model' },
            note: { de: 'Einplatinenrechner', en: 'single-board computer' },
          },
          {
            id: 'klein-x86',
            kind: 'consumer',
            label: { de: 'Kleines Modell', en: 'Small model' },
            note: { de: 'x86-Gast · Erkennung · Rangmodell', en: 'x86 guest · recognition · ranking' },
          },
          {
            id: 'gross',
            kind: 'consumer',
            label: { de: 'Größeres Modell', en: 'Larger model' },
            note: { de: 'x86-Gast · gründlich', en: 'x86 guest · thorough' },
          },
          {
            id: 'stimme',
            kind: 'consumer',
            label: { de: 'Stimme', en: 'Voice' },
            note: { de: 'x86-Gast', en: 'x86 guest' },
          },
          {
            id: 'gemietet',
            kind: 'data',
            label: { de: 'Mittleres Modell', en: 'Medium model' },
            note: { de: 'gemieteter Server · nur Bots und Nachrichten', en: 'rented server · bots and news only' },
          },
        ],
      },
    ],
    flows: [
      { from: 'sprache', to: 'router' },
      { from: 'router', to: 'klein-arm', label: { de: 'zuerst', en: 'first' } },
      { from: 'router', to: 'klein-x86', label: { de: 'nach 8 s parallel', en: 'in parallel after 8 s' } },
      { from: 'router', to: 'warteschlange', label: { de: 'Antwort', en: 'answer' } },
      { from: 'warteschlange', to: 'stimme' },
      { from: 'suche', to: 'wissen' },
      { from: 'wissen', to: 'klein-x86', label: { de: 'Treffer', en: 'hits' } },
      { from: 'briefing', to: 'gateway', label: { de: 'gründlich', en: 'thorough' } },
      { from: 'briefing', to: 'warteschlange', label: { de: 'vorab vertont', en: 'pre-rendered' } },
      { from: 'bots', to: 'gateway' },
      { from: 'gateway', to: 'gross' },
      { from: 'gateway', to: 'gemietet', label: { de: 'nur Bots', en: 'bots only' } },
      { from: 'gemietet', to: 'gross', label: { de: 'Ersatz', en: 'fallback' } },
      { from: 'gross', to: 'klein-x86', label: { de: 'Ersatz', en: 'fallback' } },
      { from: 'klein-x86', to: 'klein-arm', label: { de: 'Ersatz', en: 'fallback' } },
    ],
  },
  result: [
    {
      de: 'In den Aufrufprotokollen des Gateways steht kein Aufruf an einen KI-Anbieter. Die Cloud-Einträge stehen noch im Rezept, aber kein Dienst nutzt sie, und kein Modell im Haus weicht auf sie aus.',
      en: 'The gateway\'s call logs contain no call to an AI provider. The cloud entries are still in the recipe, but no service uses them, and no model in the house falls back to them.',
    },
    {
      de: 'Fällt ein Rechner aus, antwortet der nächste in der Kette. Der Dienst bekommt eine Antwort und merkt den Wechsel nur an der Wartezeit.',
      en: 'If a machine fails, the next one in the chain answers. The service gets an answer and only notices the switch in the waiting time.',
    },
    {
      de: 'Sprachassistent, Wissenssuche und Briefing laufen ganz im Haus. Der gemietete Server bedient nur Bots und Nachrichten, die ohnehin mit dem Internet sprechen.',
      en: 'The voice assistant, knowledge search and briefing run entirely in the house. The rented server serves only bots and news, which talk to the internet anyway.',
    },
  ],
  decisions: [
    {
      title: { de: 'Private Dienste erreichen den gemieteten Server nicht', en: 'Private services cannot reach the rented server' },
      body: {
        de: 'Das mittlere Modell auf dem gemieteten Server ist schneller als die kleinen im Haus. Termine und Fragen an den Assistenten sollen trotzdem nicht dorthin. Ihre Schlüssel enthalten das Modell deshalb nicht. Die Regel steht damit im Gateway und nicht in einer Variable des Dienstes.',
        en: 'The medium model on the rented server is faster than the small ones in the house. Appointments and questions to the assistant should still not go there. So their keys do not include that model. The rule therefore lives in the gateway and not in a variable of the service.',
      },
    },
    {
      title: { de: 'Sprache wartet nicht auf eine Kette', en: 'Speech does not wait for a chain' },
      body: {
        de: 'Eine Ersatzkette wechselt erst, wenn eine Zeitgrenze abgelaufen ist. Bei einem Sprachbefehl steht in dieser Zeit ein Mensch im Raum und wartet. Der Router startet das zweite Modell deshalb schon nach acht Sekunden parallel. Gewonnen hat, wer zuerst antwortet.',
        en: 'A fallback chain only switches once a time limit has run out. With a voice command, a person is standing there waiting during that time. So the router starts the second model in parallel after eight seconds already. Whichever answers first wins.',
      },
    },
    {
      title: { de: 'Eine Zeitüberschreitung geht sofort weiter', en: 'A timeout moves on at once' },
      body: {
        de: 'Bis November wiederholte das Gateway eine Anfrage nach einer Zeitüberschreitung einmal. Hing ein Modell, wartete der Dienst zweimal fünf Minuten, bevor die Kette griff. Heute geht die Anfrage nach der ersten Zeitüberschreitung an das nächste Glied. Nur Verbindungsfehler bekommen noch einen zweiten Versuch.',
        en: 'Until November the gateway retried a request once after a timeout. If a model hung, the service waited five minutes twice before the chain took over. Today the request goes to the next link after the first timeout. Only connection errors still get a second attempt.',
      },
    },
    {
      title: { de: 'Ketten ohne Rückweg', en: 'Chains without a way back' },
      body: {
        de: 'Jede Kette läuft nur nach unten und endet auf einem kleinen Modell im Haus, das auf nichts mehr verweist. Ein früherer Eintrag zeigte zurück auf ein früheres Glied. Zwei Modelle reichten eine Anfrage danach minutenlang hin und her.',
        en: 'Every chain only runs downwards and ends on a small model in the house that points to nothing further. An earlier entry pointed back to an earlier link. Two models then passed a request back and forth for minutes.',
      },
    },
    {
      title: { de: 'Das Briefing nimmt das größere Modell', en: 'The briefing uses the larger model' },
      body: {
        de: 'Ein Briefing zum Anhören besteht zu einem guten Teil aus Uhrzeiten. Das kleine Modell gab sie im Test ungenau wieder. Das größere übernahm sie exakt, deshalb beginnt die Kette des Briefings dort.',
        en: 'A briefing meant for listening consists largely of times of day. The small model rendered them inaccurately in testing. The larger one carried them over exactly, so the briefing\'s chain starts there.',
      },
    },
  ],
  metrics: [
    {
      label: { de: 'Aufrufe an KI-Anbieter', en: 'Calls to AI providers' },
      value: { de: 'keine', en: 'none' },
    },
    {
      label: { de: 'Längste Ersatzkette', en: 'Longest fallback chain' },
      value: { de: 'vier Stufen, Ende im Haus', en: 'four steps, ending in the house' },
    },
    {
      label: { de: 'Sprachausgabe', en: 'Speech output' },
      value: { de: 'drei Vorrangstufen', en: 'three priority levels' },
    },
  ],
  timeline: [
    {
      when: { de: 'Juni 2026', en: 'June 2026' },
      what: { de: 'Sprachrouter vor Home Assistant, Spracherkennung auf x86 im Cluster', en: 'Voice router in front of Home Assistant, speech recognition on x86 in the cluster' },
    },
    {
      when: { de: 'Juli 2026', en: 'July 2026' },
      what: { de: 'Gateway mit Schlüssel je Dienst, Umzug in einen Gast im Cluster, Antwort in der Wissenssuche', en: 'Gateway with a key per service, move into a cluster guest, answers in knowledge search' },
    },
    {
      when: { de: 'August 2026', en: 'August 2026' },
      what: { de: 'Warteschlange vor der Stimme, Bots zuerst auf eigenen Modellen statt bei einem Anbieter', en: 'Queue in front of the voice, bots on my own models first instead of a provider' },
    },
    {
      when: { de: 'September 2026', en: 'September 2026' },
      what: { de: 'Cloud-Modelle aus allen Ketten genommen', en: 'Cloud models taken out of every chain' },
    },
    {
      when: { de: 'November 2026', en: 'November 2026' },
      what: { de: 'Zeitüberschreitung geht sofort in die Kette, verschlüsselter Weg zum Gateway', en: 'Timeouts go straight into the chain, encrypted route to the gateway' },
    },
  ],
  limits: [
    {
      de: 'Die Rechner sind klein. Eine längere Antwort braucht auf einem kleinen Modell eine Minute und mehr, deshalb hängt nichts Zeitkritisches an langen Texten.',
      en: 'The machines are small. A longer answer takes a minute or more on a small model, so nothing time-critical depends on long texts.',
    },
    {
      de: 'Kein Modell im Haus versteht Bilder.',
      en: 'No model in the house understands images.',
    },
    {
      de: 'Die Wissenssuche hängt an einem einzigen Modell. Fällt es aus, zeigt sie die Treffer ohne Antwort.',
      en: 'Knowledge search depends on a single model. If it fails, it shows the hits without an answer.',
    },
  ],
};

export default lokaleKi;
