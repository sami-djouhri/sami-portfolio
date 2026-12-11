import type { Locale } from './i18n/config';

export const ABOUT = {
  name: 'Sami Djouhri',
  shortName: 'Sami',
  role: 'Infrastruktur · Systeme · Automatisierung',
  // Bewusst der Arbeitsmarkt-Radius, nicht der Wohnort: der Nachname ist selten und
  // die Domain traegt ihn, eine Kleinstadt daneben ergaebe faktisch eine Adresse.
  // Fuer Recruiter-Filter reicht der Ballungsraum.
  location: 'Raum Düsseldorf',
  tagline: 'Ich betreibe Systeme, die zusammenhängen und mir gehören.',
  bio: 'Mir ist wichtig, dass ich verstehe, was bei mir läuft. Ein Fremdprodukt kann morgen seinen Preis verdreifachen oder die API abschalten, und dann steht man da. Also läuft hier möglichst wenig, das ich nicht selbst in der Hand habe, auch wenn die Lösungen dadurch kleiner ausfallen, und dokumentiert ist alles so, dass auch jemand anderes es übernehmen könnte.',
  contact: {
    email: 'sami@djouhri.de',
  },
};

const ABOUT_EN = {
  role: 'Infrastructure · Systems · Automation',
  location: 'Düsseldorf area, Germany',
  tagline: 'I run systems that fit together and are mine.',
  bio: 'It matters to me that I understand what runs on my own machines. A third-party product can triple its price or switch off its API tomorrow, and then you are stuck. So as little as possible runs here that I do not have in my own hands, even when that means the solutions come out smaller, and everything is documented so that somebody else could take it over.',
};

/** ABOUT-Profil in der gewählten Sprache (neutrale Felder wie name/location bleiben gleich). */
export function getAbout(locale: Locale): typeof ABOUT {
  return locale === 'en' ? { ...ABOUT, ...ABOUT_EN } : ABOUT;
}
