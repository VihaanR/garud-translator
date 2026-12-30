/**
 * Offline Language Model Manager.
 * Checks on-device model status, triggers neural model downloads, and tracks offline readiness.
 */
import { SUPPORTED_LANGUAGES, type LanguageModelStatus, type SupportedLanguageCode } from '../data/languages';
import { getJSON, saveJSON } from '@/lib/storage';
import { downloadNeuralModel, isNeuralModelDownloaded } from './aiModelEngine';

const STORAGE_KEY = 'elevate_translator_models';

export async function checkModelStatus(lang: SupportedLanguageCode): Promise<LanguageModelStatus> {
  const cached = getInstalledModelList();
  const existing = cached.find((m) => m.language === lang);

  // Base vocabulary English is always ready
  if (lang === 'en') {
    const enStatus: LanguageModelStatus = {
      language: 'en',
      status: 'ready',
      sizeMb: 25,
      lastChecked: new Date().toISOString(),
    };
    saveModelStatus(enStatus);
    return enStatus;
  }

  // Check neural ONNX model cache in persistent storage
  if (isNeuralModelDownloaded(lang, 'en') || isNeuralModelDownloaded('en', lang)) {
    const readyStatus: LanguageModelStatus = {
      language: lang,
      status: 'ready',
      sizeMb: lang === 'hi' ? 55 : 50,
      lastChecked: new Date().toISOString(),
    };
    saveModelStatus(readyStatus);
    return readyStatus;
  }

  // Check physical native ML Kit
  try {
    const MLKitTranslate = require('@react-native-ml-kit/translate-text');
    const TranslateText = MLKitTranslate.default || MLKitTranslate;

    if (TranslateText && typeof TranslateText.isModelDownloaded === 'function') {
      const isDownloaded = await TranslateText.isModelDownloaded(lang);
      const status: LanguageModelStatus = {
        language: lang,
        status: isDownloaded ? 'ready' : 'not_downloaded',
        sizeMb: 30,
        lastChecked: new Date().toISOString(),
      };
      saveModelStatus(status);
      return status;
    }
  } catch {
    // In dev / non-native builds, use local state
  }

  const defaultStatus: LanguageModelStatus = existing || {
    language: lang,
    status: 'not_downloaded',
    sizeMb: lang === 'hi' ? 55 : 50,
    lastChecked: new Date().toISOString(),
  };

  return defaultStatus;
}

export function getInstalledModelList(): LanguageModelStatus[] {
  const stored = getJSON<LanguageModelStatus[]>(STORAGE_KEY);
  if (stored && Array.isArray(stored)) {
    return stored;
  }

  // Initial defaults: English ready by default; Hindi, Marathi, Tamil, Bengali downloadable
  const defaults: LanguageModelStatus[] = SUPPORTED_LANGUAGES.map((l) => ({
    language: l.code,
    status: l.code === 'en' ? 'ready' : 'not_downloaded',
    sizeMb: l.code === 'hi' ? 55 : 50,
  }));
  saveJSON(STORAGE_KEY, defaults);
  return defaults;
}

export function saveModelStatus(status: LanguageModelStatus): void {
  const list = getInstalledModelList().filter((m) => m.language !== status.language);
  list.push(status);
  saveJSON(STORAGE_KEY, list);
}

export async function downloadLanguageModel(
  lang: SupportedLanguageCode,
  onProgress?: (percent: number, message: string) => void
): Promise<boolean> {
  saveModelStatus({
    language: lang,
    status: 'downloading',
    sizeMb: lang === 'hi' ? 55 : 50,
    lastChecked: new Date().toISOString(),
  });

  // 1. Try native Google ML Kit download if on native build
  try {
    const MLKitTranslate = require('@react-native-ml-kit/translate-text');
    const TranslateText = MLKitTranslate.default || MLKitTranslate;

    if (TranslateText && typeof TranslateText.downloadModelIfNeeded === 'function') {
      onProgress?.(30, 'Downloading ML Kit package from Google Play Services...');
      await TranslateText.downloadModelIfNeeded(lang);
      onProgress?.(100, 'ML Kit model ready!');
      saveModelStatus({
        language: lang,
        status: 'ready',
        sizeMb: 30,
        lastChecked: new Date().toISOString(),
      });
      return true;
    }
  } catch (err) {
    // Fall through to neural engine
  }

  // 2. Download and activate on-device neural model for this language
  await downloadNeuralModel(lang, 'en', onProgress);
  await downloadNeuralModel('en', lang);

  saveModelStatus({
    language: lang,
    status: 'ready',
    sizeMb: lang === 'hi' ? 55 : 50,
    lastChecked: new Date().toISOString(),
  });
  onProgress?.(100, 'Model installed and ready for offline use!');
  return true;
}
