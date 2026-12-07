import type { Fallstudie } from './typ';

const wissen: Fallstudie = {
  steckbrief: {
    beschreibung: {
      de: 'Eine Suche für das Wissen im Haus, die auf eine Frage direkt antwortet. Die Antwort schreibt ein Sprachmodell im Haus, jeder Satz trägt eine Ziffer auf seine Quelle. Dahinter hängen Lexikon, Karte, Bücher, Rezepte, Filmdaten und eigene Dokumente und Notizen.',
      en: 'A search for the knowledge at home that answers a question directly. The answer is written by a language model at home, and every sentence carries a number pointing to its source. Behind it sit the encyclopedia, the map, books, recipes, film data and my own documents and notes.',
    },
    funktionen: [
      {
        de: 'Eine Eingabe liefert eine kurze Antwort mit Belegziffern, darunter die Treffer aus allen Beständen.',
        en: 'One input returns a short answer with source numbers, and below it the hits from all collections.',
      },
      {
        de: 'Ein Satz, der mit seiner Quelle keinen Sachbegriff teilt, verliert die Ziffer und wird als nicht belegt markiert.',
        en: 'A sentence that shares no subject term with its source loses its number and is marked as unsupported.',
      },
      {
        de: 'Die Karte findet Adressen mit Hausnummer, rechnet Routen und zeigt Abfahrten im Nahverkehr.',
        en: 'The map finds addresses with house numbers, computes routes and shows local transport departures.',
      },
      {
        de: 'Die Bibliothek liest vor, schlägt Wörter im Lexikon nach und findet Sätze im Text.',
        en: 'The library reads aloud, looks words up in the encyclopedia and finds sentences in the text.',
      },
      {
        de: 'Apps für Wissen, Karte und Bibliothek nehmen Pakete aufs Telefon mit und schlagen auch ohne Netz nach.',
        en: 'Apps for knowledge, map and library carry packages onto the phone and look things up without a network.',
      },
    ],
    umfang: {
      de: 'Öffentliche Bestände in der Größenordnung einer Wikipedia mit Bildern und aller Adressen Deutschlands mit Hausnummer, dazu eigene Dokumente und Notizen. Verteilt auf mehrere Rechner im Haus.',
      en: 'Public collections on the scale of a Wikipedia with images and every address in Germany with a house number, plus my own documents and notes. Spread across several machines at home.',
    },
    entschieden: {
      de: 'Wissen aus den Apps wandert in Vaults, also Ordner mit Dateien neben der App. Die Suche liest nur die Vaults und fragt nie eine App. So bleibt das Wissen lesbar, wenn die App steht, und mehrere Leser teilen denselben Bestand.',
      en: 'Knowledge from the apps moves into vaults, meaning folders of files next to the app. The search reads only the vaults and never asks an app. That way the knowledge stays readable when the app is down, and several readers share the same collection.',
    },
    laeuft: {
      de: 'Seit Juni 2026 in Stufen gewachsen. Seit November 2026 antwortet die Eingabe mit Belegen statt mit einer Trefferliste.',
      en: 'Grown in stages since June 2026. Since November 2026 the input answers with sources instead of a list of hits.',
    },
  },
  problem: {
    de: 'Wer etwas nachschlägt, fragt normalerweise eine Suchmaschine draußen. Fällt die Leitung aus, ist das Wissen weg, und nebenbei sieht ein Anbieter jede Frage. Im Haus lag das Wissen dagegen verstreut: das Lexikon in einem Archiv, Adressen in der Karte, Rezepte in einer App, Bücher in einer Bibliothek. Jede Stelle hatte ihre eigene Suche. Ich wollte ein privates Google für das Wissen im Haus, das auf die Frage gleich antwortet.',
    en: 'Looking something up normally means asking a search engine outside. If the line goes down, the knowledge is gone, and on the side a provider sees every question. At home the knowledge was scattered instead: the encyclopedia in an archive, addresses in the map, recipes in an app, books in a library. Each place had its own search. I wanted a private Google for the knowledge at home that answers the question right away.',
  },
  approach: [
    {
      de: 'Jeder Bestand liegt als Vault vor. Öffentliche Daten kommen als Abzug ins Haus, etwa Wikipedia und Wörterbuch über Kiwix, Adressen aus OpenStreetMap, Filmdaten aus den IMDb-Gesamtdateien, Musik aus MusicBrainz, Buchkatalog aus der Deutschen Nationalbibliothek und Spiele aus Wikidata. Rezepte und Pflanzenwissen sind handgepflegte Markdown-Notizen unter Versionskontrolle.',
      en: 'Every collection exists as a vault. Public data comes into the house as a snapshot, such as Wikipedia and a dictionary through Kiwix, addresses from OpenStreetMap, film data from the IMDb bulk files, music from MusicBrainz, a book catalogue from the German National Library and games from Wikidata. Recipes and plant knowledge are hand-maintained Markdown notes under version control.',
    },
    {
      de: 'Die Apps lesen aus den Vaults oder füllen sie. MealPrep baut seinen Rezeptkatalog aus dem Rezept-Vault. Die Medien-App erzeugt den Vault mit Filmdaten und gibt dabei nur öffentliche Angaben weiter. Was jemand besitzt, bleibt in der App.',
      en: 'The apps read from the vaults or fill them. MealPrep builds its recipe catalogue from the recipe vault. The media app produces the film data vault and passes on public details only. What someone owns stays in the app.',
    },
    {
      de: 'Ein neuer Vault bietet drei Routen an: suchen, einen Eintrag holen und seinen Stand melden. Dann reicht eine Zeile in der Konfiguration der Suche. Ältere Bestände hängen über einen eigenen Adapter.',
      en: 'A new vault offers three routes: search, fetch one entry and report its state. One line in the search configuration is then enough. Older collections are connected through an adapter of their own.',
    },
    {
      de: 'Eine Frage geht an alle Bestände gleichzeitig, jeder mit eigener Frist. Nach gut einer Sekunde stehen die ersten Treffer da. Danach ordnet ein Modell im Haus Frage und Treffer zusammen neu. Schlafende Dienste werden dabei geweckt, und eine halbe Antwort wird als halb gekennzeichnet.',
      en: 'A question goes to all collections at the same time, each with its own time limit. After a little over a second the first hits are shown. After that a model at home scores question and hits together and reorders them. Sleeping services are woken on the way, and a partial answer is marked as partial.',
    },
    {
      de: 'Aus den besten Treffern schreibt ein kleines Sprachmodell im Haus die Antwort. Steht zum Hauptwort der Frage ein passender Lexikonartikel bereit, wird sein Anfang als Kasten in die Antwort gesetzt. Was nicht aus den Beständen stammt, kennzeichnet das Modell selbst.',
      en: 'A small language model at home writes the answer from the best hits. If a matching encyclopedia article exists for the main noun of the question, its opening is set into the answer as a box. The model marks anything that does not come from the collections itself.',
    },
    {
      de: 'Karte und Bibliothek sind eigene Anwendungen im selben System. Die Karte zeichnet eine Vektorkarte im Browser und fragt Adresssuche, Routen und Fahrplan bei eigenen Diensten. Die Bibliothek nutzt das Lexikon für Wörterbuch und Kurzbiografien der Verfasser und den Buchkatalog für Sachgruppen und Schlagwörter.',
      en: 'Map and library are applications of their own within the same system. The map draws a vector map in the browser and asks dedicated services for address search, routes and timetable. The library uses the encyclopedia for its dictionary and for short author biographies, and the book catalogue for subject groups and keywords.',
    },
    {
      de: 'Fürs Telefon werden nachts Pakete gebaut, etwa Rezepte, Pflanzen und Lernstoff als kleine Datenbanken. Ohne Netz durchsucht die Wissen-App diese Pakete und gibt aus dem Lexikon eine Kurzantwort nach denselben Regeln wie der Dienst.',
      en: 'Packages for the phone are built every night, such as recipes, plants and learning material as small databases. Without a network the knowledge app searches these packages and gives a short answer from the encyclopedia by the same rules as the service.',
    },
  ],
  architecture: {
    summary: {
      de: 'Browser und Apps stellen die Frage an eine Stelle. Die Wissenssuche fragt alle Vaults gleichzeitig und ordnet die Treffer im Haus neu. Daraus schreibt ein lokales Sprachmodell die Antwort, und eine Prüfung hält jeden Satz gegen seine Quelle. Karte und Bibliothek lesen dieselben Vaults direkt. Die Apps im Haus füllen Vaults oder lesen aus ihnen.',
      en: 'Browser and apps put the question to one place. The knowledge search asks all vaults at the same time and reorders the hits at home. A local language model writes the answer from them, and a check holds every sentence against its source. Map and library read the same vaults directly. The apps at home fill vaults or read from them.',
    },
    tiers: [
      {
        label: { de: 'Zugang', en: 'Access' },
        nodes: [
          {
            id: 'frage',
            kind: 'edge',
            label: { de: 'Eine Eingabe', en: 'One input' },
            note: { de: 'Browser und Wissen-App', en: 'browser and knowledge app' },
          },
          {
            id: 'apps',
            kind: 'edge',
            label: { de: 'Apps fürs Telefon', en: 'Phone apps' },
            note: { de: 'Pakete für ohne Netz', en: 'packages for offline use' },
          },
        ],
      },
      {
        label: { de: 'Antwort', en: 'Answer' },
        nodes: [
          {
            id: 'antwort',
            kind: 'core',
            label: { de: 'Antwort mit Belegen', en: 'Answer with sources' },
            note: { de: 'Sprachmodell im Haus', en: 'language model at home' },
          },
          {
            id: 'pruefung',
            kind: 'core',
            label: { de: 'Ziffernprüfung', en: 'Number check' },
            note: { de: 'Satz gegen Quelle', en: 'sentence against source' },
          },
        ],
      },
      {
        label: { de: 'Suche', en: 'Search' },
        nodes: [
          {
            id: 'suche',
            kind: 'core',
            label: { de: 'Wissenssuche', en: 'Knowledge search' },
            note: { de: 'alle Vaults gleichzeitig', en: 'all vaults at once' },
          },
          {
            id: 'ordnung',
            kind: 'core',
            label: { de: 'Nachsortierung', en: 'Reordering' },
            note: { de: 'Modell im Haus', en: 'model at home' },
          },
        ],
      },
      {
        label: { de: 'Anwendungen', en: 'Applications' },
        nodes: [
          {
            id: 'karte',
            kind: 'consumer',
            label: { de: 'Karte', en: 'Map' },
            note: { de: 'Adressen · Routen · Fahrplan', en: 'addresses · routes · timetable' },
          },
          {
            id: 'leser',
            kind: 'consumer',
            label: { de: 'Bibliothek', en: 'Library' },
            note: { de: 'lesen · vorlesen · nachschlagen', en: 'read · read aloud · look up' },
          },
        ],
      },
      {
        label: { de: 'Vaults', en: 'Vaults' },
        nodes: [
          {
            id: 'lexikon',
            kind: 'data',
            label: { de: 'Lexikon', en: 'Encyclopedia' },
            note: { de: 'Kiwix', en: 'Kiwix' },
          },
          {
            id: 'orte',
            kind: 'data',
            label: { de: 'Orte und Adressen', en: 'Places and addresses' },
            note: { de: 'OpenStreetMap', en: 'OpenStreetMap' },
          },
          {
            id: 'kataloge',
            kind: 'data',
            label: { de: 'Filme · Musik · Bücher · Spiele', en: 'Films · music · books · games' },
            note: { de: 'öffentliche Kataloge', en: 'public catalogues' },
          },
          {
            id: 'notizen',
            kind: 'data',
            label: { de: 'Rezepte · Pflanzen', en: 'Recipes · plants' },
            note: { de: 'Markdown, handgepflegt', en: 'Markdown, maintained by hand' },
          },
          {
            id: 'regal',
            kind: 'data',
            label: { de: 'Bücherregal', en: 'Bookshelf' },
          },
          {
            id: 'eigen',
            kind: 'data',
            label: { de: 'Eigene Dokumente und Notizen', en: 'My own documents and notes' },
          },
        ],
      },
      {
        label: { de: 'Apps im Haus', en: 'Apps at home' },
        nodes: [
          {
            id: 'medien',
            kind: 'consumer',
            label: { de: 'Medien', en: 'Media' },
            note: { de: 'liefert Filmdaten', en: 'supplies film data' },
          },
          {
            id: 'mealprep',
            kind: 'consumer',
            label: { de: 'MealPrep', en: 'MealPrep' },
            note: { de: 'liest Rezepte', en: 'reads recipes' },
          },
        ],
      },
    ],
    flows: [
      { from: 'frage', to: 'antwort', label: { de: 'Frage', en: 'question' } },
      { from: 'antwort', to: 'suche' },
      { from: 'suche', to: 'lexikon' },
      { from: 'suche', to: 'orte' },
      { from: 'suche', to: 'kataloge' },
      { from: 'suche', to: 'notizen' },
      { from: 'suche', to: 'regal' },
      { from: 'suche', to: 'eigen' },
      { from: 'suche', to: 'ordnung', label: { de: 'Treffer', en: 'hits' } },
      { from: 'ordnung', to: 'antwort', label: { de: 'Belege', en: 'sources' } },
      { from: 'antwort', to: 'pruefung' },
      { from: 'pruefung', to: 'frage', label: { de: 'Antwort', en: 'answer' } },
      { from: 'apps', to: 'karte' },
      { from: 'apps', to: 'leser' },
      { from: 'karte', to: 'orte' },
      { from: 'leser', to: 'regal' },
      { from: 'leser', to: 'lexikon', label: { de: 'Wörterbuch', en: 'dictionary' } },
      { from: 'medien', to: 'kataloge', label: { de: 'baut', en: 'builds' } },
      { from: 'notizen', to: 'mealprep', label: { de: 'Katalog', en: 'catalogue' } },
    ],
  },
  result: [
    {
      de: 'Lexikon, Karte, Routen, Fahrplan, Bücher und die Antwort selbst funktionieren ohne Leitung nach draußen. Niemand außerhalb sieht eine Frage.',
      en: 'Encyclopedia, map, routes, timetable, books and the answer itself work without a line to the outside. Nobody outside sees a question.',
    },
    {
      de: 'Eine Frage zum Tomatengießen, zum Blutdruck oder zu einer Anleitung bekommt einen Absatz mit Ziffern. Klickt man eine Ziffer an, öffnet sich die Stelle in ihrem Bestand.',
      en: 'A question about watering tomatoes, blood pressure or a guide gets a paragraph with numbers. Clicking a number opens the passage in its collection.',
    },
    {
      de: 'Seit dem Vault-Muster ist ein neuer Bestand eine Zeile in der Konfiguration. Dieselben Daten erreichen Suche, Apps und Telefonpakete, ohne dass eine App angefasst wird.',
      en: 'Since the vault pattern, a new collection is one line in the configuration. The same data reaches search, apps and phone packages without touching an app.',
    },
    {
      de: 'Über 19 Millionen Adressen mit Hausnummer aus OpenStreetMap stehen in einem eigenen Index. Er ist klein genug für die Hardware im Haus, die verbreitete Standardlösung braucht ein Vielfaches an Arbeitsspeicher.',
      en: 'More than 19 million addresses with house numbers from OpenStreetMap sit in an index of its own. It is small enough for the hardware at home, while the common off-the-shelf option needs many times the memory.',
    },
  ],
  decisions: [
    {
      title: { de: 'Apps sind keine Wissensquelle', en: 'Apps are not a knowledge source' },
      body: {
        de: 'Die Suche fragte eine Zeit lang auch Inventar, Marktdaten, Termine und Post ab. Das sind Zustände und kein Wissen, und sie machten die Treffer schlechter. Ich habe diese Anschlüsse wieder ausgebaut. Wissen aus einer App kommt seitdem als Datei in einen Vault, und die App liest es von dort.',
        en: 'For a while the search also queried inventory, market data, appointments and mail. Those are states and not knowledge, and they made the hits worse. I removed these connections again. Since then knowledge from an app goes into a vault as files, and the app reads it from there.',
      },
    },
    {
      title: { de: 'Die Datei ist die Wahrheit', en: 'The file is the truth' },
      body: {
        de: 'Ein Katalogrezept wird im Vault geändert, MealPrep übernimmt es von dort. In der App lässt es sich nur ausblenden. So gibt es eine Fassung, die Versionskontrolle hat und die jeder Leser gleich sieht.',
        en: 'A catalogue recipe is changed in the vault, and MealPrep takes it over from there. In the app it can only be hidden. That leaves one version, under version control and the same for every reader.',
      },
    },
    {
      title: { de: 'Besitz bleibt in der App', en: 'Ownership stays in the app' },
      body: {
        de: 'Die Filmdaten stammen aus öffentlichen Gesamtdateien, die Medien-App kennt zusätzlich den eigenen Besitz. In den Vault gehen nur die öffentlichen Angaben. Die Suche kann damit über Filme antworten, ohne zu wissen, was im Regal steht.',
        en: 'The film data comes from public bulk files, and the media app also knows what I own. Only the public details go into the vault. The search can answer about films without knowing what is on the shelf.',
      },
    },
    {
      title: { de: 'Jede Ziffer wird geprüft', en: 'Every number is checked' },
      body: {
        de: 'Ein kleines Modell setzt Ziffern auch an Sätze, die mit der Quelle nichts zu tun haben. Deshalb vergleicht eine Regel nach dem Schreiben jeden Satz mit seinem Beleg. Teilen beide keinen Sachbegriff außer den Wörtern der Frage, fällt die Ziffer weg. Die Regel ist bewusst großzügig und fängt nur Sätze ohne jede Gemeinsamkeit.',
        en: 'A small model also puts numbers on sentences that have nothing to do with the source. So after writing, a rule compares every sentence with its source. If they share no subject term beyond the words of the question, the number is dropped. The rule is deliberately lenient and only catches sentences with nothing in common.',
      },
    },
    {
      title: { de: 'Am Prompt gedreht, nicht am Modell', en: 'Tuned the prompt, not the model' },
      body: {
        de: 'Die ersten Antworten waren dünn oder falsch. Ein deutlich größeres Modell im Haus war gemessen nicht besser und brauchte länger. Der Hebel lag in der Auswahl der Belege. Füllwörter zählen seitdem nicht mehr. Ein Lexikonartikel muss im Titel zum Hauptwort der Frage passen.',
        en: 'The first answers were thin or wrong. A much larger model at home measured no better and took longer. The lever was in choosing the sources. Filler words no longer count since then. An encyclopedia article has to match the main noun of the question in its title.',
      },
    },
    {
      title: { de: 'Einmal suchen, mehrmals senden', en: 'Search once, send several times' },
      body: {
        de: 'Für die Stufen hätte der Browser die Suche mehrmals aufrufen können. Dann hätte die zweite Antwort andere Treffer enthalten können, und beim Lesen wäre etwas verschwunden. Deshalb wird jeder Bestand einmal gefragt, und spätere Stufen ordnen nur um.',
        en: 'For the stages the browser could have called the search several times. The second answer could then have contained different hits, and something would have disappeared while reading. So every collection is asked once, and later stages only reorder.',
      },
    },
  ],
  metrics: [
    {
      label: { de: 'Erste Treffer', en: 'First hits' },
      value: { de: 'nach gut einer Sekunde', en: 'after a little over a second' },
    },
    {
      label: { de: 'Neuer Vault', en: 'New vault' },
      value: { de: 'drei Routen, eine Zeile Konfiguration', en: 'three routes, one line of configuration' },
    },
    {
      label: { de: 'Antwort', en: 'Answer' },
      value: { de: 'Sprachmodell im Haus, jede Ziffer geprüft', en: 'language model at home, every number checked' },
    },
    {
      label: { de: 'Adressen', en: 'Addresses' },
      value: { de: 'über 19 Mio. mit Hausnummer', en: 'over 19 million with house number' },
    },
  ],
  timeline: [
    {
      when: { de: 'Juni 2026', en: 'June 2026' },
      what: { de: 'Erste Suche über mehrere Bestände gleichzeitig', en: 'First search across several collections at once' },
    },
    {
      when: { de: 'Juli 2026', en: 'July 2026' },
      what: { de: 'Lexikon im Haus, Wissens-Portal fürs Telefon', en: 'Encyclopedia at home, knowledge portal for the phone' },
    },
    {
      when: { de: 'August 2026', en: 'August 2026' },
      what: { de: 'Karte mit eigenem Adressindex und Routen, Betriebsdaten wieder ausgebaut', en: 'Map with its own address index and routes, operational data removed again' },
    },
    {
      when: { de: 'September 2026', en: 'September 2026' },
      what: { de: 'Bibliothek mit eigenem Leser, Vorlesen und Wörterbuch', en: 'Library with a reader of its own, read-aloud and dictionary' },
    },
    {
      when: { de: 'Oktober 2026', en: 'October 2026' },
      what: { de: 'Suche antwortet in Stufen, Nahverkehr in der Karte', en: 'Search answers in stages, local transport in the map' },
    },
    {
      when: { de: 'November 2026', en: 'November 2026' },
      what: { de: 'Antwort mit Belegen, Vaults mit einheitlicher Schnittstelle, Wissen-App mit Paketen', en: 'Answer with sources, vaults with a uniform interface, knowledge app with packages' },
    },
  ],
  limits: [
    {
      de: 'Bis das erste Wort der Antwort kommt, vergehen meist 15 bis 30 Sekunden. Das Modell rechnet ohne Grafikkarte, und mehr Tempo ginge nur mit weniger Belegen. Die Wartezeit wird deshalb angesagt.',
      en: 'The first word of the answer usually takes 15 to 30 seconds to arrive. The model runs without a graphics card, and more speed would only come with fewer sources. So the waiting time is announced.',
    },
    {
      de: 'Was in keinem Vault liegt, findet die Suche nicht. Das Modell kann trotzdem einen Satz schreiben, der richtig klingt und falsch ist, solange er mit seiner Quelle Begriffe teilt.',
      en: 'Whatever lies in no vault, the search will not find. The model can still write a sentence that sounds right and is wrong, as long as it shares terms with its source.',
    },
    {
      de: 'Die Daten sind ein Stand und kein Abonnement. Routen kennen weder Verkehr noch Baustellen, und der Fahrplan gilt rund einen Monat. Nur Verspätungen und Störungen im Nahverkehr kommen live, und dafür braucht es Internet.',
      en: 'The data is a snapshot, not a subscription. Routes know nothing about traffic or roadworks, and the timetable lasts about a month. Only delays and disruptions in local transport come in live, and that needs the internet.',
    },
    {
      de: 'Die volle Suche mit Antwort gibt es nur im Heimnetz. Unterwegs bleibt, was vorher als Paket aufs Telefon kam.',
      en: 'The full search with an answer is only available on the home network. On the road, what is left is whatever reached the phone as a package beforehand.',
    },
  ],
};

export default wissen;
