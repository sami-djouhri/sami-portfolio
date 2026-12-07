import { NextResponse } from 'next/server';

import { getProof } from '@/lib/proof';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const payload = { ...getProof(), generated_at: new Date().toISOString() };

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'public, max-age=60, s-maxage=60',
    },
  });
}
