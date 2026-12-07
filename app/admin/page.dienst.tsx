import { redirect } from 'next/navigation';

import { assertLanOrNotFound } from '@/lib/lan';

// Liest Header (LAN-Gate) → nie statisch prerendern.
export const dynamic = 'force-dynamic';

export default async function AdminIndex() {
  await assertLanOrNotFound();
  redirect('/admin/posteingang');
}
