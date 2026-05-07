import stripAnsi from 'strip-ansi';

// biome-ignore lint/suspicious/noControlCharactersInRegex: intentionally matching control characters for sanitization
const CONTROL_CHAR_RE = /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f\r]/g;

export function sanitizeText(input: string | undefined | null): string {
  if (!input) return '';
  return stripAnsi(input).replace(CONTROL_CHAR_RE, '');
}
