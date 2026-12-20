import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'schach',
  stand: '2026-12-10',
  bereiche: [
    {
      titel: { de: 'Spielen gegen Stockfish', en: 'Playing Stockfish' },
      punkte: [
        { de: 'Stockfish läuft auf dem Telefon, eine Partie braucht kein Netz.', en: 'Stockfish runs on the phone, so a game needs no network.' },
        { de: 'Die Spielstärke reicht in festen Stufen vom Anfänger bis zur vollen Stärke.', en: 'Playing strength comes in fixed levels from beginner up to full strength.' },
        { de: 'Neben dem klassischen Gegner gibt es Gegner mit Spielstil, etwa angreifend, vorsichtig oder menschlich.', en: 'Besides the classic opponent there are opponents with a style, such as aggressive, cautious or human-like.' },
        { de: 'Uhren gibt es von Bullet bis Klassisch, dazu eine frei gewählte Bedenkzeit.', en: 'Clocks range from bullet to classical, plus a time control of your own choice.' },
        { de: 'Gezogen wird per Antippen oder per Wischen mit der Figur.', en: 'Moves are made by tapping or by dragging the piece.' },
        { de: 'Stockfish nimmt ein Remis nur an, wenn es selbst nicht besser steht.', en: 'Stockfish accepts a draw only when it is not better itself.' },
        { de: 'Dreifache Wiederholung und die 50-Züge-Regel beenden die Partie von selbst.', en: 'Threefold repetition and the fifty-move rule end the game automatically.' },
        { de: 'Die Zugregeln sind selbst geschrieben und werden gegen bekannte Zählwerte aus Referenzstellungen getestet.', en: 'The move rules are written from scratch and tested against known move counts from reference positions.' },
      ],
    },
    {
      titel: { de: 'Auswertung und Analyse', en: 'Review and analysis' },
      punkte: [
        { de: 'Jede Partie wird nach dem Ende von selbst mit voller Stärke ausgewertet.', en: 'Every game is reviewed at full strength automatically once it ends.' },
        { de: 'Die Auswertung zeigt die Genauigkeit je Seite und je Partiephase.', en: 'The review shows accuracy per side and per phase of the game.' },
        { de: 'Patzer, Fehler und ungenaue Züge sind markiert, der bessere Zug steht als Pfeil auf dem Brett.', en: 'Blunders, mistakes and inaccuracies are marked, and the better move appears as an arrow on the board.' },
        { de: 'Auf dem Analysebrett lassen sich beide Seiten frei ziehen und Varianten anlegen.', en: 'On the analysis board both sides can be moved freely and variations added.' },
        { de: 'Stockfish rechnet dort laufend und zeigt die drei besten Fortsetzungen mit Tiefe.', en: 'Stockfish keeps calculating there and shows the three best continuations with their depth.' },
        { de: 'Regelbasierte Erklärungen nennen Motive wie Gabel, Fesselung oder Mattdrohung.', en: 'Rule-based explanations name motifs such as forks, pins or mate threats.' },
        { de: 'Stellungen lassen sich als FEN oder PGN einfügen, von Hand aufstellen und als PGN oder FEN teilen.', en: 'Positions can be pasted as FEN or PGN, set up by hand and shared as PGN or FEN.' },
        { de: 'Am Ladegerät wertet die App liegengebliebene Partien aus, solange das Telefon ruht.', en: 'While charging and idle, the phone reviews games that are still waiting.' },
      ],
    },
    {
      titel: { de: 'Training', en: 'Training' },
      punkte: [
        { de: 'Taktikaufgaben kommen aus den eigenen Fehlern, aus eingebauten Sätzen und aus der Lichess-Sammlung.', en: 'Tactics puzzles come from your own mistakes, from built-in sets and from the Lichess collection.' },
                { de: 'Derselbe Fehler aus mehreren Partien ist eine Aufgabe, die häufigsten kommen zuerst.', en: 'The same mistake from several games is one puzzle, and the most frequent come first.' },
        { de: 'Fehler aus eigenen Partien kommen nach einem, drei und sieben Tagen wieder, auch wenn sie gleich gelöst wurden.', en: 'Mistakes from your own games come back after one, three and seven days, even if solved at once.' },
        { de: 'Falsch gelöste Aufgaben kommen nach wachsenden Abständen wieder.', en: 'Puzzles solved wrongly come back after growing intervals.' },
        { de: 'Für Aufgaben gibt es eine eigene Wertung neben der Wertung aus Partien.', en: 'Puzzles have their own rating next to the rating from games.' },
                { de: 'Der Aufgaben-Sturm gibt drei Minuten Zeit und erlaubt drei Fehler.', en: 'Puzzle storm gives three minutes and allows three mistakes.' },
        { de: 'Dazu gibt es drei Lichess-Stürme: drei Minuten, fünf Minuten und ohne Uhr, wo ein Fehler die Serie beendet. Die Wertung steigt von Aufgabe zu Aufgabe, ab 800, 1200, 1600 oder 2000.', en: 'There are also three Lichess storms: three minutes, five minutes and one without a clock, where one mistake ends the run. The rating rises from puzzle to puzzle, starting at 800, 1200, 1600 or 2000.' },
                { de: 'Grundendspiele werden gegen volle Stärke gespielt, jedes mit einer kurzen Lehre.', en: 'Basic endgames are played against full strength, each with a short lesson.' },
        { de: 'Jedes Endspiel gibt bis zu drei Sterne, nach Genauigkeit und Zahl der Züge. Remis-Endspiele haben das Halten als Ziel.', en: 'Each endgame awards up to three stars, by accuracy and number of moves. Drawn endgames have holding the draw as their goal.' },
        { de: 'Eröffnungslinien werden geübt und nach einem Plan mit wachsenden Abständen wiederholt.', en: 'Opening lines are practised and repeated on a schedule with growing intervals.' },
        { de: 'Aus dem Analysebrett lässt sich ein eigenes Repertoire anlegen und üben.', en: 'A personal repertoire can be built from the analysis board and practised.' },
        { de: 'Bekannte Eröffnungsfallen stehen mit einem Satz Erklärung zum Üben bereit.', en: 'Well-known opening traps are ready to practise, each with a one-line explanation.' },
        { de: 'Ein Koordinaten-Training fragt Felder aus Sicht von Weiß oder Schwarz ab.', en: 'A coordinates drill asks for squares from White’s or Black’s side.' },
      ],
    },
    {
      titel: { de: 'Sprache', en: 'Voice' },
      punkte: [
        { de: 'Züge lassen sich ansagen, die App gleicht das Gehörte mit den legalen Zügen ab.', en: 'Moves can be spoken, and the app matches what it heard against the legal moves.' },
        { de: 'Passen zwei Züge, fragt die App nach.', en: 'If two moves fit, the app asks which one is meant.' },
        { de: 'Die Spracherkennung läuft auf dem Telefon selbst.', en: 'Speech recognition runs on the phone itself.' },
        { de: 'Eine Stimme sagt die Antwort von Stockfish an.', en: 'A voice announces Stockfish’s reply.' },
        { de: 'Auf Wunsch hört die App nach jedem Zug wieder zu, während der Ansage bleibt das Mikrofon zu.', en: 'On request the app listens again after every move, with the microphone closed while it speaks.' },
        { de: 'Taktikaufgaben und Eröffnungslinien lassen sich ebenfalls per Sprache lösen.', en: 'Puzzles and opening lines can be solved by voice as well.' },
        { de: 'Nach der Partie beantwortet die App Fragen wie „schlimmster Fehler“ oder „warum“.', en: 'After the game the app answers questions like “worst mistake” or “why”.' },
      ],
    },
    {
      titel: { de: 'Statistik', en: 'Statistics' },
      punkte: [
        { de: 'Eine Elo-Wertung wird aus den Partien gegen die Stufen gerechnet.', en: 'An Elo rating is calculated from the games against the levels.' },
        { de: 'Die Bilanz steht gesamt und je Farbe, Stufe und Eröffnung.', en: 'Results are shown overall and per colour, level and opening.' },
        { de: 'Diagramme zeigen Wertungsverlauf, Partien je Woche und Genauigkeit je Partie.', en: 'Charts show rating history, games per week and accuracy per game.' },
        { de: 'Eine Auswertung des Spielstils nennt häufige Fehlerarten und die schwächste Eröffnung mit passender Übung.', en: 'A playing style summary names frequent kinds of mistakes and the weakest opening with a matching exercise.' },
        { de: 'Das Archiv lässt sich nach Ergebnis, Stufe, Eröffnung und Bedenkzeit filtern.', en: 'The archive can be filtered by result, level, opening and time control.' },
        { de: 'Gespielte Minuten können an den Kalender gehen und dort auf ein Wochenziel zählen.', en: 'Minutes played can be sent to the calendar, where they count towards a weekly goal.' },
      ],
    },
    {
      titel: { de: 'Online und Konto', en: 'Online and account' },
      punkte: [
        { de: 'Partien gegen Menschen im Haus entstehen über eine Lobby oder einen Beitrittscode.', en: 'Games against people in the house start from a lobby or a join code.' },
        { de: 'Eine Partie gegen Stockfish lässt sich im Browser anfangen und am Telefon weiterspielen.', en: 'A game against Stockfish can be started in the browser and continued on the phone.' },
        { de: 'Unter Menschen gibt es auch eine Fernpartie mit drei Tagen je Zug.', en: 'Between people there is also a correspondence game with three days per move.' },
        { de: 'Die Spieler schreiben sich im Chat, Ende zu Ende verschlüsselt und mit einem Prüfcode.', en: 'Players can chat, end-to-end encrypted and with a check code.' },
        { de: 'Tipp und Bewertung sind während einer Partie unter Menschen für alle gesperrt.', en: 'Hints and evaluation are locked for everyone while a game between people is running.' },
        { de: 'Das Profil zeigt die Bilanz gegen Stockfish und gegen jeden Gegner.', en: 'The profile shows results against Stockfish and against each opponent.' },
        { de: 'Partien und Trainingsstand lassen sich verschlüsselt beim Konto sichern, der Dienst kann sie nicht lesen.', en: 'Games and training progress can be backed up encrypted with the account, and the service cannot read them.' },
        { de: 'Mit dem Wiederherstellungsschlüssel kommt die Sicherung auf ein neues Telefon.', en: 'With the recovery key the backup can be restored on a new phone.' },
      ],
    },
    {
      titel: { de: 'Im Browser', en: 'In the browser' },
      punkte: [
        { de: 'Die Web-App spielt mit Maus, Touch oder ganz über die Tastatur.', en: 'The web app plays with mouse, touch or entirely from the keyboard.' },
        { de: 'Züge lassen sich auch dort sprechen, die Antworten werden vorgelesen.', en: 'Moves can be spoken there too, and replies are read aloud.' },
        { de: 'Ein Blindmodus blendet die Figuren aus.', en: 'A blindfold mode hides the pieces.' },
        { de: 'Als installierte App spielt sie ohne Netz weiter gegen eine Stockfish-Fassung im Browser.', en: 'Installed as an app, it keeps playing offline against a version of Stockfish in the browser.' },
        { de: 'Jeder Zug der Notation lässt sich anklicken und zeigt die Stellung danach.', en: 'Every move in the notation can be clicked to show the position after it.' },
      ],
    },
  ],
};
