import type { Metadata } from 'next';

import { JsonLd } from '@/app/components/JsonLd';
import { getZiel } from '@/lib/cv';
import {
  asLocale,
  localeAlternates,
  localeOpenGraph,
  localePath,
  localizedSlugPath,
} from '@/lib/i18n/config';
import { t } from '@/lib/i18n/dict';
import { istBewerbung } from '@/lib/modus';
import { ABOUT, getAbout } from '@/lib/projects';
import { CV_OEFFENTLICH, PGP_FINGERPRINT, PGP_KEY_URL, SIGNAL_URL, SITE_URL } from '@/lib/site';
import Link from '@/app/components/SeitenLink';

import { Footer } from '../../components/Footer';
import { Abschnitt, Seitenkopf, Zeile } from '../../components/Handbuch';
import { TopBar } from '../../components/TopBar';
import { ContactForm } from './ContactForm';

function buildProfileJsonLd(locale: ReturnType<typeof asLocale>) {
  const about = getAbout(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: ABOUT.name,
      description: about.bio,
      jobTitle: about.role,
      url: `${SITE_URL}/${locale}${localizedSlugPath(locale, '/kontakt')}`,
      image: `${SITE_URL}/${locale}/og.png`,
    },
  };
}

// ISR: seit 2026-08-14 werden diese Seiten statisch vorgerendert. Ohne revalidate
// wuerden sie genau einmal zur Build-Zeit gebaut und das Copyright-Jahr im Footer
// (new Date().getFullYear()) bliebe bis zum naechsten Deploy stehen.
export const revalidate = 3600;

