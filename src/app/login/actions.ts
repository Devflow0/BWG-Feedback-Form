'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(prevState: any, formData: FormData) {
  const email = formData.get('email');
  const password = formData.get('password');

  // Hardcoded credentials
  if ((email === 'admin' || email === 'admin@bwg.com') && password === 'password') {
    const cookieStore = await cookies();
    cookieStore.set('bwg_admin_auth', 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    
    redirect('/admin');
  } else {
    return { error: 'Invalid credentials. Please use admin / password.' };
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('bwg_admin_auth');
  redirect('/login');
}
