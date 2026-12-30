/**
 * On-device OCR Service.
 * - On Native Android (APK / Dev build): Uses Google Play Services ML Kit (@react-native-ml-kit/text-recognition).
 * - On Web Browser: Injects client-side Tesseract.js engine with fast traineddata mirror and real-time progress callbacks.
 * - In Expo Go: Provides clear manual guidance because native C++ binaries are not bundled in Expo Go.
 */
import { Platform } from 'react-native';

export interface OcrResult {
  text: string;
  source: 'mlkit' | 'web_ocr' | 'manual' | 'fallback';
  blocks?: string[];
  error?: string;
  note?: string;
}

function loadTesseractScript(): Promise<any> {
  return new Promise((resolve, reject) => {
    if (Platform.OS !== 'web' || typeof window === 'undefined' || typeof document === 'undefined') {
      return reject(new Error('Browser window environment not available'));
    }
    if ((window as any).Tesseract) {
      return resolve((window as any).Tesseract);
    }
    const existing = document.getElementById('tesseract-cdn-script');
    if (existing) {
      existing.addEventListener('load', () => resolve((window as any).Tesseract));
      existing.addEventListener('error', (e) => reject(e));
      return;
    }
    const script = document.createElement('script');
    script.id = 'tesseract-cdn-script';
    script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
    script.async = true;
    script.onload = () => resolve((window as any).Tesseract);
    script.onerror = () => reject(new Error('Failed to load OCR script from CDN'));
    document.head.appendChild(script);
  });
}

export async function recognizeTextFromImage(
  imageUri: string,
  onProgress?: (status: string) => void
): Promise<OcrResult> {
  if (!imageUri) {
    return { text: '', source: 'fallback', error: 'No image provided' };
  }

  // 1. Native Android / iOS Build: Google ML Kit Text Recognition
  try {
    const MLKitTextRecognition = require('@react-native-ml-kit/text-recognition');
    const TextRecognition = MLKitTextRecognition.default || MLKitTextRecognition;

    if (TextRecognition && typeof TextRecognition.recognize === 'function') {
      onProgress?.('Scanning with Google ML Kit...');
      const result = await TextRecognition.recognize(imageUri);
      const recognizedText = (result && typeof result.text === 'string' ? result.text : '').trim();
      const blocks = result && Array.isArray(result.blocks)
        ? result.blocks.map((b: { text?: string }) => b.text || '').filter(Boolean)
        : [];

      if (recognizedText) {
        return {
          text: recognizedText,
          source: 'mlkit',
          blocks,
        };
      }
    }
  } catch {
    // Native ML Kit not linked in Expo Go sandbox / Web browser
  }

  // 2. Web Browser: Client-side Tesseract OCR via reliable CDN script injection
  if (Platform.OS === 'web' && typeof window !== 'undefined' && typeof document !== 'undefined') {
    try {
      onProgress?.('Initializing browser OCR engine...');
      const Tesseract = await loadTesseractScript();

      if (Tesseract && typeof Tesseract.createWorker === 'function') {
        onProgress?.('Loading language models (fast mirror)...');
        const worker = await Tesseract.createWorker('eng', 1, {
          workerPath: 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/worker.min.js',
          corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@5/tesseract-core.wasm.js',
          langPath: 'https://cdn.jsdelivr.net/gh/naptha/tessdata@gh-pages/4.0.0_fast',
          logger: (m: any) => {
            if (onProgress && m && m.status) {
              const pct = Math.round((m.progress || 0) * 100);
              if (m.status === 'recognizing text') {
                onProgress(`Extracting text from image (${pct}%)...`);
              } else if (m.status === 'loading language traineddata') {
                onProgress(`Downloading OCR data (${pct}%)...`);
              } else {
                onProgress(`${m.status}...`);
              }
            }
          },
        });

        onProgress?.('Reading text from image pixels...');
        const ret = await worker.recognize(imageUri);
        await worker.terminate();

        const extracted = ret?.data?.text?.trim() || '';
        if (extracted) {
          return {
            text: extracted,
            source: 'web_ocr',
          };
        }
      }
    } catch (e) {
      console.warn('[ocrService] Browser Tesseract OCR error:', e);
    }
  }

  // 3. Fallback when OCR detects no legible text or in Expo Go sandbox
  return {
    text: '',
    source: 'manual',
    note:
      Platform.OS === 'web'
        ? 'No clear text detected. Please type sign text in the box below.'
        : 'In Expo Go, native ML Kit C++ OCR requires a Development Build (npx expo run:android). Use Preset Signs or type below to test on mobile.',
  };
}
