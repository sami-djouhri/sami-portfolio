import type { Locale } from './i18n/config';

const STACK_ITEM_EN: Record<string, string> = {
  'Container-Härtung': 'Container hardening',
  'Dateisystem-Verschlüsselung': 'Filesystem encryption',
  'llama.cpp · lokale LLMs': 'llama.cpp · local LLMs',
  Paketfilter: 'Packet filter',
  Ratenbegrenzung: 'Rate limiting',
  'Vektor-Embeddings': 'Vector embeddings',
};

export function localizedStackItem(item: string, locale: Locale): string {
  return locale === 'en' ? STACK_ITEM_EN[item] ?? item : item;
}
