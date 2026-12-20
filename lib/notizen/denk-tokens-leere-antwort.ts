import type { Notiz } from './typ';

export const denkTokensLeereAntwort: Notiz = {
  slug: 'denk-tokens-leere-antwort',
  datum: '2026-08-28',
  art: 'falle',
  schlagworte: ['llama.cpp', 'gpt-oss', 'llm'],
  titel: {
    de: 'Ein Sprachmodell mit Denkphase antwortet leer, ohne Fehler',
    en: 'A reasoning model returns an empty answer, without an error',
  },
  kurz: {
    de: 'gpt-oss, Qwen3.5 und Gemma 4 ziehen ihre Denk-Tokens aus demselben `max_tokens` wie die Antwort. Ist das Budget knapp, kommt HTTP 200 mit leerem `content` zurück.',
    en: 'gpt-oss, Qwen3.5 and Gemma 4 take their reasoning tokens from the same `max_tokens` as the answer. With a tight budget the server returns HTTP 200 with an empty `content`.',
  },
  bloecke: [
    { typ: 'titel', text: { de: 'Der Befund', en: 'What was found' } },
    {
      typ: 'absatz',
      text: {
        de: 'Beim Wechsel auf gpt-oss-20b mit llama.cpp bekamen einige Fragen eine leere Antwort. Der Dienst war `healthy`, die Logs waren sauber, der Durchsatz stimmte.',
        en: 'After switching to gpt-oss-20b on llama.cpp, some questions got an empty answer. The service was `healthy`, the logs were clean and the throughput was as expected.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Mit der Vorgabe `reasoning_effort: medium` dachte das Modell bei 400 Token Budget 1793 Zeichen lang nach. Danach war das Budget aufgebraucht, und für die Antwort blieb nichts. Gemma 4 lieferte mit seiner Vorgabe bei drei von vier Fragen ebenfalls nichts.',
        en: 'With the default `reasoning_effort: medium` and a budget of 400 tokens, the model spent 1793 characters on reasoning. After that the budget was used up and nothing was left for the answer. Gemma 4 with its default settings also returned nothing for three out of four questions.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Das sieht nicht nach einem Fehler aus. Ein Bot schickt dann eine leere Nachricht, und das fällt erst auf, wenn sich jemand beschwert.',
        en: 'This does not look like an error. A bot then sends an empty message, and nobody notices until someone complains.',
      },
    },
    { typ: 'titel', text: { de: 'Abhilfe', en: 'Fix' } },
    {
      typ: 'absatz',
      text: {
        de: 'Die Denkphase am Server begrenzen. Dann kann kein Aufrufer es vergessen. Mit `reasoning_effort: low` dachte gpt-oss nur noch 105 Zeichen lang nach, die Antwort war vollständig und kam nach 49 statt 85 Sekunden.',
        en: 'Limit the reasoning on the server. Then no caller can forget it. With `reasoning_effort: low`, gpt-oss reasoned for only 105 characters, the answer was complete and arrived after 49 instead of 85 seconds.',
      },
    },
    {
      typ: 'code',
      code: '# gpt-oss\nllama-server ... --chat-template-kwargs \'{"reasoning_effort":"low"}\'\n\n# Qwen3.5, Gemma 4\nllama-server ... --reasoning-budget 0',
    },
    {
      typ: 'absatz',
      text: {
        de: 'In einer Compose-Datei gehört der Befehl in die Listenform, weil das Argument JSON enthält. In einer einzigen Zeichenkette gehen die Anführungszeichen beim Zerlegen verloren.',
        en: 'In a Compose file the command belongs in list form, because the argument contains JSON. In a single string the quotes get lost when the command is split.',
      },
    },
    { typ: 'titel', text: { de: 'Prüfen', en: 'How to check' } },
    {
      typ: 'liste',
      punkte: [
        {
          de: 'Vor einem Modellwechsel in `tokenizer_config.json` nach `enable_thinking` oder `<think>` suchen. Ein Treffer heißt: das Modell hat eine Denkphase.',
          en: 'Before switching models, search `tokenizer_config.json` for `enable_thinking` or `<think>`. A match means the model has a reasoning phase.',
        },
        {
          de: 'Nach dem Wechsel eine Probe mit dem knappsten `max_tokens` schicken, das ein Aufrufer wirklich nutzt, und prüfen, dass `content` nicht leer ist.',
          en: 'After the switch, send a test request with the smallest `max_tokens` any caller really uses, and check that `content` is not empty.',
        },
      ],
    },
  ],
};
