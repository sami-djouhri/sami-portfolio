import type { Notiz } from './typ';

export const dockerUserCtorigdstport: Notiz = {
  slug: 'docker-user-ctorigdstport',
  datum: '2026-08-29',
  art: 'falle',
  schlagworte: ['docker', 'iptables', 'conntrack'],
  titel: {
    de: 'DOCKER-USER sieht den Container-Port, nicht den Port am Wirt',
    en: 'DOCKER-USER sees the container port, not the host port',
  },
  kurz: {
    de: 'Eine Regel mit `--dport` auf den veröffentlichten Port trifft oft kein einziges Paket. Die Kette läuft erst nach der Adressumsetzung, und dort steht schon der Port im Container.',
    en: 'A rule with `--dport` on the published port often matches no packet at all. The chain runs after address translation, where the packet already carries the container port.',
  },
  bloecke: [
    { typ: 'titel', text: { de: 'Was passiert', en: 'What happens' } },
    {
      typ: 'absatz',
      text: {
        de: 'Docker veröffentlicht einen Port per DNAT in der nat-Tabelle. Die Kette DOCKER-USER hängt in `FORWARD` und sieht das Paket erst danach. Der Zielport ist dort der Port im Container. Bei einer Zuordnung `8080:80` trägt das Paket also den Port 80.',
        en: 'Docker publishes a port with DNAT in the nat table. The DOCKER-USER chain hangs off `FORWARD` and only sees the packet afterwards. At that point the destination port is the one inside the container. With a mapping of `8080:80` so the packet carries port 80.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Die folgende Regel sieht deshalb nie ein Paket. Sie steht trotzdem in `iptables -S` und liest sich wie ein Schutz.',
        en: 'The following rule therefore never sees a packet. It still shows up in `iptables -S` and reads like protection.',
      },
    },
    {
      typ: 'code',
      code: '# matches nothing: after DNAT the destination port is 80\niptables -I DOCKER-USER -p tcp --dport 8080 ! -s 192.0.2.0/24 -j DROP',
    },
    {
      typ: 'absatz',
      text: {
        de: 'Sind beide Ports gleich, greift die Regel zufällig. Ändert später jemand die Zuordnung im Compose, ist der Schutz weg. An der Regel selbst ändert sich dabei nichts.',
        en: 'If both ports are the same, the rule works by accident. Once someone changes the mapping in Compose, the protection is gone. Nothing about the rule itself changes.',
      },
    },
    { typ: 'titel', text: { de: 'Was greift', en: 'What works' } },
    {
      typ: 'absatz',
      text: {
        de: 'Das Modul `conntrack` kennt den ursprünglichen Zielport der Verbindung, also den Port am Wirt. Darüber lässt sich die Regel schreiben.',
        en: 'The `conntrack` module knows the original destination port of the connection, which is the host port. The rule can be written against that.',
      },
    },
    {
      typ: 'code',
      code: 'CT="-m conntrack --ctorigdstport 8080"\n\n# inserted at position 1 each time, so read bottom to top\niptables -I DOCKER-USER 1 -p tcp $CT -j DROP\niptables -I DOCKER-USER 1 -p tcp $CT -s 192.0.2.0/24 -j RETURN\niptables -I DOCKER-USER 1 -p tcp $CT --ctstate RELATED,ESTABLISHED -j RETURN',
    },
    { typ: 'titel', text: { de: 'Die zweite Hälfte', en: 'The second half' } },
    {
      typ: 'absatz',
      text: {
        de: '`--ctorigdstport` beschreibt die Verbindung und nicht das einzelne Paket. Die Regel trifft deshalb auch die Antworten des Containers. Deren Absender ist die Adresse des Containers, und die steht in keiner Erlaubnisliste.',
        en: '`--ctorigdstport` describes the connection, not the single packet. The rule therefore also matches the replies from the container. Their source is the container address, which is on no allow list.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Ohne die Regel für `RELATED,ESTABLISHED` verwirft das abschließende `DROP` genau diese Antworten. Die Anfrage kommt an, die Antwort verschwindet, der Abruf läuft in eine Zeitüberschreitung. Von außen sieht das aus wie ein gesperrter Port, obwohl die Erlaubnis richtig steht. Beim Befund stieg der Zähler der `RETURN`-Regel, während der Zugriff scheiterte.',
        en: 'Without the `RELATED,ESTABLISHED` rule, the final `DROP` discards exactly those replies. The request arrives, the reply disappears, and the client runs into a timeout. From outside this looks like a blocked port, although the allow rule is correct. When this was found, the counter on the `RETURN` rule went up while access kept failing.',
      },
    },
    { typ: 'titel', text: { de: 'Prüfen', en: 'How to check' } },
    {
      typ: 'liste',
      punkte: [
        {
          de: 'Von einer erlaubten Adresse verbinden. Der Abruf muss eine vollständige Antwort liefern.',
          en: 'Connect from an allowed address. The request has to return a complete response.',
        },
        {
          de: 'Von einer fremden Adresse verbinden. Dabei muss der Zähler der `DROP`-Regel steigen. Steigt er nicht, hat sie nichts getroffen.',
          en: 'Connect from any other address. The counter on the `DROP` rule has to go up. If it does not, the rule matched nothing.',
        },
        {
          de: 'Wer Regeln maschinell gegen ein Soll prüft, sucht nach `--dport` und nach `--ctorigdstport`. Ein Prüfer, der nur `--dport` kennt, meldet jeden funktionierenden Schutz als fehlend.',
          en: 'Anyone checking rules against a target state by script has to look for both `--dport` and `--ctorigdstport`. A checker that only knows `--dport` reports every working lock as missing.',
        },
      ],
    },
    { typ: 'code', code: 'iptables -L DOCKER-USER -v -n --line-numbers' },
  ],
};
