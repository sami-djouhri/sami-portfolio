import type { Fallstudie } from './typ';

const homelabApp: Fallstudie = {
  steckbrief: {
    beschreibung: {
      de: 'Tardis ist die Betriebsoberfläche des Homelabs, als Web-Oberfläche im Heimnetz und als Android-App. Dienste werden darüber gesteuert und gelesen, ohne SSH. Schritte, die root brauchen, liegen als feste Skripte bereit und laufen erst nach einer Unterschrift am Telefon.',
      en: 'Tardis is the operations surface of the homelab, as a web interface on the home network and as an Android app. Services are controlled and read through it, without SSH. Steps that need root are kept as fixed scripts and only run after a signature on the phone.',
    },
    funktionen: [
      {
        de: 'Dienste je Rechner starten, stoppen und neu starten, Logs lesen. Der Zustand wird gegen die Dienst-Liste gelesen.',
        en: 'Start, stop and restart services per machine, read logs. The state is read against the service list.',
      },
      {
        de: 'Feste Skripte ansehen und per Fingerabdruck freigeben. Die Ausgabe steht während des Laufs in der App.',
        en: 'View fixed scripts and approve them by fingerprint. The output shows up in the app while the script runs.',
      },
      {
        de: 'Deploys und Neustarts, die die Selbstheilung vorschlägt, stehen in derselben Freigabeliste.',
        en: 'Deploys and restarts proposed by self-healing sit in the same approval list.',
      },
      {
        de: 'Eine Karte der Abhängigkeiten zeigt, was mit ausfällt, wenn ein Dienst steht.',
        en: 'A dependency map shows what goes down with a service that has stopped.',
      },
      {
        de: 'Gekoppelte Geräte lassen sich einzeln aussperren, auch von einem anderen Gerät aus.',
        en: 'Paired devices can be locked out one by one, also from another device.',
      },
    ],
    umfang: {
      de: 'Eine Web-Oberfläche, eine native Android-App und ein eigenes Gateway für die App. Auf jedem Zielrechner wartet ein Läufer, der nur Unterschriebenes ausführt.',
      en: 'A web interface, a native Android app and a gateway of its own for the app. On every target machine a runner waits that only executes what is signed.',
    },
    entschieden: {
      de: 'Betrieb ohne Shell. Eingriffe mit root-Rechten laufen nur als unterschriebenes, festes Skript, und geprüft wird auf dem Zielrechner.',
      en: 'Operations without a shell. Actions with root rights only run as a signed, fixed script, and the check happens on the target machine.',
    },
    laeuft: {
      de: 'Im täglichen Betrieb seit 2026. Die Befehls-Freigabe gibt es seit November 2026.',
      en: 'In daily use since 2026. Command approval has existed since November 2026.',
    },
  },
  problem: {
    de: 'Im Homelab endet fast jeder Handgriff in einer Shell. Wer dort einen Befehl einfügt, führt aus, was gerade im Zwischenspeicher steht. Festgehalten wird dabei nichts, weder der Text noch die Freigabe. Tardis macht den Betrieb ohne Shell möglich. Dienste werden über eine Web-Oberfläche und eine Android-App gesteuert. Schritte mit root-Rechten liegen als feste Skripte bereit und werden am Telefon per Unterschrift freigegeben.',
    en: 'In the homelab almost every task ends in a shell. Whoever pastes a command there runs whatever is in the clipboard at that moment. Nothing gets recorded, neither the text nor the approval. Tardis makes operations without a shell possible. Services are controlled through a web interface and an Android app. Steps with root rights are kept as fixed scripts and are approved on the phone by signature.',
  },
  approach: [
    {
      de: 'Web-Oberfläche und App greifen auf dieselbe Steuerung zu. Die Web-Oberfläche meldet sich über SSO an, die App über ein Gateway, das nur für sie da ist. Das frühere Web-Cockpit für den Betrieb ist in Tardis aufgegangen.',
      en: 'The web interface and the app use the same control layer. The web interface signs in through SSO, the app through a gateway that exists only for it. The former web cockpit for operations has been merged into Tardis.',
    },
    {
      de: 'Docker erreicht die Steuerung nur über einen Socket-Proxy, in dem Container-Exec abgeschaltet ist. Starten, Stoppen und Logs lesen geht, eine Shell im Container nicht. Die Steuerung und ihr Proxy stehen auf einer Schutzliste, die Stopp und Neustart über diesen Weg abweist.',
      en: 'The control layer reaches Docker only through a socket proxy with container exec switched off. Starting, stopping and reading logs works, a shell inside a container does not. The control layer and its proxy are on a protection list that rejects stop and restart through this path.',
    },
    {
      de: 'Die App kennt fünf Zustände statt zwei. Ein Dienst, der laut Liste absichtlich steht, gilt als „bewusst aus“. Steht für einen Dienst nichts in der Liste, heißt er „unbewertet“.',
      en: 'The app knows five states instead of two. A service that is stopped on purpose according to the list counts as "deliberately off". If the list has nothing on a service, it is called "unassessed".',
    },
    {
      de: 'Gekoppelt wird per QR-Code aus dem VPN heraus. Das Telefon erzeugt dabei im Android-KeyStore einen Schlüssel, der das Gerät nicht verlassen kann, und tauscht ihn gegen ein Zertifikat und ein Token. Jedes Token steht in einem Geräte-Register und lässt sich einzeln widerrufen.',
      en: 'Pairing happens by QR code from inside the VPN. The phone creates a key in the Android KeyStore that cannot leave the device, and exchanges it for a certificate and a token. Every token is recorded in a device register and can be revoked on its own.',
    },
    {
      de: 'Für Freigaben hat das Telefon einen zweiten Schlüssel. Er unterschreibt nur nach Fingerabdruck oder Geräte-PIN. Unterschrieben wird ein fester Text mit Zielrechner, Kennung und Prüfsumme des Inhalts.',
      en: 'For approvals the phone has a second key. It only signs after a fingerprint or device PIN. What gets signed is a fixed text with the target machine, an identifier and a checksum of the content.',
    },
    {
      de: 'Ein Befehl ist ein Skript mit Kopfzeilen für Zweck und Rückweg. Die App zeigt den ganzen Text, freigeben lässt er sich erst nach dem Aufklappen. Auf dem Zielrechner prüft ein Läufer die Unterschrift gegen eine Schlüsseldatei, die nur root ändern kann, und rechnet die Prüfsumme nach. Jede Unterschrift gilt einmal und höchstens einen Tag.',
      en: 'A command is a script with header lines for its purpose and the way back. The app shows the full text, and it can only be approved after expanding it. On the target machine a runner checks the signature against a key file that only root can change, and recomputes the checksum. Every signature is valid once and for one day at most.',
    },
    {
      de: 'Ein Deploy folgt demselben Muster. Der Zielrechner holt einen Commit erst nach gültiger Unterschrift und baut ihn. Ist der Dienst danach nicht gesund, rollt er auf den letzten guten Stand zurück.',
      en: 'A deploy follows the same pattern. The target machine only fetches and builds a commit after a valid signature. If the service is not healthy afterwards, it rolls back to the last good state.',
    },
  ],
  architecture: {
    summary: {
      de: 'Zwei Oberflächen teilen einen Weg zur Steuerung. Die App erreicht ihr Gateway nur über das VPN im eigenen WLAN. Lesen und einfache Eingriffe laufen über die Steuer-API und den Socket-Proxy. Was root braucht oder neuen Code ausrollt, braucht eine Unterschrift aus dem Telefon, und gültig wird sie erst auf dem Zielrechner.',
      en: 'Two surfaces share one path to the control layer. The app reaches its gateway only through the VPN on the home Wi-Fi. Reading and simple actions go through the control API and the socket proxy. Anything that needs root or rolls out new code needs a signature from the phone, and it only becomes valid on the target machine.',
    },
    tiers: [
      {
        label: { de: 'Bedienung', en: 'Operation' },
        nodes: [
          {
            id: 'web',
            kind: 'edge',
            label: { de: 'Web-Oberfläche', en: 'Web interface' },
            note: { de: 'SSO, nur im Heimnetz', en: 'SSO, home network only' },
          },
          {
            id: 'app',
            kind: 'edge',
            label: { de: 'Android-App', en: 'Android app' },
            note: { de: 'gekoppelt per QR', en: 'paired by QR' },
          },
          {
            id: 'schluessel',
            kind: 'edge',
            label: { de: 'Freigabeschlüssel', en: 'Approval key' },
            note: { de: 'im Telefon, nach Fingerabdruck', en: 'in the phone, after fingerprint' },
          },
        ],
      },
      {
        label: { de: 'Zugang', en: 'Access' },
        nodes: [
          {
            id: 'vpn',
            kind: 'core',
            label: { de: 'VPN', en: 'VPN' },
            note: { de: 'nur im eigenen WLAN', en: 'home Wi-Fi only' },
          },
          {
            id: 'gateway',
            kind: 'core',
            label: { de: 'Gateway der App', en: 'App gateway' },
            note: { de: 'Token je Gerät, widerrufbar', en: 'token per device, revocable' },
          },
          {
            id: 'api',
            kind: 'core',
            label: { de: 'Steuer-API', en: 'Control API' },
          },
        ],
      },
      {
        label: { de: 'Wirkung', en: 'Effect' },
        nodes: [
          {
            id: 'proxy',
            kind: 'consumer',
            label: { de: 'Socket-Proxy', en: 'Socket proxy' },
            note: { de: 'ohne Container-Exec', en: 'no container exec' },
          },
          {
            id: 'laeufer',
            kind: 'consumer',
            label: { de: 'Läufer als root', en: 'Runner as root' },
            note: { de: 'prüft Unterschrift und Prüfsumme', en: 'checks signature and checksum' },
          },
          {
            id: 'deploy',
            kind: 'consumer',
            label: { de: 'Deploy nach Freigabe', en: 'Deploy after approval' },
            note: { de: 'mit Rückfall', en: 'with rollback' },
          },
        ],
      },
      {
        label: { de: 'Quellen', en: 'Sources' },
        nodes: [
          {
            id: 'liste',
            kind: 'data',
            label: { de: 'Dienst-Liste', en: 'Service list' },
            note: { de: 'Soll je Dienst', en: 'target state per service' },
          },
          {
            id: 'messwerte',
            kind: 'data',
            label: { de: 'Messwerte und Alarme', en: 'Metrics and alerts' },
          },
        ],
      },
    ],
    flows: [
      { from: 'web', to: 'api' },
      { from: 'app', to: 'vpn' },
      { from: 'vpn', to: 'gateway' },
      { from: 'gateway', to: 'api', label: { de: 'Dienste, Logs', en: 'services, logs' } },
      { from: 'api', to: 'proxy', label: { de: 'starten, stoppen', en: 'start, stop' } },
      { from: 'schluessel', to: 'gateway', label: { de: 'Unterschrift', en: 'signature' } },
      { from: 'gateway', to: 'laeufer', label: { de: 'Befehl', en: 'command' } },
      { from: 'gateway', to: 'deploy', label: { de: 'Commit', en: 'commit' } },
      { from: 'liste', to: 'api', label: { de: 'Soll', en: 'target' } },
      { from: 'messwerte', to: 'api' },
    ],
  },
  result: [
    {
      de: 'Neu starten, stoppen und Logs lesen geht vom Telefon und vom Browser aus, ohne SSH.',
      en: 'Restarting, stopping and reading logs works from the phone and the browser, without SSH.',
    },
    {
      de: 'Wartungsschritte mit festem Skript laufen als Freigabe in der App. Ein laufendes Skript lässt sich mit einer eigenen Unterschrift abbrechen. Das Ergebnis bleibt im Verlauf.',
      en: 'Maintenance steps with a fixed script run as an approval in the app. A running script can be stopped with a signature of its own. The result stays in the history.',
    },
    {
      de: 'Ein Skript, das fehlerfrei gelaufen ist, verschwindet von selbst aus der Liste. Ein gescheitertes wartet nicht mehr auf eine Freigabe, bis es nachgebessert ist.',
      en: 'A script that ran without errors disappears from the list on its own. A failed one no longer waits for approval until it has been fixed.',
    },
    {
      de: 'Ein verlorenes Telefon lässt sich von einem anderen Gerät aus aussperren. Der Widerruf gilt für alle Token dieses Geräts.',
      en: 'A lost phone can be locked out from another device. The revocation applies to all tokens of that device.',
    },
    {
      de: 'Ein Demo-Modus zeigt die App mit erfundenen Daten, ganz ohne Gateway. Der Quelltext der App ist öffentlich.',
      en: 'A demo mode shows the app with made-up data, without any gateway. The source code of the app is public.',
    },
  ],
  decisions: [
    {
      title: { de: 'Feste Skripte statt Terminal', en: 'Fixed scripts instead of a terminal' },
      body: {
        de: 'Einen Befehl ins Terminal zu kopieren heißt, dem Zwischenspeicher zu vertrauen. Ich wollte vor dem Lauf den ganzen Text sehen und ihn mit dem Finger bestätigen. Deshalb ist jeder Schritt ein Skript, und die Unterschrift deckt genau diesen Text.',
        en: 'Copying a command into a terminal means trusting the clipboard. I wanted to see the full text before it runs and confirm it with my finger. So every step is a script, and the signature covers exactly that text.',
      },
    },
    {
      title: { de: 'Geprüft wird auf dem Zielrechner', en: 'The check happens on the target machine' },
      body: {
        de: 'Das Gateway prüft Unterschriften auch, aber nur für eine klare Fehlermeldung. Gültig wird eine Freigabe erst beim Läufer, der seinen Schlüssel aus einer root-eigenen Datei liest. Ausgeführt wird der unterschriebene Text aus der Anfrage. Wer nach der Unterschrift die Datei auf der Platte tauscht, ändert damit nichts.',
        en: 'The gateway checks signatures too, but only to give a clear error message. An approval only becomes valid at the runner, which reads its key from a root-owned file. What runs is the signed text from the request. Swapping the file on disk after the signature changes nothing.',
      },
    },
    {
      title: { de: 'Kein Zugang von unterwegs', en: 'No access from outside the house' },
      body: {
        de: 'Das VPN, über das die App ihr Gateway erreicht, ist nur aus dem eigenen WLAN erreichbar. Ein Weg von außen war technisch fertig. Ich habe ihn verworfen, weil mir ein dauerhaft offener Eingang ins Heimnetz mehr wiegt als der Nutzen.',
        en: 'The VPN the app uses to reach its gateway is only reachable from the home Wi-Fi. A path from outside was technically ready. I dropped it, because a permanently open entrance into the home network weighs more for me than the benefit.',
      },
    },
    {
      title: { de: 'Fünf Zustände statt zwei', en: 'Five states instead of two' },
      body: {
        de: 'Ein Homelab hält Dienste absichtlich still, etwa Rückfall-Instanzen oder Dienste auf Abruf. Zählten die als Störung, ginge der eine echte Befund in der Liste unter. Was die Liste nicht kennt, nennt die App „unbewertet“ und zählt es getrennt.',
        en: 'A homelab keeps services stopped on purpose, such as fallback instances or on-demand services. If those counted as failures, the one real finding would get lost in the list. Whatever the list does not know, the app calls "unassessed" and counts it separately.',
      },
    },
    {
      title: { de: 'Nativ, wegen des Schlüssels', en: 'Native, because of the key' },
      body: {
        de: 'Die Unterschrift braucht einen Schlüssel, der an Fingerabdruck oder PIN gebunden ist und das Telefon nicht verlassen kann. Das bietet der Android-KeyStore, und eine Web-Oberfläche kommt an ihn nicht heran. Deshalb ist die App nativ mit Jetpack Compose gebaut.',
        en: 'The signature needs a key that is bound to a fingerprint or PIN and cannot leave the phone. The Android KeyStore provides that, and a web interface cannot reach it. So the app is built natively with Jetpack Compose.',
      },
    },
  ],
  metrics: [
    {
      label: { de: 'Zugang zur App', en: 'Access to the app' },
      value: { de: 'nur übers VPN im eigenen WLAN', en: 'only through the VPN on the home Wi-Fi' },
    },
    {
      label: { de: 'Freigabe', en: 'Approval' },
      value: { de: 'Fingerabdruck oder Geräte-PIN je Unterschrift', en: 'fingerprint or device PIN per signature' },
    },
    {
      label: { de: 'Befehls-Unterschrift', en: 'Command signature' },
      value: { de: 'einmal gültig, höchstens 24 Stunden', en: 'valid once, 24 hours at most' },
    },
    {
      label: { de: 'Zustände eines Dienstes', en: 'States of a service' },
      value: { de: 'fünf', en: 'five' },
    },
  ],
  timeline: [
    {
      when: { de: 'Frühjahr 2026', en: 'Spring 2026' },
      what: {
        de: 'Web-Oberfläche und erste Fassung der Android-App',
        en: 'Web interface and first version of the Android app',
      },
    },
    {
      when: { de: 'Juni 2026', en: 'June 2026' },
      what: {
        de: 'Eigenes Gateway für die App, Kopplung per QR-Code',
        en: 'Gateway of its own for the app, pairing by QR code',
      },
    },
    {
      when: { de: 'Sept. 2026', en: 'Sept 2026' },
      what: {
        de: 'Geräte-Register, jedes Gerät einzeln widerrufbar',
        en: 'Device register, every device revocable on its own',
      },
    },
    {
      when: { de: 'Okt. 2026', en: 'Oct 2026' },
      what: {
        de: 'Das Web-Cockpit für den Betrieb geht in Tardis auf, die App heißt seitdem ebenfalls Tardis',
        en: 'The web cockpit for operations is merged into Tardis, and the app has carried the name Tardis since then',
      },
    },
    {
      when: { de: 'Nov. 2026', en: 'Nov 2026' },
      what: {
        de: 'Deploy nach Unterschrift, Befehls-Freigabe mit root-Läufer, alle Freigaben in einer Liste',
        en: 'Deploy after signature, command approval with a root runner, all approvals in one list',
      },
    },
  ],
  limits: [
    {
      de: 'Die App funktioniert nur im eigenen WLAN. Von unterwegs gibt es keinen Zugriff.',
      en: 'The app only works on the home Wi-Fi. There is no access from outside the house.',
    },
    {
      de: 'Schritte, bei denen ein Geheimnis eingegeben oder angezeigt wird, passen nicht in ein Skript ohne Terminal. Sie laufen weiter von Hand.',
      en: 'Steps in which a secret is entered or displayed do not fit into a script without a terminal. They are still done by hand.',
    },
    {
      de: 'Die Prüfung stellt sicher, dass nichts ohne Freigabe läuft. Ob ein Skript das Richtige tut, entscheidet das Lesen vor der Unterschrift.',
      en: 'The check makes sure nothing runs without approval. Whether a script does the right thing is decided by reading it before signing.',
    },
    {
      de: 'Web-Oberfläche und Gateway laufen auf einem Rechner im Haus. Bei seinem Ausfall bleibt nur der Zugriff per Tastatur am Rechner.',
      en: 'The web interface and the gateway run on one machine in the house. If it fails, only keyboard access at the machine remains.',
    },
  ],
};

export default homelabApp;
