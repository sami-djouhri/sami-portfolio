import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'medien',
  stand: '2026-12-25',
  bereiche: [
    {
      titel: { de: 'Sammlung und Bestand', en: 'Collection and holdings' },
      satz: { de: 'Die Sammlung führt, was man haben will. Der Bestand führt, was vorhanden ist.', en: 'The collection lists what you want to own. The holdings list what is actually there.' },
      punkte: [
        { de: 'Erfasst werden Filme, Serien, Bücher, Spiele und Musik, physisch und digital.', en: 'Films, series, books, games and music are recorded, both physical and digital.' },
        { de: 'Je Titel wird festgelegt, ob er physisch, digital oder in beiden Formen da sein soll.', en: 'For each title you decide whether it should be there physically, digitally or both.' },
        { de: '„Fehlt noch“ zeigt, was in die Sammlung soll und noch nicht da ist, bei Serien je Staffel.', en: '“Still missing” shows what should join the collection and is not there yet, per season for series.' },
        { de: 'Ob ein Film oder eine Serie digital vorhanden ist, meldet die eigene Mediathek je Folge.', en: 'Whether a film or series exists digitally is reported by the home media library, episode by episode.' },
        { de: 'Welche Bücher es als eBook in der Bibliothek gibt, meldet die Bibliothek alle sechs Stunden.', en: 'The library reports every six hours which books it holds as eBooks.' },
        { de: 'Die Startseite zeigt in Sätzen, was gerade zu tun ist, und führt direkt in die passende Liste.', en: 'The start page says in sentences what needs doing and leads straight to the matching list.' },
      ],
    },
    {
      titel: { de: 'Bewerten und Spielen', en: 'Rating and games' },
      punkte: [
        { de: 'Im Duell wählt man zwischen zwei Titeln, welcher besser gefällt.', en: 'In the duel you choose which of two titles you like better.' },
        { de: 'Im Stapel kommt ein Titel nach dem anderen, mit vier Antworten von „unbedingt“ bis „nie“.', en: 'In the stack, titles come one after another, with four answers from “absolutely” to “never”.' },
        { de: 'Duell und Stapel zahlen auf eine Wertung von 1 bis 10 ein, ältere Urteile zählen mit der Zeit weniger.', en: 'Duel and stack feed into one rating from 1 to 10, and older verdicts count for less over time.' },
        { de: '„Will ich sehen“ sammelt, worauf man gerade Lust hat, getrennt von der Wertung.', en: '“Want to watch” collects what you feel like right now, separate from the rating.' },
        { de: 'Die Rangliste markiert Titel, die in die Sammlung könnten, und solche, die gehen könnten.', en: 'The ranking marks titles that could join the collection and those that could go.' },
        { de: '„Kenne ich nicht“ legt einen Titel nur still, er lässt sich trotzdem in die Sammlung holen.', en: '“Don’t know it” only parks a title, and it can still be added to the collection.' },
      ],
    },
    {
      titel: { de: 'Nachschlagen', en: 'Looking things up' },
      punkte: [
        { de: 'Ein eigenes Nachschlagewerk für Filme und Serien läuft offline, mit Seiten für Werke und Personen.', en: 'A reference of its own for films and series runs offline, with pages for works and people.' },
        { de: 'Zu einem Werk holt die App eine Zusammenfassung aus der Wikipedia, die offline im Haus liegt.', en: 'For a work, the app fetches a summary from the copy of Wikipedia kept offline in the house.' },
        { de: 'Neue Titel werden eingetippt und aus dem Nachschlagewerk gewählt.', en: 'New titles are typed in and picked from the reference.' },
                { de: 'Bücher werden im eigenen Katalog im Haus nachgeschlagen, eine Frage nach draußen gibt es nur auf ausdrücklichen Schalter.', en: 'Books are looked up in the catalogue in the house, and asking outside services needs an explicit switch.' },
        { de: 'Der Katalog liegt verschlüsselt, gesperrt gibt der Dienst keine Daten heraus.', en: 'The catalogue is stored encrypted, and while it is locked the service hands out no data.' },
        { de: 'Bücher, die frei bei Project Gutenberg liegen, sind markiert.', en: 'Books that are freely available on Project Gutenberg are marked.' },
      ],
    },
    {
      titel: { de: 'Aussortieren', en: 'Sorting out' },
      punkte: [
        { de: '„Aussortieren“ schlägt Stücke vor, die gehen könnten, aus Wertung und Doppelten.', en: '“Sort out” suggests items that could go, based on rating and duplicates.' },
        { de: 'Doppelte Stücke werden erkannt, das Stück im schlechteren Zustand ist zuerst dran.', en: 'Duplicate items are detected, and the one in worse condition comes first.' },
        { de: 'Listen sammeln nur Titel. Ob ein Titel in die Sammlung soll, wo er steht und in welchem Zustand er ist, halten sie nicht fest.', en: 'Lists only gather titles. They do not record whether a title should join the collection, where it is or what condition it is in.' },
      ],
    },
    {
      titel: { de: 'Erscheinungstermine', en: 'Release dates' },
      punkte: [
        { de: 'Serien, Filme und Personen lassen sich auf ihrer Seite abonnieren.', en: 'Series, films and people can be subscribed to on their page.' },
        { de: 'Ein Kalender unter Werke zeigt kommende Termine zu den Abos und zu Fortsetzungen der Favoriten.', en: 'A calendar under Works shows upcoming dates for the subscriptions and for sequels to favourites.' },
        { de: 'Ein neuer Termin kommt als Benachrichtigung aufs Telefon.', en: 'A new date arrives as a notification on the phone.' },
        { de: 'Die Termine kommen täglich als Sammelabfrage aus Wikidata, welche Titel man verfolgt, bleibt im Haus.', en: 'The dates come daily from Wikidata as one bulk query, so which titles you follow stays in the house.' },
      ],
    },
    {
      titel: { de: 'Auf dem Telefon', en: 'On the phone' },
      punkte: [
        { de: 'Die Android-App sucht nach Werken und zeigt ihre Werkseite.', en: 'The Android app searches for works and shows their page.' },
        { de: 'Werke lassen sich dort bewerten und auf „Will ich sehen“ setzen.', en: 'Works can be rated there and put on “Want to watch”.' },
        { de: 'Im Stapel kommen Werke einzeln zum Ja oder Nein, „Zurück“ hebt das letzte Urteil auf.', en: 'The stack offers works one at a time for a yes or no, and “Back” undoes the last verdict.' },
        { de: 'Cover kommen nur aus dem Haus, und auf dem Telefon liegt außer der Anmeldung nichts.', en: 'Covers come only from the house, and nothing but the login is stored on the phone.' },
      ],
    },
    {
      titel: { de: 'Mit anderen Apps', en: 'With other apps' },
      punkte: [
        { de: 'Der physische Bestand mit Platz, Foto und Zustand kommt aus dem Lager.', en: 'The physical stock with place, photo and condition comes from Stock.' },
        { de: 'Für das Lager liefert Medien Titel und Jahr zu Büchern und Filmen, bei Büchern auch Autor und Verlag.', en: 'For Stock, Media provides title and year for books and films, and for books also author and publisher.' },
        { de: 'Ein Buch mit eBook lässt sich direkt in der Bibliothek öffnen.', en: 'A book with an eBook can be opened straight in the library.' },
        { de: 'Ein Film lässt sich auf die Liste „Nochmal schauen“ der eigenen Mediathek setzen.', en: 'A film can be put on the “Watch again” list of the home media library.' },
        { de: 'Das Nachschlagewerk ist eine Quelle in Wissen.', en: 'The reference is a source in Knowledge.' },
        { de: 'Über ein Menü lässt sich eine Sicherung des ganzen Katalogs herunterladen.', en: 'A menu entry downloads a backup of the whole catalogue.' },
      ],
    },
  ],
};
