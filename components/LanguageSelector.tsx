import { Pressable } from 'react-native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Button, Card, ListRow, Pill, Sheet, Text } from '@/components/ui';
import { useTheme } from '@/theme';
import { SUPPORTED_LANGUAGES, type SupportedLanguageCode } from '../data/languages';

interface Props {
  sourceLang: SupportedLanguageCode;
  targetLang: SupportedLanguageCode;
  onSelectSource: (lang: SupportedLanguageCode) => void;
  onSelectTarget: (lang: SupportedLanguageCode) => void;
  onSwap: () => void;
}

export function LanguageSelector({
  sourceLang,
  targetLang,
  onSelectSource,
  onSelectTarget,
  onSwap,
}: Props) {
  const { t } = useTranslation();
  const { colors, spacing, radius } = useTheme();

  const [pickerModal, setPickerModal] = useState<'source' | 'target' | null>(null);

  const srcInfo = SUPPORTED_LANGUAGES.find((l) => l.code === sourceLang) || SUPPORTED_LANGUAGES[0];
  const tgtInfo = SUPPORTED_LANGUAGES.find((l) => l.code === targetLang) || SUPPORTED_LANGUAGES[1];

  const side = (which: 'source' | 'target', label: string, info: typeof srcInfo) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${info.label}`}
      onPress={() => setPickerModal(which)}
      style={({ pressed }) => ({
        flex: 1,
        paddingVertical: spacing.sm,
        borderRadius: radius.sm,
        backgroundColor: pressed ? colors.background : 'transparent',
        alignItems: 'center',
      })}
    >
      <Text variant="caption" muted>{label}</Text>
      <Text variant="label" bold color={colors.primary} style={{ textAlign: 'center' }}>
        {info.label} ({info.nativeLabel})
      </Text>
    </Pressable>
  );

  return (
    <>
      <Card style={{ flexDirection: 'row', alignItems: 'center', padding: spacing.sm }}>
        {side('source', t('translate.sourceLang'), srcInfo)}
        <Button title={t('translate.swap')} size="sm" variant="secondary" onPress={onSwap} />
        {side('target', t('translate.targetLang'), tgtInfo)}
      </Card>

      <Sheet
        visible={pickerModal !== null}
        title={pickerModal === 'source' ? t('translate.selectSource') : t('translate.selectTarget')}
        onClose={() => setPickerModal(null)}
      >
        {SUPPORTED_LANGUAGES.map((lang, i) => {
          const isSelected = pickerModal === 'source' ? lang.code === sourceLang : lang.code === targetLang;
          return (
            <ListRow
              key={lang.code}
              title={`${lang.label} (${lang.nativeLabel})`}
              right={isSelected ? <Pill label={t('translate.selected')} tone="primary" /> : undefined}
              last={i === SUPPORTED_LANGUAGES.length - 1}
              onPress={() => {
                if (pickerModal === 'source') {
                  onSelectSource(lang.code);
                } else {
                  onSelectTarget(lang.code);
                }
                setPickerModal(null);
              }}
            />
          );
        })}
      </Sheet>
    </>
  );
}
