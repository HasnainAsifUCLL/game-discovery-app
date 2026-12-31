import type { AuthError, Session, User as SupabaseUser } from '@supabase/supabase-js';
import type { User } from '../types/User';
import type { TranslationKey } from '../i18n/translations';
import { supabase } from './supabaseClient';

/** Turns a Supabase error into a translation key, so the message appears in the chosen language (Story_001, Story_002). */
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

/** Returns the Supabase client, or stops with a 'not connected' error when the app has no Supabase settings (Story_001, Story_002). */
function getClient() {
  if (supabase === undefined) {
    throw new Error('error.notConnected');
  }
  return supabase;
}

/** Builds the app user from a Supabase user. Without a name, the part of the email address before the @ is used (Story_001). */
function toUser(authUser: SupabaseUser, session: Session): User {
  const metaName: unknown = authUser.user_metadata['name'];
  const email = authUser.email ?? '';
  const name = typeof metaName === 'string' && metaName !== '' ? metaName : email.split('@')[0];
  return { id: authUser.id, email, name, token: session.access_token };
}

/** Logs in with email address and password. A wrong combination or a missing connection becomes a translated error (Story_002). */
export async function login(email: string, password: string): Promise<User> {
  const { data, error } = await getClient().auth.signInWithPassword({ email, password });
  if (error !== null) {
    throw new Error(errorKey(error));
  }
  return toUser(data.user, data.session);
}

/** Creates an account with a name and starts a session. Fails when the email address is already registered (Story_001). */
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

/** Saves the new name in the account and gives back the updated user. Fails with a translated error when saving does not work (Story_010). */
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

/** Ends the session. A failure is passed on so the screen can tell the user (Story_004, Story_007). */
export async function logout(): Promise<void> {
  const { error } = await getClient().auth.signOut();
  if (error !== null) {
    throw new Error(errorKey(error));
  }
}

/** Gives back the stored session as a user, or undefined when there is none (Story_003). */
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
