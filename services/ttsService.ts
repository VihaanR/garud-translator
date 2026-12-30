/**
 * Text-to-Speech (TTS) Service using expo-speech with Web Speech API fallback.
 * Maps language codes to BCP-47 speech locales and handles playback safely.
 */
import { Platform } from 'react-native';
import { getLanguageInfo, type SupportedLanguageCode } from '../data/languages';

let isSpeakingState = false;

export async function speakText(
  text: string,
  langCode: SupportedLanguageCode,
  onDone?: () => void
): Promise<boolean> {
  if (!text || !text.trim()) return false;

  const info = getLanguageInfo(langCode);
  // Codes outside the 5 offline languages (voice translator: gu, kn, ml, or, pa, te) -> their Indian locale, not English
  const locale = info.code === langCode ? info.ttsLocale || 'en-IN' : `${langCode}-IN`;

  // 1. Web browser fallback using window.speechSynthesis
  if (Platform.OS === 'web' && typeof window !== 'undefined' && 'speechSynthesis' in window) {

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = locale;
      utterance.rate = 0.9;
      utterance.pitch = 1.0;

      // Try to find a matching voice for the locale if available
      const voices = window.speechSynthesis.getVoices();
      const matchedVoice = voices.find(
        (v) => v.lang === locale || v.lang.startsWith(langCode) || v.lang.includes(langCode)
      );
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.onend = () => {
        isSpeakingState = false;
        onDone?.();
      };
      utterance.onerror = () => {
        isSpeakingState = false;
        onDone?.();
      };

      isSpeakingState = true;
      window.speechSynthesis.speak(utterance);
      return true;
    } catch (e) {
      console.warn('[ttsService] Web speech synthesis error:', e);
    }
  }

  // 2. Native expo-speech on mobile devices
  try {
    const Speech = require('expo-speech');
    if (Speech && typeof Speech.speak === 'function') {
      Speech.stop();
      isSpeakingState = true;

      Speech.speak(text, {
        language: locale,
        pitch: 1.0,
        rate: 0.9,
        onDone: () => {
          isSpeakingState = false;
          onDone?.();
        },
        onError: (err: unknown) => {
          console.warn('[ttsService] Speech error:', err);
          isSpeakingState = false;
          onDone?.();
        },
      });
      return true;
    }
  } catch (err) {
    console.warn('[ttsService] expo-speech module not available:', err);
  }

  isSpeakingState = false;
  onDone?.();
  return false;
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }

  try {
    const Speech = require('expo-speech');
    if (Speech && typeof Speech.stop === 'function') {
      Speech.stop();
    }
  } catch {
    // ignore
  }
  isSpeakingState = false;
}

export function isSpeaking(): boolean {
  return isSpeakingState;
}
