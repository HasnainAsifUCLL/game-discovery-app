import type { AuthError, Session, User as SupabaseUser } from '@supabase/supabase-js';
import type { User } from '../types/User';
import { supabase } from './supabaseClient';

function friendlyMessage(error: AuthError): string {
  if (error.name === 'AuthRetryableFetchError') {
    return 'No connection. Check your internet and try again.';
  }
  if (error.message.includes('Invalid login credentials')) {
    return 'Wrong email or password.';
  }
  if (error.message.includes('already registered')) {
    return 'This email already has an account. Try logging in.';
  }
  if (error.message.includes('Password should be')) {
    return 'Your password is too short. Use at least 6 characters.';
  }
  return 'Something went wrong. Please try again.';
}

function getClient() {
  if (supabase === undefined) {
    throw new Error('The app is not connected to the database.');
  }
  return supabase;
}

function toUser(authUser: SupabaseUser, session: Session): User {
  const metaName: unknown = authUser.user_metadata['name'];
  const email = authUser.email ?? '';
  const name = typeof metaName === 'string' && metaName !== '' ? metaName : email.split('@')[0];
  return { id: authUser.id, email, name, token: session.access_token };
}

export async function login(email: string, password: string): Promise<User> {
  const { data, error } = await getClient().auth.signInWithPassword({ email, password });
  if (error !== null) {
    throw new Error(friendlyMessage(error));
  }
  return toUser(data.user, data.session);
}

export async function register(name: string, email: string, password: string): Promise<User> {
  const { data, error } = await getClient().auth.signUp({
    email,
    password,
    options: { data: { name } },
  });
  if (error !== null) {
    throw new Error(friendlyMessage(error));
  }
  if (data.user === null || data.session === null) {
    throw new Error('Account created. Confirm your email, then log in.');
  }
  return toUser(data.user, data.session);
}

export async function updateName(name: string): Promise<User> {
  const { error } = await getClient().auth.updateUser({ data: { name } });
  if (error !== null) {
    throw new Error(friendlyMessage(error));
  }
  const user = await restoreSession();
  if (user === undefined) {
    throw new Error('Your session has expired. Please log in again.');
  }
  return user;
}

export async function logout(): Promise<void> {
  const { error } = await getClient().auth.signOut();
  if (error !== null) {
    throw new Error(friendlyMessage(error));
  }
}

export async function restoreSession(): Promise<User | undefined> {
  if (supabase === undefined) {
    return undefined;
  }
  const { data } = await supabase.auth.getSession();
  if (data.session === null) {
    return undefined;
  }
  return toUser(data.session.user, data.session);
}
