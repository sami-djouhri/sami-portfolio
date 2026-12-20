import { getZiel } from '@/lib/cv';
import { localePath } from '@/lib/i18n/config';
import { getNotizen, ohneCode } from '@/lib/notizen';
import { istBewerbung } from '@/lib/modus';
import { ABOUT, PROJECTS, getAbout, localizedProject } from '@/lib/projects';
import { kurzSatz, manName } from '@/lib/handbuch';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const about = getAbout('en');
  const z: string[] = [];
  z.push(`# ${ABOUT.name}`);
  z.push('');
  z.push(`> ${about.tagline} Portfolio of the systems I build and run myself, mostly on my own hardware. ${about.role}, ${about.location}.`);
  z.push('');
  if (istBewerbung) {
    z.push(`${getZiel('en').satz}.`);
    z.push('');
  }
  z.push('Every project below has its own page in English and German.');
  z.push('');
  z.push('## Projects');
  z.push('');
  for (const p of PROJECTS) {
    const t = localizedProject(p, 'en');
    z.push(`- [${t.title}](${SITE_URL}${localePath('en', `/projekte/${p.id}`)}): ${kurzSatz(p.id, 'en')} (${manName(p)})`);
  }
  z.push('');
  z.push('## Notes');
  z.push('');
  z.push(`Dated notes, newest first. Feed: ${SITE_URL}/en/feed.xml`);
  z.push('');
  for (const n of getNotizen('en')) {
    z.push(`- [${n.titel}](${SITE_URL}${localePath('en', `/notizen/${n.slug}`)}) (${n.datum}): ${ohneCode(n.kurz)}`);
  }
  z.push('');
  z.push('## Pages');
  z.push('');
  z.push(`- [Home (English)](${SITE_URL}/en)`);
  z.push(`- [Startseite (Deutsch)](${SITE_URL}/de)`);
  z.push(`- [All projects](${SITE_URL}${localePath('en', '/projekte')})`);
  z.push(`- [Notes](${SITE_URL}${localePath('en', '/notizen')})`);
  z.push(`- [Toolbox](${SITE_URL}${localePath('en', '/toolbox')})`);
  z.push(`- [About and contact](${SITE_URL}${localePath('en', '/kontakt')})`);
  z.push('');
  z.push('## Contact');
  z.push('');
  z.push(`- Email: ${ABOUT.contact.email}`);
  z.push(`- PGP key: ${SITE_URL}/pgp-key.asc`);
  z.push('');
  return new Response(z.join('\n'), {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
