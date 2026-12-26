const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Tells whether an email address has the form text@domain.tld without spaces.
 * Used by the login and register screens before anything is sent (Story_006).
 */
export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email);
}
