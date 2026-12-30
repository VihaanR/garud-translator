import type { SupportedLanguageCode } from '../data/languages';

/** "Auto" source language from the script: Tamil, Bengali, Devanagari (Hindi), Latin (English). null = unknown. */
export function detectLanguage(text: string): SupportedLanguageCode | null {
  if (/[஀-௿]/.test(text)) return 'ta';
  if (/[ঀ-৿]/.test(text)) return 'bn';
  if (/[ऀ-ॿ]/.test(text)) return 'hi';
  if (/[A-Za-z]/.test(text)) return 'en';
  return null;
}

/** The app language as a translator language (Hinglish -> Hindi). */
export function toTranslatorLang(language?: string | null): SupportedLanguageCode {
  const code = language === 'hinglish' ? 'hi' : language;
  return code === 'en' || code === 'hi' || code === 'mr' || code === 'ta' || code === 'bn' ? code : 'hi';
}
