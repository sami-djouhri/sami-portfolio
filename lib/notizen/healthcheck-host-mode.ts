import type { Notiz } from './typ';

export const healthcheckHostMode: Notiz = {
  slug: 'healthcheck-host-mode',
  datum: '2026-10-13',
  art: 'falle',
  schlagworte: ['docker', 'healthcheck', 'network_mode'],
  titel: {
    de: 'Ein Healthcheck in host-mode kann den Nachbarn messen',
    en: 'A healthcheck in host mode can measure the neighbour',
  },
  kurz: {
    de: 'Zwei Container mit `network_mode: host` teilen sich `localhost`. Ein Container, der seinen Port nicht bekommen hat, fragt mit `curl localhost` den anderen und meldet sich gesund.',
    en: 'Two containers with `network_mode: host` share `localhost`. A container that did not get its port asks the other one via `curl localhost` and reports itself healthy.',
  },
  bloecke: [
    { typ: 'titel', text: { de: 'Der Befund', en: 'What was found' } },
    {
      typ: 'absatz',
      text: {
        de: 'Beim Wechsel der Sprachausgabe liefen der alte und der neue Dienst kurz nebeneinander, beide in host-mode und beide für denselben Port eingerichtet. Nur einer konnte den Port belegen. Beide Container standen auf `healthy`.',
        en: 'While switching the text-to-speech service, the old and the new service ran side by side for a while, both in host mode and both configured for the same port. Only one of them could bind the port. Both containers showed `healthy`.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Der Healthcheck war `curl -f http://localhost:<port>/health`. In host-mode gibt es kein eigenes Netz je Container, `localhost` ist der Rechner. Der Container ohne Port bekam die Antwort des anderen Dienstes.',
        en: 'The healthcheck was `curl -f http://localhost:<port>/health`. In host mode there is no separate network per container, `localhost` is the machine. The container without the port got the answer of the other service.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Docker braucht host-mode zum Beispiel dort, wo die Portweiterleitung in einem LXC-Gast nicht funktioniert. Dann laufen oft mehrere Dienste auf einem Netzstapel, und die Falle gilt für jeden davon.',
        en: 'Docker needs host mode for example where port publishing does not work inside an LXC guest. Several services then often run on one network stack, and the pitfall applies to each of them.',
      },
    },
    { typ: 'titel', text: { de: 'Abhilfe', en: 'Fix' } },
    {
      typ: 'absatz',
      text: {
        de: 'Der Healthcheck prüft eine Kennung im Antworttext, die nur dieser Dienst liefert, zum Beispiel den Namen der Engine.',
        en: 'The healthcheck looks for an identifier in the response body that only this service returns, for example the engine name.',
      },
    },
    {
      typ: 'code',
      code: 'healthcheck:\n  test: ["CMD-SHELL", "curl -sf http://localhost:<port>/health | grep -q kokoro-82m-de || exit 1"]',
    },
    { typ: 'titel', text: { de: 'Prüfen', en: 'How to check' } },
    {
      typ: 'liste',
      punkte: [
        {
          de: 'Den Dienst im Container anhalten und einen anderen Prozess auf denselben Port legen. Der Healthcheck muss rot werden.',
          en: 'Stop the service inside the container and put another process on the same port. The healthcheck has to turn red.',
        },
        {
          de: 'Mit `ss -tlnp` nachsehen, welcher Prozess den Port wirklich hält. `docker ps` zeigt bei host-mode keine Ports an.',
          en: 'Use `ss -tlnp` to see which process actually holds the port. In host mode `docker ps` shows no ports.',
        },
      ],
    },
  ],
};
