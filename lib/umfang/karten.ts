import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'karten',
  stand: '2026-12-24',
  bereiche: [
    {
      titel: { de: 'Karte und Ebenen', en: 'Map and layers' },
      punkte: [
        { de: 'Die Karte zeigt Deutschland und die Niederlande im Detail, darunter eine Übersicht von Europa und der Welt.', en: 'The map shows Germany and the Netherlands in detail, with an overview of Europe and the world underneath.' },
        { de: 'Im Browser wird die Karte beim Herauszoomen zur Kugel und beim Hineinzoomen wieder flach.', en: 'In the browser the map turns into a globe when zooming out and flattens again when zooming in.' },
        { de: 'Luftbild und Satellitenbild liegen übereinander, wo kein Luftbild vorliegt, ist das Satellitenbild zu sehen.', en: 'Aerial and satellite imagery are stacked, and where no aerial photo exists the satellite image shows through.' },
        { de: 'Die Ebene Relief zeigt Schummerung und Höhenlinien für ganz Deutschland.', en: 'The relief layer shows hill shading and contour lines for all of Germany.' },
        { de: 'Die Ebene Gelände kippt die Karte auf das echte Höhenrelief.', en: 'The terrain layer tilts the map onto the real elevation model.' },
        { de: 'Gebäude erscheinen dreidimensional, im Gebiet des Landesmodells mit echten Dachformen.', en: 'Buildings appear in three dimensions, with real roof shapes where the state building model covers the area.' },
        { de: 'Die Ebenen Wandern und Rad blenden markierte Wanderwege, Radrouten und Knotenpunkte ein.', en: 'The hiking and cycling layers add marked trails, cycle routes and junction points.' },
        { de: 'Die Sichten Notfall, Bildung, Alltag, Natur und Alles legen fest, welche Orte schon bei weitem Zoom erscheinen.', en: 'The views Emergency, Education, Everyday, Nature and Everything decide which places show up when zoomed far out.' },
        { de: 'Eine Ebene zeigt die Wohnorte aus Kontakte, ein Tipp öffnet den Kontakt.', en: 'A layer shows home locations from Contacts, and a tap opens the contact.' },
      ],
    },
    {
      titel: { de: 'Suche', en: 'Search' },
      punkte: [
        { de: 'Ein Suchfeld findet Orte, Straßen und Hausnummern aus einem eigenen Adressverzeichnis.', en: 'One search field finds places, streets and house numbers from a self-hosted address index.' },
        { de: 'Ort und Straße stehen in einer Eingabe, die Suche trennt beides selbst.', en: 'Town and street go into one input, and the search splits them by itself.' },
        { de: 'Die Suche kennt Gattungen wie Apotheke, Tankstelle oder Arzt und findet so auch Orte ohne das Wort im Namen.', en: 'The search knows categories such as pharmacy, petrol station or doctor, so it also finds places without that word in their name.' },
        { de: 'Die Treffer einer Gattung stehen als Punkte auf der Karte, „Alle zeigen“ passt den Ausschnitt an.', en: 'Results for a category appear as dots on the map, and “Show all” fits the view around them.' },
        { de: 'Eine gewählte Straße wird auf der Karte ganz hervorgehoben, ihre Hausnummern stehen zur Auswahl.', en: 'A chosen street is highlighted along its full length, and its house numbers are offered for selection.' },
        { de: 'Ein Klick auf einen Ort zeigt Art, Adresse und Öffnungszeiten, soweit sie eingetragen sind.', en: 'Clicking a place shows its type, address and opening hours where they are recorded.' },
      ],
    },
    {
      titel: { de: 'Punkt auf der Karte', en: 'A point on the map' },
      satz: { de: 'Ein langer Druck auf die Karte öffnet ein Menü für diese Stelle.', en: 'A long press on the map opens a menu for that spot.' },
      punkte: [
        { de: 'Die Stelle wird Start, Ziel oder Zwischenhalt einer Route.', en: 'The spot becomes the start, destination or a waypoint of a route.' },
        { de: 'Die Stelle lässt sich unter eigenem Namen merken und über den Stern neben der Suche wieder aufrufen.', en: 'The spot can be saved under a name of your choice and opened again via the star next to the search.' },
        { de: 'Die Koordinaten der Stelle lassen sich kopieren.', en: 'The coordinates of the spot can be copied.' },
                { de: '„Wie weit komme ich?“ zeigt als Fläche, was in 10, 20 oder 30 Minuten erreichbar ist, zu Fuß in 5, 10 oder 20.', en: '“How far can I get?” shades the area that can be reached in 10, 20 or 30 minutes, or in 5, 10 or 20 on foot.' },
        { de: '„Fahrzeit von hier“ rechnet zu jedem Treffer einer Gattung die Fahrzeit ab dieser Stelle.', en: '“Travel time from here” works out the travel time from this spot to every result of a category search.' },
        { de: 'Im Browser steht der Kartenausschnitt in der Adresszeile, ein gespeicherter Link öffnet denselben Ausschnitt.', en: 'In the browser the current view is part of the address, so a saved link opens the same view again.' },
      ],
    },
    {
      titel: { de: 'Routen', en: 'Routes' },
      punkte: [
        { de: 'Routen gibt es für Auto, Rad, zu Fuß, E-Scooter und Bus und Bahn.', en: 'Routes are available by car, by bike, on foot, by e-scooter and by public transport.' },
        { de: 'Das Profil E-Scooter rechnet mit höchstens 22 km/h, nutzt Radwege und meidet die Autobahn.', en: 'The e-scooter profile assumes at most 22 km/h, uses cycle paths and keeps off the motorway.' },
        { de: 'Zwischenhalte lassen sich einfügen, „Reihenfolge optimieren“ ordnet sie nach der kürzesten Fahrzeit.', en: 'Waypoints can be added, and “Optimise order” arranges them for the shortest journey.' },
        { de: 'Start und Ziel lassen sich per Knopf tauschen oder auf die Kartenmitte setzen.', en: 'A button swaps start and destination, another sets either one to the centre of the map.' },
        { de: 'Das Ergebnis nennt Fahrzeit und Strecke und listet die einzelnen Abbiegeschritte.', en: 'The result gives journey time and distance and lists each turn along the way.' },
        { de: 'Ein Höhenprofil zeigt das Auf und Ab der Strecke, die Linie auf der Karte ist nach Steigung eingefärbt.', en: 'An elevation profile shows the climbs and descents, and the line on the map is coloured by gradient.' },
      ],
    },
    {
      titel: { de: 'Navigation', en: 'Turn-by-turn navigation' },
      satz: { de: 'Die Navigation gibt es nur im Browser.', en: 'Navigation is available in the browser only.' },
      punkte: [
        { de: 'Die Navigation folgt dem eigenen Standort und zeigt Richtungspfeil, Entfernung und nächste Anweisung.', en: 'Navigation follows your own position and shows a direction arrow, the distance and the next instruction.' },
        { de: 'Die Anweisungen kommen als Sprachansage, fehlt der Sprachdienst, spricht die Stimme des Browsers.', en: 'Instructions are spoken aloud, and if the speech service is missing the browser voice takes over.' },
        { de: 'Wer die Route verlässt, bekommt automatisch eine neu berechnete Route.', en: 'Leaving the route triggers a newly calculated one automatically.' },
        { de: 'Ein Nachtmodus färbt die Karte dunkel, er richtet sich nach dem Sonnenstand und lässt sich per Knopf übersteuern.', en: 'A night mode darkens the map, follows the position of the sun and can be overridden with a button.' },
        { de: 'Bei Bus und Bahn sagt die Navigation, an welcher Haltestelle in welche Linie eingestiegen wird.', en: 'For public transport, navigation says at which stop to board which line.' },
      ],
    },
    {
      titel: { de: 'Bus und Bahn', en: 'Public transport' },
      punkte: [
        { de: 'Haltestellen erscheinen beim Hineinzoomen, eingefärbt nach Zug, S-Bahn, U-Bahn, Straßenbahn, Bus und Fähre.', en: 'Stops appear as you zoom in, coloured by train, suburban rail, underground, tram, bus and ferry.' },
        { de: 'Ein Tipp auf eine Haltestelle zeigt die nächsten Abfahrten mit Linie und Richtung.', en: 'Tapping a stop shows the next departures with line and direction.' },
        { de: 'Verspätungen und Ausfälle stehen an der Abfahrt, sobald Echtzeitdaten gemeldet sind.', en: 'Delays and cancellations appear next to a departure as soon as live data is reported.' },
        { de: 'Eine Abfahrt lässt sich öffnen und zeigt alle Halte dieser Fahrt mit Uhrzeit.', en: 'A departure can be opened to show every stop of that trip with its time.' },
        { de: 'Gemerkte Haltestellen stehen mit ihren nächsten Abfahrten in der Merkliste.', en: 'Saved stops appear in the saved list together with their next departures.' },
        { de: 'Die Verbindungssuche liefert bis zu fünf Verbindungen mit Umstiegen, Ankunft und der Zeit zum Losgehen.', en: 'The journey planner returns up to five connections with changes, arrival and the time to leave the house.' },
        { de: 'Gesucht wird nach Abfahrt oder Ankunft, „Früher“ und „Später“ blättern durch weitere Verbindungen.', en: 'Searches work by departure or by arrival time, and “Earlier” and “Later” page through more connections.' },
        { de: 'Fernzüge sind bis zum Zielbahnhof dabei, auch außerhalb der Region.', en: 'Long-distance trains are included up to the destination station, even outside the region.' },
      ],
    },
    {
      titel: { de: 'Android-App offline', en: 'Android app offline' },
      punkte: [
        { de: 'Die App lädt die Karte von Deutschland aufs Telefon und zeigt sie ohne Netz.', en: 'The app downloads the map of Germany to the phone and shows it without a connection.' },
        { de: 'Luftbild, Satellit, Gebäude, Gelände, Relief und die Wanderwege und Radrouten liegen ebenfalls auf dem Gerät.', en: 'Aerial imagery, satellite, buildings, terrain, relief and the hiking and cycling routes are stored on the device as well.' },
        { de: 'Der Download läuft im Hintergrund, setzt nach einem Abbruch fort und prüft jede Datei vor dem Einsetzen.', en: 'The download runs in the background, resumes after an interruption and checks every file before using it.' },
        { de: 'Ohne Netz findet die App Orte und die Straßen im sichtbaren Ausschnitt.', en: 'Without a connection the app finds towns and the streets in the visible area.' },
        { de: 'Hausnummern, Gattungen und Routen gehen nur im Heimnetz.', en: 'House numbers, categories and routing only work on the home network.' },
        { de: 'Ist das Heimnetz nicht erreichbar, zeigt die Karte das an.', en: 'If the home network is out of reach, the map says so.' },
        { de: 'Nach der Heimkehr gehen Suche und Route von selbst wieder.', en: 'Back home, search and routing start working again by themselves.' },
        { de: 'Eine Übersicht zeigt, welche Karten und Ebenen offline bereitliegen.', en: 'An overview lists which maps and layers are available offline.' },
        { de: 'Die App lädt neue Fassungen selbst und prüft sie vor der Installation.', en: 'The app fetches new versions itself and verifies them before installing.' },
      ],
    },
  ],
};
