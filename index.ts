/**
 * Airport Porter Translator Feature Module.
 * Self-contained exports for easy merging and modular consumption.
 */
export { default } from './TranslateScreen';
export { default as TranslatorScreen } from './TranslateScreen';
export * from './services/translationService';
export * from './services/aiModelEngine';
export * from './services/modelManager';
export * from './services/ocrService';
export * from './services/ttsService';
export * from './data/languages';
export * from './data/phrasebook';
export * from './data/demoSigns';
export * from './data/airportLexicon';
