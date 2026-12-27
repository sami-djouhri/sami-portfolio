import { getSagantaApp } from './saganta-apps';

const FARBEN: Record<string, string> = {
  saganta: '#ffb000',
  homelab: '#5ac56f',
  'tardis': '#7aa2ff',
  'lokale-ki': '#b48cff',
  'ressourcen-arbiter': '#4fd1c5',
  lernen: '#ff8fa3',
  gartiko: '#8fe3a0',
  stagefall: '#ffb86b',
  'cms-baukasten': '#e0956b',
};

export function farbeFuer(id: string): string {
  return getSagantaApp(id)?.farbe ?? FARBEN[id] ?? '#e0a458';
}
