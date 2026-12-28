export const isEmpty = (value: string | null | undefined): boolean => value == null || value === "";

// Unicode White_Space characters (U+0009-U+000D, U+0020, U+0085, U+00A0,
// U+1680, U+2000-U+200A, U+2028, U+2029, U+202F, U+205F, U+3000).
const BLANK_PATTERN = /^[\t\n\v\f\r \u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]*$/;

// Blank means null/undefined, the empty string, or only Unicode White_Space
// characters. Non-string values are not coerced and return false.
export const isBlank = (value: unknown): boolean =>
  value == null || (typeof value === "string" && BLANK_PATTERN.test(value));

export const capitalize = (value: string): string => value.length === 0 ? value : value[0].toUpperCase() + value.slice(1);

export const reverseString = (value: string): string => [...value].reverse().join("");

export const isValidEmail = (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const toTitleCase = (value: string): string => value
  .trim()
  .toLowerCase()
  .replace(/\b\w/g, (character) => character.toUpperCase());

export const normalizeWhitespace = (value: string): string => value.trim().replace(/\s+/g, " ");
