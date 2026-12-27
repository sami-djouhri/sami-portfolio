import type { ArchKind, ProjectDetail } from '../projects';

export interface Paar {
  de: string;
  en: string;
}

export interface ArchKnotenPaar {
  id: string;
  kind?: ArchKind;
  label: Paar;
  note?: Paar;
}

export interface ArchitekturPaar {
  summary: Paar;
  tiers: { label: Paar; nodes: ArchKnotenPaar[] }[];
  /** Beschriftete Kanten zwischen Knoten, per `id`. Gate 1h prueft, dass beide Enden existieren. */
  flows?: { from: string; to: string; label?: Paar }[];
}

export interface SteckbriefPaar {
  beschreibung: Paar;
  funktionen: Paar[];
  umfang: Paar;
  entschieden: Paar;
  laeuft: Paar;
}

/** Ein Steckbrief, aufgeloest in eine Sprache. */
export interface Steckbrief {
  beschreibung: string;
  funktionen: string[];
  umfang: string;
  entschieden: string;
  laeuft: string;
}

/** Die gepaarte Form. Jede neue oder neu erhobene Fallstudie steht so. */
export interface Fallstudie {
  steckbrief?: SteckbriefPaar;
  /**
   * Modul-Liste fuer Suiten, die mehrere Apps unter einem Dach buendeln. Rein
   * generische App-Namen. Rendert als Chip-Leiste oben auf der Detailseite.
   */
  modules?: Paar[];
  problem: Paar;
  approach: Paar[];
  architecture?: ArchitekturPaar;
  result: Paar[];
  decisions: { title: Paar; body: Paar }[];
  /** `value` ist ein Paar, weil Zahlen je Sprache anders geschrieben werden (1.278 / 1,278). */
  metrics?: { label: Paar; value: Paar }[];
  timeline?: { when: Paar; what: Paar }[];
  /** Ehrliche Grenzen des Systems, als Eigenbetrieb gerahmt. Nur, wo es etwas zu sagen gibt. */
  limits?: Paar[];
}

export interface FallstudieAlt {
  form: 'uebergang';
  steckbrief?: SteckbriefPaar;
  de: ProjectDetail;
  enAlt: ProjectDetail;
}

export type FallstudieDatei = Fallstudie | FallstudieAlt;

export function istUebergang(f: FallstudieDatei): f is FallstudieAlt {
  return 'form' in f && f.form === 'uebergang';
}
