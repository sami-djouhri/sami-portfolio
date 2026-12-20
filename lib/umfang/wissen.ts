import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'wissen',
  stand: '2026-12-10',
  bereiche: [
    {
      titel: { de: 'Antwort mit Belegen', en: 'Answer with sources' },
      satz: {
        de: 'Die Web-App Wissen ist die eine Eingabe für alles Wissen im Haus.',
        en: 'The Knowledge web app is the single input for all the knowledge at home.',
      },
      punkte: [
        { de: 'Eine Frage liefert oben eine kurze Antwort und darunter die Treffer aus allen Beständen.', en: 'A question returns a short answer at the top and the hits from all collections below it.' },
        { de: 'Die Antwort schreibt ein Sprachmodell auf einem Rechner im Haus, sie erscheint Wort für Wort.', en: 'The answer is written by a language model on a machine at home and appears word by word.' },
        { de: 'Jeder Satz trägt eine Ziffer, die auf seine Quelle zeigt.', en: 'Every sentence carries a number that points to its source.' },
        { de: 'Teilt ein Satz mit seiner Quelle keinen Sachbegriff, fällt die Ziffer weg und der Satz gilt als nicht belegt.', en: 'If a sentence shares no subject term with its source, the number is dropped and the sentence is marked as unsupported.' },
        { de: 'Passt ein Lexikonartikel zum Hauptwort der Frage, steht sein Anfang als Kasten in der Antwort.', en: 'If an encyclopedia article matches the main noun of the question, its opening appears as a box in the answer.' },
        { de: 'Was nicht aus den Beständen stammt, ist in der Antwort als „nicht aus deinem Bestand“ gekennzeichnet.', en: 'Anything that does not come from the collections is labelled “not from your collection” in the answer.' },
        { de: 'Eine Rückfrage sucht mit dem Thema der vorigen Fragen weiter.', en: 'A follow-up question keeps searching with the topic of the previous questions.' },
        { de: 'Während des Wartens zeigt die Seite den aktuellen Schritt und die geschätzte Restzeit.', en: 'While waiting, the page shows the current step and the estimated time left.' },
      ],
    },
    {
      titel: { de: 'Treffer und Merkliste', en: 'Hits and saved items' },
      punkte: [
        { de: 'Unter der Antwort stehen zwölf Treffer, die übrigen öffnet ein Knopf.', en: 'Twelve hits are listed below the answer, and a button opens the rest.' },
        { de: 'Nach der Suche lassen sich die Treffer nach Quelle filtern.', en: 'After a search the hits can be filtered by source.' },
        { de: 'Ein Stern legt einen Treffer in die Merkliste, die auch ohne Netz lesbar bleibt.', en: 'A star puts a hit on the saved list, which stays readable without a network.' },
        { de: '„Antwort merken“ legt Antwort und Belege im Browser ab, lesbar ohne Netz und ohne Modell.', en: '“Save answer” stores the answer and its sources in the browser, readable without a network or a model.' },
        { de: 'Der Schalter „Survival“ zeigt nur Treffer aus Medizin, Reparatur, Kochen und Notfallwissen.', en: 'The “Survival” switch shows only hits from medicine, repair, cooking and emergency knowledge.' },
        { de: '„Quellen vergleichen“ lässt ein Modell im Haus die Treffer der Quellen auf Widersprüche prüfen.', en: '“Compare sources” has a model at home check the hits from the different sources for contradictions.' },
        { de: 'Die letzten Fragen stehen auf der Startseite, und jede Frage lässt sich als Link weitergeben.', en: 'Recent questions are listed on the start page, and every question can be passed on as a link.' },
        { de: 'Die Web-App lässt sich auf den Startbildschirm des Telefons legen.', en: 'The web app can be added to the phone’s home screen.' },
        { de: 'Pflanzentreffer öffnen die Art direkt in der Gartiko-App.', en: 'Plant results open the species directly in the Gartiko app.' },
      ],
    },
    {
      titel: { de: 'Suche über alle Bestände', en: 'Search across all collections' },
      satz: {
        de: 'Ein eigener Suchdienst fragt alle Bestände und führt die Treffer zusammen.',
        en: 'A dedicated search service queries every collection and merges the hits.',
      },
      punkte: [
        { de: 'Eine Frage geht gleichzeitig an alle Bestände, jeder hat eine eigene Frist.', en: 'A question goes to all collections at the same time, each with its own time limit.' },
        { de: 'Nach gut einer Sekunde stehen die ersten Treffer da, langsamere Bestände kommen danach hinzu.', en: 'The first hits appear after a little over a second, and slower collections are added afterwards.' },
        { de: 'Ein Modell im Haus bewertet jeden Treffer gegen die Frage und ordnet die Treffer danach neu.', en: 'A model at home scores each hit against the question and reorders the hits by that score.' },
        { de: 'Neue Treffer kommen dabei nicht hinzu.', en: 'No new hits are added in the process.' },
        { de: 'Dienste, die ohne Nutzung schlafen, werden beim Öffnen der Seite gestartet.', en: 'Services that sleep when unused are started as soon as the page is opened.' },
        { de: 'Filme, Musik, Bücher und Spiele werden nur gefragt, wenn die Frage ein passendes Wort enthält.', en: 'Films, music, books and games are only queried when the question contains a matching word.' },
        { de: 'Adressen kommen nur, wenn die Frage einen Ort mit Gattung oder Hausnummer nennt.', en: 'Addresses are only returned when the question names a place together with a category or a house number.' },
        { de: 'Eingescannte Dokumente aus Paperless sind über ihren erkannten Text auffindbar.', en: 'Scanned documents in Paperless can be found through their recognised text.' },
        { de: 'Eigene Notizen, Anleitungen für den Notfall, Pflanzenwissen, Übungen und Lernstoff aus Lernstufe sind eigene Quellen.', en: 'Personal notes, emergency guides, plant knowledge, exercises and course material from Lernstufe are sources of their own.' },
      ],
    },
    {
      titel: { de: 'Lexikon ohne Internet', en: 'Offline encyclopedia' },
      satz: {
        de: 'Kiwix hält öffentliche Nachschlagewerke als Archivdateien im Haus.',
        en: 'Kiwix keeps public reference works at home as archive files.',
      },
      punkte: [
        { de: 'Die Wikipedia liegt auf Deutsch mit Bildern und auf Englisch ohne Bilder vor.', en: 'Wikipedia is available in German with images and in English without images.' },
        { de: 'Dazu kommen Wiktionary, Project Gutenberg, Stack Exchange, DevDocs, Medizin und das Koch-Wiki.', en: 'Wiktionary, Project Gutenberg, Stack Exchange, DevDocs, medicine and the Koch-Wiki cookery wiki are included too.' },
        { de: 'Die Volltextsuche läuft je Sprache getrennt, die Treffer werden danach gemischt.', en: 'Full-text search runs separately for each language, and the hits are merged afterwards.' },
        { de: 'Weiterleitungen werden aufgelöst, „Bluthochdruck“ öffnet so den Artikel „Arterielle Hypertonie“.', en: 'Redirects are followed, so “Bluthochdruck” opens the article “Arterielle Hypertonie”.' },
        { de: 'Eine neue Ausgabe der Wikipedia wird ohne Änderung an der Konfiguration erkannt.', en: 'A new Wikipedia edition is picked up without any change to the configuration.' },
        { de: 'Von der Startseite führt ein Link direkt in Kiwix zum Lesen.', en: 'A link on the start page leads straight into Kiwix for reading.' },
      ],
    },
    {
      titel: { de: 'Rezepte', en: 'Recipes' },
      satz: {
        de: 'Rezepte, Zutaten, Techniken und Küchengeräte liegen als Markdown-Notizen, lesbar in Obsidian.',
        en: 'Recipes, ingredients, techniques and kitchen tools are kept as Markdown notes that Obsidian can open.',
      },
      punkte: [
        { de: 'MealPrep baut seinen gemeinsamen Rezeptkatalog aus diesen Notizen.', en: 'MealPrep builds its shared recipe catalogue from these notes.' },
        { de: 'Die Nährwerte eines Rezepts werden aus seinen Zutaten gerechnet.', en: 'The nutritional values of a recipe are calculated from its ingredients.' },
        { de: 'Neue Zutaten bekommen ihre Nährwerte aus dem Bundeslebensmittelschlüssel.', en: 'New ingredients take their nutritional values from the German food composition database BLS.' },
        { de: 'Eine Zutat kann ihre Saison tragen, außerhalb kommt sie in MealPrep nicht auf die Einkaufsliste.', en: 'An ingredient can carry its season, and outside it MealPrep leaves it off the shopping list.' },
        { de: 'Jede Technik beschreibt, wie sie geht, woran man das Ende erkennt und welche Fehler typisch sind.', en: 'Each technique explains how it works, how to tell when it is done and which mistakes are common.' },
        { de: 'Die Geräte eines Rezepts ergeben sich aus seinen Techniken und eigenen Angaben.', en: 'The tools a recipe needs follow from its techniques and its own entries.' },
        { de: 'Viele Rezepte stammen aus dem Koch-Wiki, umgerechnet auf eine Portion und mit Quellenangabe.', en: 'Many recipes come from the Koch-Wiki, scaled to one serving and with the source given.' },
        { de: 'Eine Prüfung findet doppelte Zutaten unter anderem Namen, bevor MealPrep etwas einliest.', en: 'A check finds duplicate ingredients under different names before MealPrep reads anything in.' },
      ],
    },
    {
      titel: { de: 'Filme, Musik und Spiele', en: 'Films, music and games' },
      satz: {
        de: 'Öffentliche Kataloge im Haus, unabhängig davon, was jemand besitzt.',
        en: 'Public catalogues at home, regardless of what anyone owns.',
      },
      punkte: [
        { de: 'Filme und Serien samt Personen stammen aus den IMDb-Gesamtdateien.', en: 'Films and series, including the people involved, come from the IMDb bulk files.' },
        { de: 'Zu Künstlern gibt es Aliasnamen und Alben, zu Alben Ausgaben, Label, Formate und Titellisten aus MusicBrainz.', en: 'Artists come with aliases and albums, and albums with releases, labels, formats and track lists from MusicBrainz.' },
        { de: 'Einzelne Aufnahmen lassen sich mit Länge und frühestem Album nachschlagen.', en: 'Single recordings can be looked up with their length and earliest album.' },
        { de: 'Videospiele mit Plattform, Jahr, Entwickler und Reihe kommen aus Wikidata.', en: 'Video games with platform, year, developer and series come from Wikidata.' },
        { de: 'Der Katalog der Deutschen Nationalbibliothek liefert Buchausgaben mit Sachgruppe und Schlagwörtern, auch je ISBN.', en: 'The German National Library catalogue provides book editions with subject group and keywords, also by ISBN.' },
        { de: 'Die Suche findet „moewe“ als „Möwe“ und korrigiert Tippfehler, wenn sie sonst nichts findet.', en: 'Search also finds words typed without umlauts and corrects typos when nothing else turns up.' },
        { de: 'Medien und Bibliothek nutzen diese Angaben für ihre eigenen Einträge.', en: 'Media and Library use this data for their own entries.' },
      ],
    },
    {
      titel: { de: 'Karte', en: 'Map' },
      arbeit: 'karten',
      punkte: [
        { de: 'Eine Karte von Deutschland im Browser, ohne fremden Kartendienst.', en: 'A map of Germany in the browser that needs no third-party map service.' },
        { de: 'Die Adresssuche findet Hausnummern aus OpenStreetMap, auch aus der Frage in Wissen heraus.', en: 'Address search finds house numbers from OpenStreetMap, also from a question asked in Knowledge.' },
        { de: 'Routen für Auto, Rad und zu Fuß und Abfahrten von Bus und Bahn rechnen Dienste im Haus.', en: 'Routes by car, bike and on foot, and bus and train departures, are calculated by services at home.' },
      ],
    },
    {
      titel: { de: 'Bücher', en: 'Books' },
      arbeit: 'bibliothek',
      punkte: [
        { de: 'Die eBooks des Hauses lassen sich im Browser und in der Android-App lesen.', en: 'The household’s eBooks can be read in the browser and in the Android app.' },
        { de: 'Vorlesen gibt es nur im Browser.', en: 'Read-aloud is only available in the browser.' },
        { de: 'Ein doppelt angetipptes oder markiertes Wort zeigt seine Bedeutung aus dem Wiktionary im Haus.', en: 'Double-tapping or selecting a word shows its meaning from the Wiktionary kept at home.' },
        { de: 'Buchtreffer aus Wissen öffnen den Band im Leser der Bibliothek.', en: 'Book hits in Knowledge open the volume in the Library reader.' },
      ],
    },
    {
      titel: { de: 'Wissen für Android', en: 'Knowledge for Android' },
      punkte: [
        { de: 'Im WLAN zu Hause fragt die App denselben Dienst und zeigt die Antwort mit Belegen.', en: 'On the home Wi-Fi the app asks the same service and shows the answer with its sources.' },
        { de: 'Ohne Netz durchsucht sie Pakete auf dem Telefon mit Pflanzen, Rezepten, Lernstoff und Spielen.', en: 'Without a network it searches packages on the phone with plants, recipes, course material and games.' },
        { de: 'Wikipedia, Medizin, Wörterbuch und Reiseführer lädt das Telefon als Archive ohne Bilder, nur im WLAN.', en: 'The phone downloads Wikipedia, medicine, dictionary and travel guide as archives without images, on Wi-Fi only.' },
        { de: 'Ohne Netz gibt die App aus dem Lexikon eine Kurzantwort nach denselben Regeln wie der Dienst.', en: 'Without a network the app gives a short answer from the encyclopedia using the same rules as the service.' },
        { de: 'Der Artikelleser hat Inhaltsverzeichnis, Suche im Artikel, Schriftgröße und Vorlesen.', en: 'The article reader has a table of contents, search within the article, text size and read-aloud.' },
        { de: 'Gemerkte Antworten und Artikel liegen als Kopie auf dem Gerät, auch wenn ein Paket gelöscht wird.', en: 'Saved answers and articles are kept as a copy on the device, even if a package is deleted.' },
        { de: 'Markierter Text aus jeder anderen App lässt sich mit „In Wissen nachschlagen“ suchen.', en: 'Text selected in any other app can be searched with “Look up in Knowledge”.' },
        { de: 'Einmal am Tag holt die App neue Pakete, nur im WLAN und bei genug Akku.', en: 'Once a day the app fetches new packages, only on Wi-Fi and with enough battery.' },
      ],
    },
  ],
};
