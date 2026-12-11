import type { ProjectDetail } from '../projects';
import type { Locale } from '../i18n/config';
import { istUebergang, type FallstudieDatei, type Paar, type Steckbrief } from './typ';
import saganta from './saganta';
import homelab from './homelab';
import lernen from './lernen';
import gartiko from './gartiko';
import homelabApp from './homelab-app';
import ressourcenArbiter from './ressourcen-arbiter';
import wissen from './wissen';

export const FALLSTUDIEN: Record<string, FallstudieDatei> = {
  saganta: saganta,
  homelab: homelab,
  lernen: lernen,
  wissen: wissen,
  gartiko: gartiko,
  'homelab-app': homelabApp,
  'ressourcen-arbiter': ressourcenArbiter,
};

/** Gibt es fuer diese Arbeit eine Fallstudie? */
export function hatFallstudie(id: string): boolean {
  return id in FALLSTUDIEN;
}

const w = (p: Paar, locale: Locale) => (locale === 'en' ? p.en : p.de);

/**
 * Die Fallstudie einer Arbeit, aufgeloest in eine Sprache, in der Form, die die
 * Seiten seit jeher lesen. Die Seiten wissen nichts von Paaren.
 */
export function getProjectDetail(id: string, locale: Locale): ProjectDetail | undefined {
  const f = FALLSTUDIEN[id];
  if (!f) return undefined;
  if (istUebergang(f)) return locale === 'en' ? f.enAlt : f.de;
  const d: ProjectDetail = {
    problem: w(f.problem, locale),
    approach: f.approach.map((p) => w(p, locale)),
    result: f.result.map((p) => w(p, locale)),
    decisions: f.decisions.map((x) => ({ title: w(x.title, locale), body: w(x.body, locale) })),
  };
  if (f.modules) d.modules = f.modules.map((p) => w(p, locale));
  if (f.architecture) {
    const a = f.architecture;
    d.architecture = {
      summary: w(a.summary, locale),
      tiers: a.tiers.map((t) => ({
        label: w(t.label, locale),
        nodes: t.nodes.map((n) => ({
          id: n.id,
          label: w(n.label, locale),
          ...(n.note ? { note: w(n.note, locale) } : {}),
          ...(n.kind ? { kind: n.kind } : {}),
        })),
      })),
      ...(a.flows
        ? {
            flows: a.flows.map((x) => ({
              from: x.from,
              to: x.to,
              ...(x.label ? { label: w(x.label, locale) } : {}),
            })),
          }
        : {}),
    };
  }
  if (f.metrics) d.metrics = f.metrics.map((m) => ({ label: w(m.label, locale), value: w(m.value, locale) }));
  if (f.timeline) d.timeline = f.timeline.map((t) => ({ when: w(t.when, locale), what: w(t.what, locale) }));
  if (f.limits) d.limits = f.limits.map((p) => w(p, locale));
  return d;
}

/** Der Steckbrief einer Arbeit in einer Sprache, falls sie einen hat. */
export function getSteckbrief(id: string, locale: Locale): Steckbrief | undefined {
  const s = FALLSTUDIEN[id]?.steckbrief;
  if (!s) return undefined;
  return {
    beschreibung: w(s.beschreibung, locale),
    funktionen: s.funktionen.map((p) => w(p, locale)),
    umfang: w(s.umfang, locale),
    entschieden: w(s.entschieden, locale),
    laeuft: w(s.laeuft, locale),
  };
}
