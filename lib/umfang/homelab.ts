import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'homelab',
  stand: '2026-12-10',
  bereiche: [
    {
      titel: { de: 'Rechner und Container', en: 'Machines and containers' },
      punkte: [
        { de: 'Einplatinenrechner im Haus tragen Steuerung, Hausautomation und die meisten Apps in Docker-Containern.', en: 'Single-board computers in the house run the control plane, home automation and most apps in Docker containers.' },
        { de: 'Ein Proxmox-Cluster aus x86-Rechnern hält LXC-Container und VMs für Sprachmodelle, Bauen, Routing und Überwachung.', en: 'A Proxmox cluster of x86 machines holds LXC containers and VMs for language models, builds, routing and monitoring.' },
        { de: 'Ein weiterer Proxmox-Rechner läuft nur bei Bedarf und steht bewusst außerhalb des Clusters, damit das Quorum nicht an ihm hängt.', en: 'Another Proxmox machine only runs when needed and is deliberately kept out of the cluster so the quorum does not depend on it.' },
        { de: 'Eine Liste in Git hält für jeden Dienst Rechner, Klasse und Sollzustand fest.', en: 'A list in Git records the machine, class and target state of every service.' },
        { de: 'Alle 15 Minuten vergleicht ein Abgleich die Rechner im Haus mit dieser Liste und alarmiert je nach Klasse.', en: 'Every 15 minutes a check compares the machines at home with this list and raises an alert based on the class.' },
        { de: 'Docker-Images werden auf einem eigenen x86-Gast für ARM gebaut und erst danach auf den Steuerrechner geladen.', en: 'Docker images are built for ARM on a separate x86 guest and only then loaded onto the control machine.' },
        { de: 'Jede Nacht kommen die Images der laufenden Container in eine Registry im Haus, für einen Neuaufbau ohne Internet.', en: 'Every night the images of the running containers go into a registry in the house, for a rebuild without internet.' },
      ],
    },
    {
      titel: { de: 'Netz und Zugang', en: 'Network and access' },
      punkte: [
        { de: 'Ein nginx-Reverse-Proxy führt die internen Web-Dienste unter eigenen Namen mit HTTPS.', en: 'An nginx reverse proxy serves the internal web services under their own names over HTTPS.' },
        { de: 'Eine eigene Zertifizierungsstelle im Haus stellt die Zertifikate für die internen Namen aus.', en: 'A certificate authority in the house issues the certificates for the internal names.' },
        { de: 'Die Anmeldung an mehreren Web-Diensten läuft über SSO mit Authelia.', en: 'Signing in to several web services goes through single sign-on with Authelia.' },
        { de: 'WireGuard verbindet Geräte nur aus dem eigenen WLAN, einen Fernzugang ins Heimnetz gibt es nicht.', en: 'WireGuard connects devices only from the home Wi-Fi, and there is no remote access into the home network.' },
        { de: 'Die Docker-Netze sind in Zonen für Proxy, Kern, Apps und Verwaltung getrennt.', en: 'The Docker networks are split into zones for proxy, core, apps and management.' },
        { de: 'AdGuard filtert DNS für das ganze Heimnetz, ein zweiter AdGuard auf einem anderen Rechner springt bei einem Ausfall ein.', en: 'AdGuard filters DNS for the whole home network, and a second AdGuard on another machine takes over if the first one fails.' },
        { de: 'Ein regelmäßiger Scan meldet jeden Port im Heimnetz, der neu geöffnet wurde.', en: 'A regular scan reports every port in the home network that has newly been opened.' },
        { de: 'Öffentliche Apps im Haus sind nur über einen Cloudflare-Tunnel erreichbar, ohne offenen Port am Anschluss.', en: 'Public apps at home are reachable only through a Cloudflare tunnel, with no open port on the home connection.' },
      ],
    },
    {
      titel: { de: 'Gemieteter Server', en: 'Rented server' },
      punkte: [
        { de: 'Diese Seite und die eigene Mail laufen auf einem gemieteten Server außerhalb des Heimnetzes.', en: 'This site and my own mail run on a rented server outside the home network.' },
        { de: 'Caddy nimmt dort alle Web-Anfragen an und reicht sie nur lokal an die Container weiter.', en: 'Caddy takes every web request there and passes it on only locally to the containers.' },
        { de: 'Diese Seite liegt dort nur als fertige Dateien, der Quelltext bleibt im Haus.', en: 'This site is stored there only as built files, and the source code stays at home.' },
        { de: 'Ein Mailserver mit mailcow trägt die Mail der eigenen Domains.', en: 'A mailcow mail server handles the mail for my own domains.' },
        { de: 'Gatus prüft vom selben Server aus die öffentlichen Adressen.', en: 'Gatus checks the public addresses from the same server.' },
      ],
    },
    {
      titel: { de: 'Sicherung und Wiederanlauf', en: 'Backup and recovery' },
      punkte: [
        { de: 'Jeder Rechner sichert verschlüsselt mit restic auf einen Speicher außer Haus.', en: 'Every machine backs up encrypted with restic to storage outside the house.' },
        { de: 'Vor jeder Sicherung entstehen konsistente Kopien der Datenbanken.', en: 'Consistent copies of the databases are made before every backup.' },
        { de: 'Proxmox Backup Server sichert die Gäste des Clusters zusätzlich im Haus.', en: 'Proxmox Backup Server also backs up the cluster guests inside the house.' },
        { de: 'Alle vier Stunden prüft ein Wächter, ob jeder Rechner eine frische Sicherung außer Haus hat.', en: 'Every four hours a watcher checks that every machine has a fresh off-site backup.' },
        { de: 'Jede Woche wird aus jeder Sicherung eine Probe zurückgespielt, Datenbankkopien eingeschlossen.', en: 'Every week a sample is restored from each backup, database copies included.' },
        { de: 'Einmal im Monat starten Gitea und der Kalender aus der Sicherung in Wegwerf-Containern, und die Dauer wird gemessen.', en: 'Once a month Gitea and the calendar are started from the backup in throwaway containers, and the time it takes is measured.' },
      ],
    },
    {
      titel: { de: 'Überwachung und Alarm', en: 'Monitoring and alerts' },
      punkte: [
        { de: 'Prometheus sammelt die Messwerte aller Rechner, Grafana zeigt sie an, Loki sammelt die Logs.', en: 'Prometheus collects the metrics of every machine, Grafana displays them and Loki gathers the logs.' },
        { de: 'Alle Meldungen laufen über MQTT an ein Regelwerk, das entscheidet, was per ntfy aufs Telefon geht.', en: 'All alerts go over MQTT to a rule engine that decides what is pushed to the phone through ntfy.' },
        { de: 'Alle sechs Stunden geht eine Probe-Nachricht durch den ganzen Meldeweg und wird am Ende gesucht.', en: 'Every six hours a test message passes through the whole alert path and is looked for at the end.' },
        { de: 'Steht Prometheus, schlägt ein Totmannschalter über healthchecks an.', en: 'If Prometheus stops, a dead man\'s switch goes off through healthchecks.' },
        { de: 'Jeder Wächter schreibt einen Herzschlag, und ein Register meldet jeden, der stehen bleibt.', en: 'Every watcher writes a heartbeat, and a register reports any watcher that stops.' },
        { de: 'Wiederkehrende Fehler wie ausgefallene systemd-Units werden erkannt und zum Teil selbst behoben.', en: 'Recurring faults such as failed systemd units are detected and some of them are fixed automatically.' },
        { de: 'Einmal pro Woche wird ein unkritischer Dienst beendet und geprüft, ob er von selbst gesund zurückkommt.', en: 'Once a week a non-critical service is shut down to check that it comes back healthy on its own.' },
      ],
    },
    {
      titel: { de: 'Smart Home', en: 'Smart home' },
      punkte: [
        { de: 'Home Assistant steuert Licht, Heizung und Sensoren im Haus.', en: 'Home Assistant controls lights, heating and sensors in the house.' },
        { de: 'Die Zigbee-Geräte hängen über ZHA an einem USB-Funkstick.', en: 'The Zigbee devices are connected through ZHA to a USB radio stick.' },
        { de: 'Die Netzwerkidentität des Zigbee-Netzes wird eigens gesichert, damit ein Ersatzstick die Geräte ohne neues Anlernen übernimmt.', en: 'The identity of the Zigbee network is backed up separately, so a replacement stick takes over the devices without pairing them again.' },
        { de: 'Der Tagestyp aus dem Kalender steuert die Automationen, etwa an Feiertagen oder im Urlaub.', en: 'The day type from the calendar drives the automations, for example on public holidays or during a vacation.' },
        { de: 'Ein Prüfer meldet Automationen, die auslösen, aber ein Ziel schalten, das nicht antwortet.', en: 'A checker reports automations that trigger but switch a target that does not respond.' },
      ],
    },
    {
      titel: { de: 'Sprache und Modelle', en: 'Speech and models' },
      arbeit: 'lokale-ki',
      punkte: [
        { de: 'Ein Sprachassistent mit Weckwort beantwortet Hausbefehle über Home Assistant.', en: 'A voice assistant with a wake word handles home commands through Home Assistant.' },
        { de: 'Sprachmodelle, Spracherkennung und Stimme laufen auf eigenen und einem gemieteten Rechner hinter einem Gateway.', en: 'Language models, speech recognition and voice run on my own machines and one rented server behind a gateway.' },
      ],
    },
    {
      titel: { de: 'Betrieb auf Abruf', en: 'On-demand operation' },
      arbeit: 'ressourcen-arbiter',
      punkte: [
        { de: 'Selten genutzte Web-Dienste starten beim ersten Aufruf und gehen nach einer halben Stunde ohne Zugriff wieder schlafen.', en: 'Rarely used web services start on the first request and go back to sleep after half an hour without access.' },
        { de: 'Spielserver auf einem gemieteten Server starten nach Bedarf, ein Regler plant dabei den Arbeitsspeicher.', en: 'Game servers on a rented server start when needed, and a controller plans the memory for them.' },
        { de: 'Die Spielwelten werden jede Nacht gesichert, bei einem Teil der Spiele zusätzlich nach jedem Autosave.', en: 'The game worlds are backed up every night, and for some of the games also after every autosave.' },
      ],
    },
    {
      titel: { de: 'Code und Sicherheit', en: 'Code and security' },
      punkte: [
        { de: 'Gitea hält jedes Repository im Haus, ein eigener Runner prüft Code bei jedem Push mit Gitea Actions.', en: 'Gitea keeps every repository in the house, and a runner of my own tests code on every push with Gitea Actions.' },
        { de: 'Die Jobs des Runners erreichen nur Gitea und die Paketquellen.', en: 'The runner’s jobs can only reach Gitea and the package sources.' },
        { de: 'Renovate schlägt Updates als Pull Request vor, gemergt wird von Hand.', en: 'Renovate proposes updates as pull requests, and merging is done by hand.' },
        { de: 'Trivy prüft die Images der laufenden Container regelmäßig auf bekannte Lücken.', en: 'Trivy regularly checks the images of the running containers for known vulnerabilities.' },
        { de: 'Jeden Tag wird geprüft, ob für die eigenen Domains ein Zertifikat von einer fremden Stelle ausgestellt wurde.', en: 'Every day a check looks for certificates for my own domains issued by an unknown authority.' },
        { de: 'Fiel nachts etwas aus, kommt morgens eine Nachricht, nach einer ruhigen Nacht kommt nichts.', en: 'If something failed overnight, a message arrives in the morning, and after a quiet night nothing comes.' },
      ],
    },
  ],
};
