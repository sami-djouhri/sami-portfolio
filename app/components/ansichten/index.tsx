import type { ComponentType } from 'react';

import type { AnsichtProps } from './kit';
import Aufgaben from './aufgaben';
import Bibliothek from './bibliothek';
import Einkaufsliste from './einkaufsliste';
import Finanzen from './finanzen';
import Fitness from './fitness';
import Homelab from './homelab';
import HomelabApp from './homelab-app';
import Kalender from './kalender';
import Karten from './karten';
import Kontakte from './kontakte';
import Lager from './lager';
import LokaleKi from './lokale-ki';
import Mealprep from './mealprep';
import Medien from './medien';
import News from './news';
import Notizen from './notizen';
import Post from './post';
import Projectdeck from './projectdeck';
import RessourcenArbiter from './ressourcen-arbiter';
import Saganta from './saganta';
import Schach from './schach';
import Tagebuch from './tagebuch';
import Wissen from './wissen';

const ANSICHTEN: Record<string, ComponentType<AnsichtProps>> = {
  saganta: Saganta,
  kalender: Kalender,
  aufgaben: Aufgaben,
  kontakte: Kontakte,
  notizen: Notizen,
  post: Post,
  news: News,
  projectdeck: Projectdeck,
  tagebuch: Tagebuch,
  fitness: Fitness,
  mealprep: Mealprep,
  lager: Lager,
  einkaufsliste: Einkaufsliste,
  finanzen: Finanzen,
  medien: Medien,
  wissen: Wissen,
  bibliothek: Bibliothek,
  karten: Karten,
  schach: Schach,
  homelab: Homelab,
  'homelab-app': HomelabApp,
  'lokale-ki': LokaleKi,
  'ressourcen-arbiter': RessourcenArbiter,
};

/** Ansichten im Telefon-Rahmen (300 x 600), alle anderen sind Fenster (640 x 400). */
const TELEFON = new Set(['einkaufsliste', 'kontakte', 'news', 'fitness', 'bibliothek', 'karten', 'homelab-app', 'schach']);

export function hatAnsicht(id: string): boolean {
  return id in ANSICHTEN;
}

export function istTelefon(id: string): boolean {
  return TELEFON.has(id);
}

export function Ansicht({ id, en }: { id: string; en: boolean }) {
  const A = ANSICHTEN[id];
  return A ? <A en={en} /> : null;
}
