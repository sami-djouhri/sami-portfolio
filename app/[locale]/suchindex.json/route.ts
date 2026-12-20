import { LOCALES, asLocale } from '@/lib/i18n/config';
import { PROJECTS, localizedProject } from '@/lib/projects';
import { getUmfang } from '@/lib/umfang';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function GET(_req: Request, { params: alle }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await alle).locale);
  const index: Record<string, string> = {};
  for (const p of PROJECTS) {
    const umfang = (getUmfang(p.id, locale) ?? []).flatMap((b) => [b.titel, b.satz ?? '', ...b.punkte]);
    index[p.id] = [localizedProject(p, locale).description, ...umfang].filter(Boolean).join(' ');
  }
  return Response.json(index);
}
