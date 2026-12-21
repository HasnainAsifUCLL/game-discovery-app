import type { AuthError, Session, User as SupabaseUser } from '@supabase/supabase-js';
import type { User } from '../types/User';
import type { TranslationKey } from '../i18n/translations';
import { supabase } from './supabaseClient';

function errorKey(error: AuthError): TranslationKey {
  if (error.name === 'AuthRetryableFetchError') {
    return 'error.noConnection';
  }
  if (error.message.includes('Invalid login credentials')) {
    return 'error.wrongCredentials';
  }
  if (error.message.includes('already registered')) {
    return 'error.alreadyRegistered';
  }
  if (error.message.includes('Password should be')) {
    return 'error.passwordTooShort';
  }
  return 'error.generic';
}

function getClient() {
  if (supabase === undefined) {
    throw new Error('error.notConnected');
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
    throw new Error(errorKey(error));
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
    throw new Error(errorKey(error));
  }
  if (data.user === null || data.session === null) {
    throw new Error('error.confirmEmail');
  }
  return toUser(data.user, data.session);
}

export async function updateName(name: string): Promise<User> {
  const { error } = await getClient().auth.updateUser({ data: { name } });
  if (error !== null) {
    throw new Error(errorKey(error));
  }
  const user = await restoreSession();
  if (user === undefined) {
    throw new Error('error.sessionExpired');
  }
  return user;
}

export async function logout(): Promise<void> {
  const { error } = await getClient().auth.signOut();
  if (error !== null) {
    throw new Error(errorKey(error));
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
