import { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, Card, Pill, Text, type PillTone } from '@/components/ui';
import { useTheme } from '@/theme';
import type { TranslationResult } from '../services/translationService';
import { speakText, stopSpeaking } from '../services/ttsService';

interface Props {
  result: TranslationResult | null;
}

// which engine produced the text, as a coloured text pill (no icons)
const ENGINE_TONE: Record<TranslationResult['engine'], PillTone> = {
  phrasebook: 'success', dictionary: 'success', mlkit: 'primary', neural_ai: 'primary',
  cloud_neural: 'accent', fallback: 'warning', passthrough: 'neutral', vision: 'accent',
};

export function TranslationResultCard({ result }: Props) {
  const { t } = useTranslation();
  const { colors, spacing, radius, font } = useTheme();

  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  if (!result || !result.translatedText) return null;

  async function handleCopy() {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(result!.translatedText);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  function handleSpeak() {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      setSpeaking(true);
      speakText(result!.translatedText, result!.targetLang, () => {
        setSpeaking(false);
      });
    }
  }

  return (
    <Card style={{ borderColor: colors.primary, borderWidth: 2 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm }}>
        <Text variant="caption" bold color={colors.primary}>{t('translate.translationResult')}</Text>
        <Pill label={t(`translate.engine.${result.engine}`)} tone={ENGINE_TONE[result.engine]} />
      </View>

      {/* Main translated text in high-contrast styling */}
      <View style={{ backgroundColor: colors.background, padding: spacing.md, borderRadius: radius.md }}>
        <Text variant="title" style={{ fontSize: font.title + 2, lineHeight: Math.round((font.title + 2) * 1.3) }}>
          {result.translatedText}
        </Text>
        <Text variant="caption" muted style={{ marginTop: spacing.sm }}>
          {t('translate.original')}: "{result.sourceText}"
        </Text>
      </View>

      {result.engine === 'cloud_neural' && <Text variant="caption" muted>{t('translate.cloudTip')}</Text>}

      {/* Read aloud & copy */}
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Button
          title={speaking ? t('translate.stopAudio') : t('translate.readAloud')}
          variant={speaking ? 'danger' : 'primary'}
          style={{ flex: 1 }}
          onPress={handleSpeak}
        />
        {/* no clipboard library on the phone: only offer Copy where it really copies (web) */}
        {typeof navigator !== 'undefined' && navigator.clipboard ? (
          <Button
            title={copied ? t('translate.copied') : t('translate.copy')}
            variant="secondary"
            style={{ flex: 1 }}
            onPress={handleCopy}
          />
        ) : null}
      </View>
    </Card>
  );
}
