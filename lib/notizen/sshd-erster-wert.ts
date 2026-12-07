import type { Notiz } from './typ';

export const sshdErsterWert: Notiz = {
  slug: 'sshd-erster-wert',
  datum: '2026-09-16',
  art: 'falle',
  schlagworte: ['openssh', 'sshd', 'cloud-init'],
  titel: {
    de: 'sshd nimmt den ersten Wert, nicht den letzten',
    en: 'sshd takes the first value, not the last',
  },
  kurz: {
    de: '`PasswordAuthentication no` stand an fünf Stellen, und trotzdem war die Anmeldung per Passwort offen. Eine einzige Datei weiter vorn sagte `yes`.',
    en: '`PasswordAuthentication no` was set in five places, and password login was still open. A single file further up said `yes`.',
  },
  bloecke: [
    { typ: 'titel', text: { de: 'Der Befund', en: 'What was found' } },
    {
      typ: 'absatz',
      text: {
        de: 'Auf einem Server im Haus stand `PasswordAuthentication no` zweimal in `sshd_config` und in drei Dateien unter `sshd_config.d`. Wirksam war `yes`. Es kam aus `50-cloud-init.conf`, einem Rest der Erstinstallation.',
        en: 'On one server here, `PasswordAuthentication no` appeared twice in `sshd_config` and in three files under `sshd_config.d`. The effective value was `yes`. It came from `50-cloud-init.conf`, left over from the first install.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Für fast jede Option gilt in sshd der erste gefundene Wert. Spätere Zeilen werden ignoriert. Unter Debian und Ubuntu steht die Include-Zeile für `sshd_config.d` am Anfang von `sshd_config`. Die Drop-ins kommen also vor der Hauptdatei, und zwar in alphabetischer Reihenfolge.',
        en: 'For almost every option, sshd uses the first value it finds. Later lines are ignored. On Debian and Ubuntu the Include line for `sshd_config.d` sits at the top of `sshd_config`. The drop-ins are therefore read before the main file, in alphabetical order.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Eine Härtung in `99-hardening.conf` ist damit wirkungslos, sobald in einer Datei mit kleinerer Nummer das Gegenteil steht. Wer mit `grep` nachsieht, findet viermal `no` und hält die Sache für erledigt.',
        en: 'A hardening file named `99-hardening.conf` has no effect as soon as a file with a lower number says the opposite. Anyone checking with `grep` finds `no` four times and considers it done.',
      },
    },
    { typ: 'titel', text: { de: 'Prüfen', en: 'How to check' } },
    {
      typ: 'absatz',
      text: {
        de: 'Nur `sshd -T` gibt den wirksamen Wert aus. Den Befehl vor und nach jeder Änderung ausführen.',
        en: 'Only `sshd -T` prints the effective value. Run it before and after every change.',
      },
    },
    {
      typ: 'code',
      code: 'sshd -T | grep -Ei "passwordauthentication|kbdinteractiveauthentication|permitrootlogin"\n\n# which file sets it, in the order sshd reads them\ngrep -n -i passwordauthentication /etc/ssh/sshd_config.d/*.conf /etc/ssh/sshd_config',
    },
    { typ: 'titel', text: { de: 'Abhilfe', en: 'Fix' } },
    {
      typ: 'liste',
      punkte: [
        {
          de: 'Die Vorgaben in einer Datei mit niedriger Nummer festlegen, zum Beispiel `01-hardening.conf`. Was danach kommt, ist dann folgenlos, auch ein später neu geschriebenes cloud-init.',
          en: 'Set the policy in a file with a low number, for example `01-hardening.conf`. Anything after it no longer matters, including a cloud-init file written later.',
        },
        {
          de: 'Das widersprechende yes an seiner Quelle auskommentieren. Sonst stolpert der nächste Leser über denselben Widerspruch.',
          en: 'Comment out the conflicting yes where it comes from. Otherwise the next person to read the config trips over the same contradiction.',
        },
        {
          de: 'Nach dem Neuladen `sshd -T` erneut ausführen und eine Anmeldung per Passwort versuchen. Sie muss abgewiesen werden.',
          en: 'After reloading, run `sshd -T` again and try a password login. It has to be rejected.',
        },
      ],
    },
  ],
};
