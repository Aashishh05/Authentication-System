export type FieldErrors = Record<string, string>;

export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value: string): string {
  const v = value.trim();
  if (!v) return 'Email is required.';
  if (!emailRegex.test(v)) return 'Enter a valid email address.';
  return '';
}

export function validateName(value: string): string {
  const v = value.trim();
  if (!v) return 'Name is required.';
  if (v.length < 2) return 'Name is too short.';
  return '';
}

export function passwordChecks(password: string) {
  return {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
  };
}

export function passwordScore(password: string): number {
  const c = passwordChecks(password);
  let score = 0;
  if (c.length) score++;
  if (c.upper && c.lower) score++;
  if (c.number) score++;
  if (c.symbol) score++;
  if (password.length >= 12 && score === 4) return 4;
  return score;
}

export function validatePassword(password: string): string {
  if (!password) return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  return '';
}

export function validateRegisterPassword(password: string): string {
  const base = validatePassword(password);
  if (base) return base;
  const c = passwordChecks(password);
  if (!(c.upper && c.lower && c.number && c.symbol)) {
    return 'Use upper and lower case letters, a number, and a symbol.';
  }
  return '';
}

export function validateConfirm(password: string, confirm: string): string {
  if (!confirm) return 'Please confirm your password.';
  if (password !== confirm) return 'Passwords do not match.';
  return '';
}
