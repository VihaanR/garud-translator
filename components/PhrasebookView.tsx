import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, Card, Text } from '@/components/ui';
import { useTheme } from '@/theme';
import {
  AIRPORT_PHRASES,
  PHRASE_CATEGORIES,
  type PhraseCategory,
  type PhraseItem,
} from '../data/phrasebook';
import { SUPPORTED_LANGUAGES, type SupportedLanguageCode } from '../data/languages';
import { speakText, stopSpeaking } from '../services/ttsService';

interface Props {
  targetLang: SupportedLanguageCode;
  onChangeTargetLang: (lang: SupportedLanguageCode) => void;
  initialCategory?: PhraseCategory; // matches the journey stage (airport -> directions, landed -> baggage)
}

export function PhrasebookView({ targetLang, onChangeTargetLang, initialCategory }: Props) {
  const { t } = useTranslation();
  const { spacing } = useTheme();

  const [selectedCategory, setSelectedCategory] = useState<PhraseCategory>(initialCategory ?? 'baggage');
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);

  const phrases = AIRPORT_PHRASES.filter((p) => p.category === selectedCategory);

  function handleSpeak(item: PhraseItem) {
    const textToSpeak = item.translations[targetLang];
    if (activeSpeechId === item.id) {
      stopSpeaking();
      setActiveSpeechId(null);
    } else {
      setActiveSpeechId(item.id);
      speakText(textToSpeak, targetLang, () => {
        setActiveSpeechId(null);
      });
    }
  }

  return (
    <View style={{ gap: spacing.md }}>
      {/* Target language */}
      <Card style={{ padding: spacing.md }}>
        <Text variant="caption" muted>{t('translate.phrasebookLangTitle')}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.xs }}>
          {SUPPORTED_LANGUAGES.map((lang) => (
            <Button
              key={lang.code}
              title={`${lang.label} (${lang.nativeLabel})`}
              size="sm"
              variant={lang.code === targetLang ? 'primary' : 'secondary'}
              onPress={() => onChangeTargetLang(lang.code)}
            />
          ))}
        </ScrollView>
      </Card>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.xs }}>
        {PHRASE_CATEGORIES.map((cat) => (
          <Button
            key={cat.id}
            title={t(cat.titleKey, cat.defaultTitle)}
            size="sm"
            variant={cat.id === selectedCategory ? 'primary' : 'secondary'}
            onPress={() => setSelectedCategory(cat.id)}
          />
        ))}
      </ScrollView>

      {/* Phrase list */}
      {phrases.map((item) => {
        const isSpeakingThis = activeSpeechId === item.id;
        return (
          <Card key={item.id} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text variant="label" bold>{item.translations[targetLang]}</Text>
              {targetLang !== 'en' && <Text variant="caption" muted>{item.translations.en}</Text>}
            </View>
            <Button
              title={isSpeakingThis ? t('translate.stopAudio') : t('translate.speak')}
              size="sm"
              variant={isSpeakingThis ? 'danger' : 'secondary'}
              onPress={() => handleSpeak(item)}
            />
          </Card>
        );
      })}
    </View>
  );
}
