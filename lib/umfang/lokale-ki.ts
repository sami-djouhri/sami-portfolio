import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'lokale-ki',
  stand: '2026-12-09',
  bereiche: [
    {
      titel: { de: 'Modelle im Haus', en: 'Models in the house' },
      punkte: [
        { de: 'Offene Sprachmodelle laufen mit llama.cpp auf einem Einplatinenrechner und auf Gästen im x86-Cluster.', en: 'Open language models run with llama.cpp on a single-board computer and on guests in the x86 cluster.' },
        { de: 'Dasselbe kleine Modell steht auf zwei Rechnern, ein größeres Modell auf einem eigenen Gast.', en: 'The same small model is installed on two machines, and a larger model runs on a guest of its own.' },
        { de: 'Ein mittleres Modell auf dem gemieteten Server bedient nur Bots und Nachrichten.', en: 'A medium-sized model on the rented server serves only the bots and the news.' },
        { de: 'BGE-M3 erzeugt die Einbettungen für die Vektorsuche.', en: 'BGE-M3 produces the embeddings for vector search.' },
        { de: 'Ein Reranker ordnet Suchtreffer neu und kommt mit deutschem Text gut zurecht.', en: 'A reranker reorders search hits and handles German text well.' },
        { de: 'Im normalen Betrieb geht kein Aufruf an einen KI-Anbieter.', en: 'In normal operation no call goes to an AI provider.' },
      ],
    },
    {
      titel: { de: 'Gateway', en: 'Gateway' },
      satz: { de: 'Ein LiteLLM-Proxy ist der eine Zugang für alle Hintergrunddienste.', en: 'A LiteLLM proxy is the single access point for all background services.' },
      punkte: [
        { de: 'Dienste fragen nach einer Absicht wie schnell, gründlich oder groß, das Gateway wählt das Modell.', en: 'Services ask for an intent such as fast, thorough or large, and the gateway picks the model.' },
        { de: 'Jeder Dienst hat einen eigenen Schlüssel, der festlegt, welche Modelle er erreicht.', en: 'Every service has its own key, which defines the models it can reach.' },
        { de: 'Private Dienste wie Kalender und Assistent erreichen das Modell auf dem gemieteten Server nicht.', en: 'Private services such as the calendar and the assistant cannot reach the model on the rented server.' },
        { de: 'Jede Absicht hat eine Ersatzkette über andere Rechner, die immer im Haus endet.', en: 'Every intent has a fallback chain across other machines that always ends inside the house.' },
        { de: 'Nach einer Zeitüberschreitung geht die Anfrage ohne zweiten Versuch an das nächste Glied.', en: 'After a timeout the request moves to the next link without a second attempt.' },
        { de: 'Neben dem Klartext-Zugang gibt es einen Weg über HTTPS mit einem Zertifikat der eigenen Zertifizierungsstelle.', en: 'Besides the plain access there is an HTTPS route with a certificate from my own certificate authority.' },
        { de: 'Jeder Aufruf wird mit Dienst, Modell und Ergebnis protokolliert.', en: 'Every call is logged with service, model and outcome.' },
      ],
    },
    {
      titel: { de: 'Sprachassistent', en: 'Voice assistant' },
      punkte: [
        { de: 'openWakeWord erkennt das Weckwort, Home Assistant nimmt den Satz auf.', en: 'openWakeWord detects the wake word, and Home Assistant records the sentence.' },
        { de: 'Eine Wyoming-Brücke schickt die Aufnahme über TLS an Parakeet und gibt den Text zurück.', en: 'A Wyoming bridge sends the recording over TLS to Parakeet and returns the text.' },
        { de: 'Uhrzeit, Datum, Gerätestatus und einfache Temperaturfragen beantwortet ein Router direkt.', en: 'A router answers time, date, device status and simple temperature questions directly.' },
        { de: 'Alles andere geht an das kleine Modell, nach acht Sekunden fragt der Router das zweite Modell parallel.', en: 'Everything else goes to the small model, and after eight seconds the router asks the second model in parallel.' },
        { de: 'Fällt der Assistenzkern aus, antwortet weiter das lokale Modell oder ein fester Text.', en: 'If the assistant core fails, the local model or a fixed text still gives an answer.' },
      ],
    },
    {
      titel: { de: 'Werkzeuge und Freigaben', en: 'Tools and approvals' },
      punkte: [
        { de: 'Der Assistent liest Termine, legt neue an und schlägt Verschiebungen vor.', en: 'The assistant reads appointments, creates new ones and proposes moving them.' },
        { de: 'Er fragt Zustände in Home Assistant ab und ruft dort Dienste auf.', en: 'It queries states in Home Assistant and calls services there.' },
        { de: 'Er nennt das Wetter und durchsucht die Chronik des Hauses und die Wissensquellen.', en: 'It gives the weather and searches the house chronicle and the knowledge sources.' },
        { de: 'Jedes Werkzeug hat eine Risikostufe, eine Zeitgrenze und ein Protokoll.', en: 'Every tool has a risk level, a time limit and a log.' },
        { de: 'Aktionen mit Risiko wie ein Container-Neustart warten als Freigabe mit Ablaufzeit auf eine Bestätigung.', en: 'Risky actions such as restarting a container wait as an approval with an expiry time until they are confirmed.' },
      ],
    },
    {
      titel: { de: 'Stimme', en: 'Voice output' },
      punkte: [
        { de: 'Ein TTS-Gateway ist die eine Adresse für jede Sprachausgabe im Haus.', en: 'A TTS gateway is the single address for every speech output in the house.' },
        { de: 'Vorgabe ist Kokoro mit einer weiblichen Stimme, Piper bleibt als schneller Rückweg.', en: 'The default is Kokoro with a female voice, and Piper stays available as a fast fallback.' },
        { de: 'Eine Warteschlange mit drei Vorrangstufen lässt kurze Antworten vor langen Vorlesetexten laufen.', en: 'A queue with three priority levels lets short answers go ahead of long texts being read aloud.' },
        { de: 'Lange Texte werden in Abschnitte geteilt und als eine Audiodatei zusammengesetzt.', en: 'Long texts are split into sections and joined into one audio file.' },
        { de: 'Jede Antwort nennt im Kopf, welcher Sprachdienst sie erzeugt hat.', en: 'Every response states in a header which speech engine produced it.' },
      ],
    },
    {
      titel: { de: 'Wofür es genutzt wird', en: 'What it is used for' },
      punkte: [
        { de: 'Die Wissenssuche antwortet auf eine Frage mit Belegziffern zu den gefundenen Treffern.', en: 'The knowledge search answers a question with numbered references to the hits it found.' },
        { de: 'Das tägliche Briefing entsteht mit dem größeren Modell und wird vorab vertont.', en: 'The daily briefing is written with the larger model and turned into audio in advance.' },
        { de: 'Discord-Bots beantworten Fragen aus ihrem eigenen Wissen über das Gateway.', en: 'Discord bots answer questions from their own knowledge through the gateway.' },
        { de: 'Die Nachrichten-Engine fasst Meldungen über das Gateway zusammen.', en: 'The news engine summarizes stories through the gateway.' },
        { de: 'Aufgaben ohne Zeitdruck laufen über eine Warteschlange, sobald der Rechner wenig Last hat.', en: 'Tasks without time pressure go through a queue whenever the machine has little load.' },
      ],
    },
    {
      titel: { de: 'Qualität und Wächter', en: 'Quality and watchers' },
      punkte: [
        { de: 'Jede Woche prüft ein fester Satz Testfragen, ob die Antworten gut bleiben.', en: 'Every week a fixed set of test questions checks that the answers stay good.' },
        { de: 'Ein Wächter meldet Dienste, die das Gateway aufrufen und keine Antwort bekommen.', en: 'A watcher reports services that call the gateway and get no answer.' },
        { de: 'Ein täglicher Bericht fasst die Aufrufe je Dienst und Modell zusammen.', en: 'A daily report sums up the calls per service and model.' },
      ],
    },
  ],
};
