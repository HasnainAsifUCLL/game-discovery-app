const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Tells whether an email address has the form text@domain.tld without spaces.
 * Used by the login and register screens before anything is sent (Story_006).
 */
export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email);
}

export const MAX_NAME_LENGTH = 50;

/**
 * Tells whether a name is longer than 50 characters.
 * Used when registering and when saving the name in Settings, so the rule is the same in both places (Story_011).
 */
export function isNameTooLong(name: string): boolean {
  return name.length > MAX_NAME_LENGTH;
}
