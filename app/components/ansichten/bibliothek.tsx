import { Balken, F, R, s, T, Telefon, TelefonReiter, type AnsichtProps } from './kit';

/**
 * Bibliothek am Telefon: der Leser mit einer Seite gemeinfreien Textes
 * (Kafka, „Die Verwandlung“, 1915; englisch eigens dafuer uebersetzt, damit kein Text einer neueren Uebersetzung im Bild steht),
 * der gerade vorgelesene Satz hervorgehoben, darunter Lesestand und die
 * Leiste mit Schriftgrad, Zeilenabstand, Vorlesen und Lesezeichen.
 */
const FARBE = '#c8884a';

const DE = [
  'Als Gregor Samsa eines Morgens aus',
  'unruhigen Träumen erwachte, fand er sich',
  'in seinem Bett zu einem ungeheueren',
  'Ungeziefer verwandelt. Er lag auf seinem',
  'panzerartig harten Rücken und sah, wenn',
  'er den Kopf ein wenig hob, seinen',
  'gewölbten, braunen, von bogenförmigen',
  'Versteifungen geteilten Bauch, auf dessen',
  'Höhe sich die Bettdecke, zum gänzlichen',
  'Niedergleiten bereit, kaum noch erhalten',
  'konnte. Seine vielen, im Vergleich zu',
  'seinem sonstigen Umfang kläglich dünnen',
  'Beine flimmerten ihm hilflos vor den Augen.',
  '',
  '»Was ist mit mir geschehen?«, dachte er.',
  'Es war kein Traum.',
];
const EN = [
  'When Gregor Samsa woke one morning from',
  'troubled dreams, he found himself changed',
  'in his bed into a monstrous vermin. He lay',
  'on his back, hard as armour, and when he',
  'raised his head a little he saw his brown,',
  'domed belly, divided by stiff arches, on',
  'top of which the blanket, about to slide',
  'down entirely, could barely hold on. His',
  'many legs, pitifully thin compared with',
  'the rest of his bulk, flickered helplessly',
  'before his eyes.',
  '',
  '"What has happened to me?" he thought.',
  'It was no dream.',
  '',
  '',
];
/** Zeile, die gerade vorgelesen wird (die Frage Gregors). */
const JETZT_DE = 14;
const JETZT_EN = 12;

export default function Bibliothek({ en }: AnsichtProps) {
  const zeilen = en ? EN : DE;
  const JETZT = en ? JETZT_EN : JETZT_DE;
  return (
    <Telefon
      titel={s(en, 'Bibliothek', 'Library')}
      farbe={FARBE}
      label={s(
        en,
        'Bibliothek am Telefon: eine Seite aus Kafkas Die Verwandlung im Leser, mit Lesestand, Schriftgrad und Vorlesen',
        'Library on the phone: a page of Kafka\'s The Metamorphosis in the reader, with reading position, font size and read-aloud',
      )}
    >
      <T x={30} y={104} g={9} f={F.dim}>
        {s(en, 'Kafka · Die Verwandlung', 'Kafka · The Metamorphosis')}
      </T>
      <T x={270} y={104} g={9} f={F.dim} anker="end" art="mono">
        I
      </T>

      {/* Seite */}
      <rect x={24} y={130 + JETZT * 18.4 - 14} width={252} height={19} rx={4} fill={FARBE} fillOpacity={0.16} />
      {zeilen.map((z, i) =>
        z ? (
          <T key={i} x={30} y={130 + i * 18.4} g={12.8} art="serif" f={i === JETZT ? F.text : F.leise}>
            {z}
          </T>
        ) : null,
      )}

      {/* Lesestand */}
      <T x={30} y={432} g={8.5} f={F.dim}>
        {s(en, 'Seite 3 von 74', 'Page 3 of 74')}
      </T>
      <T x={270} y={432} g={8.5} f={F.dim} anker="end" art="mono">
        4 %
      </T>
      <Balken x={30} y={438} b={240} anteil={0.04} farbe={FARBE} h={4} />

      {/* Leiste */}
      <R x={24} y={456} b={252} h={52} r={12} f={F.flaeche} rand={F.linie} />
      <T x={52} y={481} g={10} f={F.leise} anker="middle" art="serif">
        A
      </T>
      <T x={84} y={483} g={14} f={F.text} anker="middle" art="serif">
        A
      </T>
      <T x={68} y={499} g={7.5} f={F.dim} anker="middle">
        {s(en, 'Schriftgrad', 'Font size')}
      </T>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={118} y={470 + i * 5} width={22} height={1.6} rx={0.8} fill={F.leise} />
      ))}
      <T x={129} y={499} g={7.5} f={F.dim} anker="middle">
        {s(en, 'Abstand', 'Spacing')}
      </T>
      <circle cx={188} cy={477} r={11} fill={FARBE} fillOpacity={0.9} />
      <rect x={183.5} y={471.5} width={3} height={11} rx={1} fill={F.grund} />
      <rect x={189.5} y={471.5} width={3} height={11} rx={1} fill={F.grund} />
      <T x={188} y={499} g={7.5} f={FARBE} anker="middle">
        {s(en, 'Vorlesen', 'Read aloud')}
      </T>
      <path d="M241 469 h12 v16 l-6 -4 l-6 4 z" fill="none" stroke={F.leise} strokeWidth={1.3} strokeLinejoin="round" />
      <T x={247} y={499} g={7.5} f={F.dim} anker="middle">
        {s(en, 'Lesezeichen', 'Bookmark')}
      </T>

      <TelefonReiter reiter={en ? ['Shelf', 'Reading', 'Search', 'Bookmarks'] : ['Regal', 'Lesen', 'Suche', 'Lesezeichen']} aktiv={1} farbe={FARBE} />
    </Telefon>
  );
}
