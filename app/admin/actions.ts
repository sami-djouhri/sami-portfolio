'use server';

import { revalidatePath } from 'next/cache';

import { isPublicRequest } from '@/lib/lan';
import { setMessageStatus, deleteMessage, type MessageStatus } from '@/lib/store';

function str(formData: FormData, key: string, max = 2000): string {
  const v = formData.get(key);
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

const MESSAGE_STATES: MessageStatus[] = ['neu', 'gelesen', 'erledigt'];

export async function markMessageAction(formData: FormData): Promise<void> {
  if (await isPublicRequest()) return; // LAN-only: kein Schreibzugriff aus dem Internet.
  const id = str(formData, 'id', 100);
  const status = str(formData, 'status', 20) as MessageStatus;
  if (!id || !MESSAGE_STATES.includes(status)) return;
  await setMessageStatus(id, status);
  revalidatePath('/admin/posteingang');
  revalidatePath('/admin');
}

export async function deleteMessageAction(formData: FormData): Promise<void> {
  if (await isPublicRequest()) return; // LAN-only.
  const id = str(formData, 'id', 100);
  if (!id) return;
  await deleteMessage(id);
  revalidatePath('/admin/posteingang');
  revalidatePath('/admin');
}
