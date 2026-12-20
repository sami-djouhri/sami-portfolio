import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'cms-baukasten',
  stand: '2026-12-10',
  bereiche: [
    {
      titel: { de: 'Inhalte', en: 'Content' },
      punkte: [
        { de: 'Es gibt vier Inhaltsarten: Blogbeitrag, Rezept, Veranstaltung und freie Seite.', en: 'There are four kinds of content: blog post, recipe, event and free page.' },
        { de: 'Texte werden in Markdown geschrieben und als HTML ausgeliefert.', en: 'Texts are written in Markdown and delivered as HTML.' },
        { de: 'Jeder Inhalt ist Entwurf, zur Prüfung vorgemerkt oder veröffentlicht.', en: 'Every item is a draft, marked for review or published.' },
        { de: 'Ein Veröffentlichungsdatum in der Zukunft hält den Inhalt bis dahin zurück.', en: 'A publication date in the future holds the item back until then.' },
        { de: 'Welche Bereiche eine Seite zeigt, legt ihre Konfiguration fest.', en: 'The configuration of each site decides which sections it shows.' },
        { de: 'Neue Blogbeiträge können über eine Schnittstelle mit Zugangsschlüssel ankommen.', en: 'New blog posts can arrive through an interface protected by an access key.' },
        { de: 'Ein Beitrag zum selben Thema wie ein vorhandener wird über die Schnittstelle abgewiesen.', en: 'The interface rejects a post on the same topic as an existing one.' },
      ],
    },
    {
      titel: { de: 'Lesen auf der Seite', en: 'Reading the site' },
      punkte: [
        { de: 'Die Startseite und je Bereich eine Liste zeigen die neuesten Inhalte.', en: 'The home page and one list per section show the latest items.' },
        { de: 'Längere Beiträge bekommen ein Inhaltsverzeichnis und eine Angabe der Lesezeit.', en: 'Longer posts get a table of contents and an estimated reading time.' },
        { de: 'Unter jedem Beitrag stehen verwandte Beiträge sowie der vorige und der nächste.', en: 'Below each post are related posts plus the previous and the next one.' },
        { de: 'Rezepte zeigen Zeiten, Menge und Zutaten, die Menge lässt sich hoch und runter rechnen.', en: 'Recipes show times, yield and ingredients, and the quantity can be scaled up and down.' },
        { de: 'Eine Volltextsuche findet Inhalte und hebt die Treffer hervor.', en: 'A full text search finds items and highlights the matches.' },
        { de: 'Schlagworte bekommen je eine eigene Themenseite.', en: 'Each tag gets its own topic page.' },
        { de: 'Inhalte ohne eigenes Bild bekommen ein gezeichnetes Titelbild passend zum Thema.', en: 'Items without a picture of their own get a drawn cover image that matches the topic.' },
        { de: 'Besucher bekommen kein Cookie, eine Sitzung gibt es nur in der Verwaltung.', en: 'Visitors get no cookie, and a session only exists in the admin area.' },
      ],
    },
    {
      titel: { de: 'Auffindbarkeit', en: 'Being found' },
      punkte: [
        { de: 'Jede Seite trägt Titel, Beschreibung und Vorschaudaten für soziale Netzwerke.', en: 'Every page carries a title, a description and preview data for social networks.' },
        { de: 'Strukturierte Daten beschreiben Beiträge, Rezepte und Veranstaltungen für Suchmaschinen.', en: 'Structured data describes posts, recipes and events for search engines.' },
        { de: 'Sitemap, RSS-Feed und robots.txt entstehen von selbst aus dem Bestand.', en: 'Sitemap, RSS feed and robots.txt are generated from the content.' },
        { de: 'Neue Beiträge aus der Schnittstelle werden per IndexNow an Suchmaschinen gemeldet, in der Verwaltung auch von Hand.', en: 'New posts from the interface are reported to search engines via IndexNow, and by hand in the admin area.' },
        { de: 'Eine geänderte Adresse bekommt automatisch eine Weiterleitung von der alten.', en: 'A changed address automatically gets a redirect from the old one.' },
        { de: 'Zwei Beiträge zum selben Thema lassen sich zu einem zusammenführen.', en: 'Two posts on the same topic can be merged into one.' },
      ],
    },
    {
      titel: { de: 'Verwaltung', en: 'Administration' },
      punkte: [
        { de: 'Eine Übersicht zählt die Inhalte je Art und Status und zeigt die zuletzt geänderten.', en: 'An overview counts items by kind and status and lists the most recently changed.' },
        { de: 'Inhalte werden in einem Formular angelegt, bearbeitet und gelöscht.', en: 'Items are created, edited and deleted in a form.' },
        { de: 'Bilder werden über die Verwaltung hochgeladen, SVG-Dateien sind ausgeschlossen.', en: 'Images are uploaded through the admin area, and SVG files are excluded.' },
        { de: 'Das eigene Passwort lässt sich in der Verwaltung ändern.', en: 'Your own password can be changed in the admin area.' },
        { de: 'Ein Schalter legt fest, ob der Blog-Generator neue Beiträge schreibt.', en: 'A switch decides whether the blog generator writes new posts.' },
        { de: 'Die Verwaltung ist nur aus dem eigenen Netz erreichbar.', en: 'The admin area can only be reached from my own network.' },
      ],
    },
    {
      titel: { de: 'Zuschaltbare Module', en: 'Optional modules' },
      satz: { de: 'Jedes Modul wird je Seite in der Konfiguration eingeschaltet.', en: 'Each module is switched on per site in the configuration.' },
      punkte: [
        { de: 'Impressum und Datenschutzerklärung entstehen aus den Angaben in der Konfiguration.', en: 'Legal notice and privacy policy are built from the details in the configuration.' },
        { de: 'Fehlen Pflichtangaben im Impressum, warnt die Verwaltung, und die Seite bleibt aus dem Suchindex.', en: 'If required details are missing from the legal notice, the admin area warns and the site stays out of search indexes.' },
        { de: 'Ein Cookie-Hinweis merkt sich die Wahl der Besucher.', en: 'A cookie notice remembers the choice of each visitor.' },
        { de: 'Ein Newsletter nimmt Anmeldungen mit Bestätigung per Link an und erlaubt die Abmeldung.', en: 'A newsletter takes sign-ups confirmed by link and allows unsubscribing.' },
        { de: 'Ein Kontaktformular legt Nachrichten in der Verwaltung ab, ohne eigenen Mailserver.', en: 'A contact form stores messages in the admin area without a mail server of its own.' },
        { de: 'Partnerlinks werden beim Ausliefern gekennzeichnet, und der Beitrag zeigt dann einen Hinweis.', en: 'Partner links are marked when the page is delivered, and the post then shows a notice.' },
        { de: 'Werbeanzeigen laden erst nach der Einwilligung der Besucher.', en: 'Ads only load after visitors have given consent.' },
      ],
    },
    {
      titel: { de: 'Eine Vorlage, mehrere Seiten', en: 'One template, several sites' },
      punkte: [
        { de: 'Jede Seite hat eine eigene Konfigurationsdatei und ein eigenes Theme.', en: 'Each site has its own configuration file and its own theme.' },
        { de: 'Farben, Schriften und Rundungen lassen sich ohne CSS-Änderung über die Konfiguration setzen.', en: 'Colours, fonts and corner radius can be set in the configuration without editing CSS.' },
        { de: 'Zwei Seiten laufen aus demselben Container-Image.', en: 'Two sites run from the same container image.' },
        { de: 'Das CMS läuft mit PHP und MariaDB und braucht kein Framework.', en: 'The CMS runs on PHP and MariaDB and needs no framework.' },
        { de: 'Ein Gesundheitsendpunkt meldet den Zustand für die Überwachung.', en: 'A health endpoint reports the state to monitoring.' },
      ],
    },
  ],
};
