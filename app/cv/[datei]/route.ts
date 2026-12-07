import { renderToBuffer } from '@react-pdf/renderer';

import { CV_DATEIEN } from '@/lib/cv-dateien';
import { CV_OEFFENTLICH } from '@/lib/site';
import { CvDocument } from '../CvDocument';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return CV_DATEIEN.map((d) => ({ datei: d.datei }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ datei: string }> }) {
  const { datei } = await params;
  const d = CV_DATEIEN.find((x) => x.datei === datei);
  if (!d || !CV_OEFFENTLICH) return new Response(null, { status: 404 });
  const buffer = await renderToBuffer(CvDocument({ locale: d.sprache, variant: d.variante }));
  return new Response(new Uint8Array(buffer), {
    headers: { 'Content-Type': 'application/pdf' },
  });
}
