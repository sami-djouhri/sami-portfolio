import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'stagefall',
  stand: '2026-12-24',
  bereiche: [
    {
      titel: { de: 'Raketen bauen', en: 'Building rockets' },
      punkte: [
        { de: 'In der Werkbank werden Teile gezogen und rasten aneinander ein.', en: 'In the workshop, parts are dragged and snap onto each other.' },
        { de: 'Teile gibt es in mehreren Größen, die Größe wird an Griffen eingestellt.', en: 'Parts come in several sizes, and the size is set with handles.' },
        { de: 'Booster lassen sich seitlich und symmetrisch anbringen.', en: 'Boosters can be attached to the sides and mirrored.' },
        { de: 'Eine Stufentafel legt fest, was in welcher Reihenfolge zündet und abgeworfen wird.', en: 'A staging panel sets what ignites and separates in which order.' },
        { de: 'Die Werkbank rechnet Δv, Schub zu Gewicht, Strom und Strukturlast aus.', en: 'The workshop calculates Δv, thrust to weight, power and structural load.' },
        { de: 'Baupläne liegen in einer Bibliothek mit Ordnern und lassen sich als Code weitergeben.', en: 'Blueprints are kept in a library with folders and can be shared as a code.' },
        { de: 'Vorlagen reichen von der ersten Rakete bis zu großen Schiffen.', en: 'Templates range from the first rocket to large ships.' },
      ],
    },
    {
      titel: { de: 'Fliegen', en: 'Flying' },
      punkte: [
        { de: 'Das Sonnensystem hat seine echte Größe, mit Sonne, acht Planeten, großen Monden, Pluto und Ceres.', en: 'The solar system is at its real size, with the sun, eight planets, large moons, Pluto and Ceres.' },
        { de: 'Bahnen folgen der echten Physik, die Anziehung wechselt von Körper zu Körper.', en: 'Orbits follow real physics, and gravity hands over from body to body.' },
        { de: 'Eine Lufthülle bremst und heizt, ohne Hitzeschild verglüht die Kapsel beim Eintritt.', en: 'An atmosphere slows and heats, and without a heat shield the capsule burns up on entry.' },
        { de: 'Fallschirme, Lagehaltung und Steuerdüsen helfen bei Landung und Ausrichtung.', en: 'Parachutes, attitude hold and control thrusters help with landing and orientation.' },
        { de: 'Ein Zeitraffer überbrückt lange Strecken und springt bis zu einem gewählten Punkt der Bahn.', en: 'Time warp bridges long stretches and jumps to a chosen point on the orbit.' },
        { de: 'Eine Landeprognose zeigt, wo und wie schnell das Schiff aufsetzt.', en: 'A landing forecast shows where and how fast the ship will touch down.' },
        { de: 'Sonden brauchen Funk zur Erde, Relais verlängern die Reichweite.', en: 'Probes need a radio link to Earth, and relays extend the range.' },
        { de: 'In der Karriere fallen Teile aus und werden im Raumanzug repariert.', en: 'In career mode parts fail and are repaired in a spacesuit.' },
      ],
    },
    {
      titel: { de: 'Karte und Manöver', en: 'Map and manoeuvres' },
      punkte: [
        { de: 'Die Karte zeigt die eigene Bahn mit höchstem und tiefstem Punkt.', en: 'The map shows your own orbit with its highest and lowest point.' },
        { de: 'Manöverknoten planen eine Zündung vor und zeigen die Bahn danach.', en: 'Manoeuvre nodes plan a burn ahead and show the orbit after it.' },
        { de: 'Zu einem Ziel nennt die Karte das Startfenster für den Transfer.', en: 'For a target, the map gives the launch window for the transfer.' },
        { de: 'Bei einer Annäherung hilft eine Anzeige beim Andocken.', en: 'On a close approach, a display helps with docking.' },
      ],
    },
    {
      titel: { de: 'Im All und am Boden', en: 'In space and on the ground' },
      punkte: [
        { de: 'Schiffe docken aneinander an und pumpen Treibstoff um.', en: 'Ships dock with each other and transfer fuel.' },
        { de: 'Stationen entstehen über mehrere Flüge, Basen am Boden lassen sich koppeln.', en: 'Stations are built over several flights, and bases on the ground can be joined.' },
        { de: 'Rover fahren über die Oberfläche.', en: 'Rovers drive across the surface.' },
        { de: 'Astronauten steigen aus, setzen Fahnen und nehmen Proben, solange die Luft reicht.', en: 'Astronauts step out, plant flags and take samples as long as their air lasts.' },
      ],
    },
    {
      titel: { de: 'Karriere', en: 'Career' },
      punkte: [
        { de: 'Eine Karriere hat Konto, Lager und einen Shop, in dem alle Teile von Anfang an zu kaufen sind.', en: 'A career has an account, a store room and a shop where every part can be bought from the start.' },
        { de: 'Aufträge bringen Geld, Forschungspunkte und Ruf, höherer Ruf bringt größere Aufträge.', en: 'Contracts bring money, research points and reputation, and a higher reputation brings larger contracts.' },
        { de: 'Ein Lernpfad führt in sechs Schritten vom ersten Start bis zur Mondlandung mit Rückkehr.', en: 'A learning path leads in six steps from the first launch to a moon landing with return.' },
        { de: 'Zwölf Missionen folgen der Geschichte der Raumfahrt.', en: 'Twelve missions follow the history of spaceflight.' },
        { de: 'Abzeichen und ein Logbuch mit Bestwerten halten fest, was erreicht wurde.', en: 'Badges and a log with records keep track of what has been achieved.' },
        { de: 'Im Sandkasten ist alles frei, ohne Geld und ohne Aufträge.', en: 'In the sandbox everything is free, with no money and no contracts.' },
      ],
    },
    {
      titel: { de: 'Mehrspieler', en: 'Multiplayer' },
      punkte: [
        { de: 'Bis zu vier Spieler teilen sich eine Welt auf einem eigenen Server.', en: 'Up to four players share a world on a server of their own.' },
        { de: 'Die Karte zeigt die Schiffe und Markierungen der anderen.', en: 'The map shows the ships and markers of the others.' },
        { de: 'Ein Server lässt sich selbst betreiben, offen oder mit Beitrittspasswort.', en: 'A server can be self-hosted, open or with a join password.' },
        { de: 'Die Zeit der Welt steht still, solange niemand verbunden ist.', en: 'World time stands still while nobody is connected.' },
        { de: 'Wer in einer Karrierewelt eine Mission als Erster schafft, bekommt einen Zuschlag.', en: 'In a career world, whoever completes a mission first gets a bonus.' },
      ],
    },
    {
      titel: { de: 'Rund ums Spiel', en: 'Around the game' },
      punkte: [
        { de: 'Das Spiel läuft auf Android, Linux und Windows, auf Deutsch und Englisch.', en: 'The game runs on Android, Linux and Windows, in German and English.' },
        { de: 'Ein Bordbuch erklärt Himmelskörper und Begriffe, ein Wiki auf der Webseite geht tiefer.', en: 'An on-board guide explains bodies and terms, and a wiki on the website goes deeper.' },
        { de: 'Das Spiel lädt neue Fassungen selbst, die Fassungen für den PC sind signiert.', en: 'The game downloads new versions itself, and the PC versions are signed.' },
        { de: 'Die Grafik ist flach und entsteht vollständig aus dem Code.', en: 'The graphics are flat and are drawn entirely from code.' },
        { de: 'Ein Sparmodus schont schwächere Geräte.', en: 'A low-power mode goes easy on weaker devices.' },
      ],
    },
  ],
};
