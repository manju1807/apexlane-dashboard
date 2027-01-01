'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SIGNED_OUT_COOKIE } from './session';

// shortcut: a demo session without accounts, replace it when there is a real backend.
export async function signOut(): Promise<void> {
  (await cookies()).set(SIGNED_OUT_COOKIE, '1', {
    httpOnly: true,
    sameSite: 'lax',
  });
  redirect('/sign-in');
}

export async function signIn(): Promise<void> {
  (await cookies()).delete(SIGNED_OUT_COOKIE);
  redirect('/');
}
