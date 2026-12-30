import { TextInput, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, Card, Text } from '@/components/ui';
import { useTheme } from '@/theme';

interface Props {
  text: string;
  onChangeText: (text: string) => void;
  onTranslate: () => void;
  onClear: () => void;
  isTranslating: boolean;
}

export function OcrReviewCard({
  text,
  onChangeText,
  onTranslate,
  onClear,
  isTranslating,
}: Props) {
  const { t } = useTranslation();
  const { colors, spacing, radius, font, largeText } = useTheme();

  return (
    <Card>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text variant="label" bold style={{ flex: 1 }}>
          {t('translate.extractedText')}
        </Text>
        {text ? <Button title={t('translate.clear')} variant="ghost" size="sm" onPress={onClear} /> : null}
      </View>

      <Text variant="caption" muted>
        {t('translate.extractedTextHint', 'Tap below to review, edit, or type sign text before translating.')}
      </Text>

      <TextInput
        value={text}
        onChangeText={onChangeText}
        multiline
        numberOfLines={3}
        style={{
          backgroundColor: colors.background,
          borderColor: colors.border,
          borderWidth: 1,
          borderRadius: radius.sm,
          padding: spacing.md,
          fontSize: font.body,
          color: colors.text,
          minHeight: largeText ? 90 : 70,
          textAlignVertical: 'top',
        }}
        placeholder={t('translate.typeTextPlaceholder', 'Type, paste, or photograph sign text here...')}
        placeholderTextColor={colors.muted}
      />

      <Button
        title={t('translate.translateButton')}
        variant="primary"
        loading={isTranslating}
        disabled={isTranslating || !text.trim()}
        onPress={onTranslate}
      />
    </Card>
  );
}
