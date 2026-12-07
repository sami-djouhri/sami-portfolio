import type { Fallstudie } from './typ';

const newsEngine: Fallstudie = {
  problem: {
    de: 'Wer mehrere Nachrichtenquellen ernst nimmt, ertrinkt in Dubletten. Dasselbe Ereignis erscheint zehnfach, in mehreren Sprachen, mit unterschiedlichem Dreh. Ein Aggregator, der Artikel zählt, belohnt den lautesten Einzelbeitrag statt des am breitesten belegten Sachverhalts. Die naheliegende Abhilfe, jeden Schritt einem großen Sprachmodell zu geben, kostet im Dauerbetrieb bei jedem Artikel Geld oder Rechenzeit, und die Zahl der Artikel wächst von selbst.',
    en: 'Take several news sources seriously and you drown in duplicates. The same event shows up ten times, in several languages, each with its own spin. An aggregator that counts articles rewards the loudest single piece rather than the most widely reported fact. The obvious fix, handing every step to a large language model, costs money or compute time on every article in continuous operation, and the number of articles grows by itself.',
  },
  approach: [],
  result: [],
  decisions: [],
  metrics: [
    {
      label: { de: 'Cloud-Aufrufe', en: 'Cloud calls' },
      value: { de: 'keine seit Mitte September', en: 'none since mid-September' },
    },
    {
      label: { de: 'Abnehmer', en: 'Consumers' },
      value: { de: 'sechs, auf einer Engine', en: 'six, on one engine' },
    },
    {
      label: { de: 'Bündelung', en: 'Clustering' },
      value: { de: 'eigene Vektoren, sprachübergreifend', en: 'own vectors, cross-language' },
    },
    {
      label: { de: 'Tests', en: 'Tests' },
      value: { de: 'über 200 Testfunktionen', en: 'over 200 test functions' },
    },
  ],
};

export default newsEngine;
