export type SupportedLanguageCode = 'en' | 'hi' | 'mr' | 'ta' | 'bn';

export interface LanguageInfo {
  code: SupportedLanguageCode;
  label: string;
  nativeLabel: string;
  ttsLocale: string;
  mlKitCode: string;
}

export const SUPPORTED_LANGUAGES: LanguageInfo[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', ttsLocale: 'en-IN', mlKitCode: 'en' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', ttsLocale: 'hi-IN', mlKitCode: 'hi' },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी', ttsLocale: 'mr-IN', mlKitCode: 'mr' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்', ttsLocale: 'ta-IN', mlKitCode: 'ta' },
  { code: 'bn', label: 'Bengali', nativeLabel: 'বাংলা', ttsLocale: 'bn-IN', mlKitCode: 'bn' },
];

export type ModelDownloadStatus = 'ready' | 'downloading' | 'not_downloaded' | 'failed' | 'unsupported';

export interface LanguageModelStatus {
  language: SupportedLanguageCode;
  status: ModelDownloadStatus;
  sizeMb?: number;
  lastChecked?: string;
}

export function getLanguageInfo(code: SupportedLanguageCode): LanguageInfo {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) || SUPPORTED_LANGUAGES[0];
}
