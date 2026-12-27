import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'gartiko',
  stand: '2026-12-24',
  bereiche: [
    {
      titel: { de: 'Pflanzen pflegen', en: 'Caring for plants' },
      punkte: [
        { de: 'Eine Pflanze wird mit Art aus dem Atlas angelegt, die Pflegewerte der Art werden dabei vorbelegt.', en: 'A plant is added with a species from the atlas, which pre-fills the care values of that species.' },
        { de: 'Beim Anlegen stehen drinnen oder draußen, Topfgröße und Substrat zur Wahl.', en: 'When adding a plant you choose indoor or outdoor, pot size and substrate.' },
        { de: 'Gießen und Düngen werden mit Menge und Dünger eingetragen.', en: 'Watering and feeding are logged with the amount and the fertilizer used.' },
        { de: 'Eine Fingerprobe der Erde in fünf Stufen rechnet die nächste Gießprognose neu.', en: 'A five-level finger test of the soil recalculates the next watering forecast.' },
        { de: 'pH und EC, Gewicht und Umtopfen lassen sich je Pflanze festhalten.', en: 'pH and EC, weight and repotting can be recorded for each plant.' },
        { de: 'Die Pflanze wechselt von Phase zu Phase, und ein falscher Phasenbeginn lässt sich korrigieren.', en: 'The plant moves from phase to phase, and a wrong phase start date can be corrected.' },
        { de: 'Einträge im Verlauf lassen sich nachträglich ändern oder löschen.', en: 'Entries in the history can be edited or deleted afterwards.' },
        { de: 'Eine fertige Pflanze wird abgeschlossen und wandert ins Archiv.', en: 'A finished plant is closed and moves to the archive.' },
      ],
    },
    {
      titel: { de: 'Überblick und Tagebuch', en: 'Overview and journal' },
      punkte: [
        { de: 'Die Seite „Heute“ zeigt, welche Pflanzen gerade Pflege brauchen.', en: 'The “Today” page shows which plants need care right now.' },
        { de: 'Der Kalender sortiert anstehende Pflege nach akut, nächsten 48 Stunden und dieser Woche.', en: 'The calendar sorts upcoming care into urgent, the next 48 hours and this week.' },
        { de: 'Je Pflanze gibt es Notizen, Beobachtungen und einen Wachstumseintrag pro Woche.', en: 'Each plant has notes, observations and one growth entry per week.' },
        { de: 'Fotos werden je Pflanze hochgeladen, eines davon wird das Titelbild.', en: 'Photos are uploaded per plant, and one of them becomes the cover image.' },
        { de: 'Eine Gießerinnerung lässt sich um einige Tage verschieben.', en: 'A watering reminder can be pushed back by a few days.' },
        { de: 'Erinnerungen kommen als Browser-Benachrichtigung und über den Discord-Bot.', en: 'Reminders arrive as browser notifications and through the Discord bot.' },
        { de: 'Ein Verlauf zeigt alle bisherigen Benachrichtigungen.', en: 'A history page lists all past notifications.' },
      ],
    },
    {
      titel: { de: 'Wissen und Doktor', en: 'Knowledge and plant doctor' },
      punkte: [
        { de: 'Das Lexikon zeigt das Pflanzenwissen als Wiki mit Suche und als Baum.', en: 'The lexicon shows the plant knowledge as a searchable wiki and as a tree.' },
        { de: 'Der Atlas nennt die Pflege-Eckdaten je Art und den eigenen Bestand je Gruppe.', en: 'The atlas lists the key care data per species and your own plants per group.' },
        { de: 'Im Doktor werden Symptome frei beschrieben und mögliche Diagnosen nach Merkmalen gereiht.', en: 'In the plant doctor you describe symptoms in your own words and get likely diagnoses ranked by their signs.' },
        { de: 'Wer eine Sorte wählt, sieht zuerst die Krankheiten, für die diese Sorte anfällig ist.', en: 'If you pick a variety, the diseases that variety is prone to are listed first.' },
        { de: 'Ein Befund wird als Fall mit Verlauf, Status und Fotos weitergeführt.', en: 'A finding is tracked as a case with its own history, status and photos.' },
        { de: 'Ein Rechner ermittelt VPD und Taupunkt aus Temperatur und Luftfeuchte.', en: 'A calculator works out VPD and dew point from temperature and humidity.' },
        { de: 'Ein Dünger- und EC-Rechner nimmt die Zielwerte der gewählten Phase.', en: 'A fertilizer and EC calculator uses the target values of the chosen phase.' },
      ],
    },
    {
      titel: { de: 'Klima und Home Assistant', en: 'Climate and Home Assistant' },
      punkte: [
        { de: 'Für Pflanzen draußen holt Gartiko Temperatur und Luftfeuchte zum eingetragenen Ort.', en: 'For outdoor plants Gartiko fetches temperature and humidity for the location you entered.' },
        { de: 'Gemeldeter Regen wird bei allen Pflanzen draußen am selben Ort eingetragen.', en: 'Reported rain is logged for every outdoor plant at the same location.' },
        { de: 'Eine eigene Home-Assistant-Integration sendet Klimawerte signiert an eine Pflanze.', en: 'A dedicated Home Assistant integration sends signed climate readings to a plant.' },
        { de: 'Gartiko hält dafür keinen Zugang zu Home Assistant, nur einen Schlüssel je Pflanze.', en: 'Gartiko keeps no access to Home Assistant for this, only one key per plant.' },
        { de: 'Home Assistant bekommt je Pflanze ein Gerät mit Sensoren für Zustand, Phase und nächste Pflege.', en: 'Home Assistant gets a device per plant with sensors for status, phase and next care step.' },
      ],
    },
    {
      titel: { de: 'Konto und Android-App', en: 'Account and Android app' },
      punkte: [
        { de: 'Die Anmeldung geht mit E-Mail und Passwort, mit Google oder mit Discord.', en: 'You can sign in with email and password, with Google or with Discord.' },
        { de: 'Die Android-App wird im Browser mit dem Konto verbunden, ein Passwort kommt nicht in die App.', en: 'The Android app is linked to the account in the browser, and no password is stored in the app.' },
        { de: 'Die App zeigt Garten, Pflanzen, Tagebücher und Lexikon auch ohne Netz.', en: 'The app shows the garden, plants, journals and lexicon even without a connection.' },
        { de: 'Einträge und Fotos ohne Netz werden mit ihrer Uhrzeit gemerkt und später gesendet.', en: 'Entries and photos made offline are kept with their time and sent later.' },
        { de: 'Regen und Klimawerte lassen sich in der App eintragen, auch ohne Netz.', en: 'Rain and climate readings can be logged in the app, even offline.' },
        { de: 'Der Doktor in der App arbeitet ohne Netz aus dem gespeicherten Lexikon.', en: 'The plant doctor in the app works offline from the stored lexicon.' },
        { de: 'Verbundene Geräte lassen sich in den Einstellungen einzeln trennen.', en: 'Linked devices can be disconnected one by one in the settings.' },
        { de: 'Alle eigenen Daten lassen sich nach einer Bestätigung endgültig löschen.', en: 'All of your own data can be deleted for good after a confirmation.' },
      ],
    },
    {
      titel: { de: 'Gartiko-Bot', en: 'Gartiko bot' },
      satz: { de: 'Der Discord-Bot führt dieselben Pflanzen wie die Website.', en: 'The Discord bot works on the same plants as the website.' },
      punkte: [
        { de: 'Pflanzen werden in Discord angelegt, gegossen, gedüngt und in die nächste Phase gesetzt.', en: 'Plants can be added, watered, fed and moved to the next phase from Discord.' },
        { de: 'Der Bot zeigt das Tagebuch einer Pflanze so, wie es auf der Website steht.', en: 'The bot shows a plant’s journal as it appears on the website.' },
        { de: 'Ein Symptom-Prüfer führt Schritt für Schritt zu möglichen Ursachen.', en: 'A symptom checker leads step by step to possible causes.' },
        { de: 'Klimawerte bekommen eine Bewertung mit VPD und Taupunkt.', en: 'Climate readings get an assessment with VPD and dew point.' },
        { de: 'Ein Wochenbericht zu den eigenen Pflanzen kommt auf Wunsch als Direktnachricht.', en: 'A weekly report on your own plants can be sent as a direct message.' },
      ],
    },
  ],
};
