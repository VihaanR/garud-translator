import { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, Pill, Screen } from '@/components/ui';
import { markDone } from '@/features/demo-guide/flags';
import { useStored } from '@/lib/storage';
import { useAppStore } from '@/store/appStore';
import { useTheme } from '@/theme';
import type { SignTranslation } from './api';
import type { SupportedLanguageCode } from './data/languages';
import type { PhraseCategory } from './data/phrasebook';
import { LanguageSelector } from './components/LanguageSelector';
import { CameraCaptureCard } from './components/CameraCaptureCard';
import { OcrReviewCard } from './components/OcrReviewCard';
import { TranslationResultCard } from './components/TranslationResultCard';
import { PhrasebookView } from './components/PhrasebookView';
import { ModelManagerModal } from './components/ModelManagerModal';
import { detectLanguage, toTranslatorLang } from './services/detectLanguage';
import { translateText, swapLanguagePair, type TranslationResult } from './services/translationService';
import { VoiceTranslator } from './voice/VoiceTranslator';

type ActiveTab = 'voice' | 'camera' | 'phrasebook';

// the phrasebook opens on what this moment of the trip needs
const STAGE_CATEGORY: Record<string, PhraseCategory> = {
  leave_home: 'directions', documents: 'directions', at_airport: 'directions', return_leave: 'directions',
  disruption: 'arrivals_departures', in_flight: 'arrivals_departures', landed: 'baggage', at_destination: 'taxi_pickup',
};

export default function TranslateScreen() {
  const { t } = useTranslation();
  const { spacing } = useTheme();

  const stage = useStored('journey')?.stage;
  const profileLang = toTranslatorLang(useAppStore((s) => s.user?.language));
  const [activeTab, setActiveTab] = useState<ActiveTab>('voice');
  // target = my language; source = English ("auto": the text's script is checked before translating)
  const [sourceLang, setSourceLang] = useState<SupportedLanguageCode>(profileLang === 'en' ? 'hi' : 'en');
  const [targetLang, setTargetLang] = useState<SupportedLanguageCode>(profileLang);

  const [ocrText, setOcrText] = useState<string>('');
  const [isOcrProcessing, setIsOcrProcessing] = useState<boolean>(false);
  const [isTranslating, setIsTranslating] = useState<boolean>(false);
  const [translationResult, setTranslationResult] = useState<TranslationResult | null>(null);

  const [modelManagerVisible, setModelManagerVisible] = useState<boolean>(false);

  async function handleSwapLanguages() {
    const next = swapLanguagePair(sourceLang, targetLang, ocrText, translationResult);
    setSourceLang(next.sourceLang);
    setTargetLang(next.targetLang);
    setOcrText(next.text);
    if (next.text && next.text.trim()) {
      setIsTranslating(true);
      const res = await translateText(next.text, next.sourceLang, next.targetLang);
      setTranslationResult(res);
      setIsTranslating(false);
    } else {
      setTranslationResult(null);
    }
  }

  /** Auto source: the text's script decides (a Hindi sign for a Hindi reader goes into English). */
  async function translateAuto(text: string) {
    const detected = detectLanguage(text);
    let src = sourceLang;
    let tgt = targetLang;
    if (detected && detected === targetLang) {
      src = detected;
      tgt = detected === 'en' ? 'hi' : 'en';
    } else if (detected) {
      src = detected;
    }
    if (src !== sourceLang) setSourceLang(src);
    if (tgt !== targetLang) setTargetLang(tgt);
    setIsTranslating(true);
    const res = await translateText(text, src, tgt);
    setTranslationResult(res);
    setIsTranslating(false);
    markDone('translate');
  }

  async function handleTextExtracted(extracted: string) {
    setOcrText(extracted);
    // Automatically trigger translation for seamless fast workflow
    if (extracted.trim()) await translateAuto(extracted);
  }

  async function handleTranslate() {
    if (!ocrText.trim()) return;
    await translateAuto(ocrText);
  }

  function handleVisionResult(r: SignTranslation) {
    const src = detectLanguage(r.original_text) ?? sourceLang;
    setOcrText(r.original_text);
    setTranslationResult({ sourceText: r.original_text, translatedText: r.translated_text, sourceLang: src, targetLang, engine: 'vision' });
    markDone('translate');
  }

  function handleClearOcr() {
    setOcrText('');
    setTranslationResult(null);
  }

  const tab = (id: ActiveTab, label: string) => (
    <Button
      title={label}
      size="sm"
      variant={activeTab === id ? 'primary' : 'secondary'}
      accessibilityRole="tab"
      accessibilityState={{ selected: activeTab === id }}
      style={{ flex: 1 }}
      onPress={() => setActiveTab(id)}
    />
  );

  return (
    <Screen
      title={t('translate.screenTitle')}
      headerRight={<Button title={t('translate.modelsBtn')} size="sm" variant="secondary" onPress={() => setModelManagerVisible(true)} />}
    >
      <Pill label={t('translate.offlinePill')} tone="success" />

      {/* Three tabs: voice conversation / camera (sign OCR) / phrasebook */}
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        {tab('voice', t('translate.tabVoice'))}
        {tab('camera', t('translate.tabCamera'))}
        {tab('phrasebook', t('translate.tabPhrasebook'))}
      </View>

      {/* Tab 1: two-person voice translator */}
      {activeTab === 'voice' && <VoiceTranslator />}

      {/* Tab 2: Camera (sign OCR) */}
      {activeTab === 'camera' && (
        <View style={{ gap: spacing.md }}>
          <LanguageSelector
            sourceLang={sourceLang}
            targetLang={targetLang}
            onSelectSource={setSourceLang}
            onSelectTarget={setTargetLang}
            onSwap={handleSwapLanguages}
          />

          <CameraCaptureCard
            onTextExtracted={handleTextExtracted}
            isProcessing={isOcrProcessing}
            setIsProcessing={setIsOcrProcessing}
            targetLang={targetLang}
            onVisionResult={handleVisionResult}
            onOpenPhrasebook={() => setActiveTab('phrasebook')}
          />

          <OcrReviewCard
            text={ocrText}
            onChangeText={setOcrText}
            onTranslate={handleTranslate}
            onClear={handleClearOcr}
            isTranslating={isTranslating}
          />

          <TranslationResultCard result={translationResult} />
        </View>
      )}

      {/* Tab 3: Airport Phrasebook */}
      {activeTab === 'phrasebook' && (
        <PhrasebookView
          targetLang={targetLang}
          onChangeTargetLang={setTargetLang}
          initialCategory={stage ? STAGE_CATEGORY[stage] : undefined}
        />
      )}

      {/* Language Models Management Sheet */}
      <ModelManagerModal
        visible={modelManagerVisible}
        onClose={() => setModelManagerVisible(false)}
      />
    </Screen>
  );
}