export async function generateMetadata(
  props: {
    params: Promise<{ locale: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  const locale = asLocale(params.locale);
  const beschreibung =
    locale === 'en'
      ? 'Who runs this site and how to reach me: form, email, Signal or encrypted mail. Every message comes straight to me and I read it myself.'
      : 'Wer diese Seite betreibt und wie Sie mich erreichen: Formular, Mail, Signal oder verschlüsselt per PGP. Jede Nachricht lese ich selbst.';
  return {
    title: t(locale, 'nav.kontakt'),
    description: beschreibung,
    alternates: localeAlternates(locale, '/kontakt'),
    openGraph: localeOpenGraph(locale, '/kontakt', beschreibung, getAbout(locale).name),
  };
}

export default async function KontaktPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = asLocale(params.locale);
  const en = locale === 'en';
  return (
    <div className="relative">
      <TopBar active="/kontakt" locale={locale} />

      <main id="main" className="mx-auto max-w-4xl px-6 pb-24 pt-10 sm:px-8 sm:pt-16">
        <Seitenkopf
          command="mail sami"
          title={en ? 'Contact' : 'Kontakt'}
          lead={t(locale, istBewerbung ? 'kontakt.lead' : 'kontakt.leadNeutral')}
        >
          {/* Die gesuchte Rolle nur im Bewerbungsmodus (lib/modus.ts), dazu der
              Satz zum Lebenslauf, solange er nicht oeffentlich liegt. */}
          {istBewerbung ? (
            <div className="mt-6 border-l-2 border-term/40 pl-5">
              <p className="leading-snug text-text">{getZiel(locale).satz}</p>
              {!CV_OEFFENTLICH ? (
                <p className="mt-2 text-sm leading-snug text-muted">
                  {en
                    ? 'The full résumé is not published here. I will send it on request.'
                    : 'Der vollständige Lebenslauf liegt hier nicht öffentlich. Ich schicke ihn auf Anfrage.'}
                </p>
              ) : null}
            </div>
          ) : null}
        </Seitenkopf>

        <div className="mt-10 border-t border-border">
          {/* Prosa im Markup sieht der Stilpruefer nur teilweise: wer hier Text
              aendert, aendert ihn in BEIDEN Sprachen. */}
          <Abschnitt label={en ? 'Who' : 'Wer'} id="wer">
            <div className="space-y-5 leading-[1.7] text-text/90">
              <p>
                {en
                  ? `I am ${getAbout(locale).shortName}. I grew up in the Rhineland and stayed, within commuting distance of the metro area.`
                  : `Ich bin ${getAbout(locale).shortName}. Aufgewachsen im Rheinland und geblieben, in Pendeldistanz zum Ballungsraum.`}
              </p>
              <p>
                {en
                  ? 'It started small: one single-board computer, a few smart plugs and lights from different vendors. Every device wanted its own app, and almost all of them phoned home. That bothered me. So I set up Home Assistant to get everything into one place, then my own DNS filter to cut the phoning home, and one thing led to another until the single board had grown into a cluster of servers.'
                  : 'Angefangen hat das klein: ein Einplatinenrechner, ein paar smarte Steckdosen und Lampen von verschiedenen Herstellern. Jedes Gerät wollte seine eigene App, und fast alles telefonierte nach Hause. Das hat mich gestört. Also habe ich Home Assistant aufgesetzt, um alles an einem Ort zu haben, dann einen eigenen DNS-Filter gegen das Nach-Hause-Telefonieren, und eins führte zum anderen, bis aus der einen Platine ein Verbund aus Servern geworden war.'}
              </p>
              <p>
                {en
                  ? 'Out of the tinkering grew an operation with fixed routines. Updates run in fixed waves. Every change goes through a repository, so I can tell what changed and roll it back. Failures report themselves over two separate channels, so that a failed alert path does not go unnoticed. Backups are restored on a schedule, with real samples.'
                  : 'Aus dem Basteln ist ein Betrieb mit festen Abläufen geworden. Updates laufen in festen Wellen. Jede Änderung geht über ein Repository. So bleibt nachvollziehbar, was sich geändert hat, und jede Änderung lässt sich zurücknehmen. Ausfälle melden sich über zwei getrennte Wege, damit ein ausgefallener Meldeweg nicht unbemerkt bleibt. Sicherungen werden nach Plan zurückgespielt, mit echten Stichproben.'}
              </p>
            </div>
            <p className="mt-5 font-mono text-[0.78rem] text-muted-dim">
              {getAbout(locale).location} · {en ? 'continuously since 2024' : 'seit 2024 durchgehend'}
            </p>
          </Abschnitt>

          <Abschnitt label={en ? 'Write' : 'Schreiben'} id="schreiben" breit>
            <ContactForm locale={locale} email={ABOUT.contact.email} lebenslaufFeld={istBewerbung && !CV_OEFFENTLICH} />
          </Abschnitt>

          <Abschnitt label={en ? 'Direct' : 'Direkt'} id="direkt">
            <ul className="space-y-3">
              <Zeile>
                <a href={`mailto:${ABOUT.contact.email}`} className="inline-block py-1 font-mono text-text hover:text-accent">
                  {ABOUT.contact.email}
                </a>
                <span className="text-muted-dim">, {t(locale, 'kontakt.mailDirect')}</span>
              </Zeile>
              {CV_OEFFENTLICH ? (
                <Zeile>
                  <Link href={localePath(locale, '/cv')} className="font-mono text-text hover:text-accent">
                    /cv
                  </Link>
                  <span className="text-muted-dim">, {t(locale, 'kontakt.cvView')}</span>
                </Zeile>
              ) : null}
            </ul>
          </Abschnitt>

          <Abschnitt label={en ? 'Encrypted' : 'Verschlüsselt'} id="verschluesselt">
            <ul className="space-y-4">
              <Zeile>
                <a href={SIGNAL_URL} target="_blank" rel="noopener" className="font-mono text-text hover:text-accent">
                  Signal
                </a>
                <span className="text-muted-dim">, {t(locale, 'kontakt.signalNote')}</span>
              </Zeile>
              <Zeile>
                <a href={PGP_KEY_URL} className="font-mono text-text hover:text-accent">
                  pgp-key.asc
                </a>
                <span className="text-muted-dim">, {t(locale, 'kontakt.pgpNote')}</span>
                <span className="mt-1.5 block font-mono text-[0.75rem] text-muted-dim">
                  fingerprint <span className="select-all break-all text-text/70">{PGP_FINGERPRINT}</span>
                </span>
              </Zeile>
            </ul>
            <p className="mt-5 text-[0.88rem] text-muted">{t(locale, 'kontakt.secureHint')}</p>
          </Abschnitt>
        </div>
      </main>

      <Footer locale={locale} />
      <JsonLd data={buildProfileJsonLd(locale)} />
    </div>
  );
}
