import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, Card, Pill, Sheet, Text, toast } from '@/components/ui';
import { useTheme } from '@/theme';
import { SUPPORTED_LANGUAGES, type LanguageModelStatus, type SupportedLanguageCode } from '../data/languages';
import { checkModelStatus, downloadLanguageModel, getInstalledModelList } from '../services/modelManager';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export function ModelManagerModal({ visible, onClose }: Props) {
  const { t } = useTranslation();
  const { colors, spacing, radius } = useTheme();

  const [models, setModels] = useState<LanguageModelStatus[]>([]);
  const [downloadingCode, setDownloadingCode] = useState<SupportedLanguageCode | null>(null);
  // percent only: the service's progress messages are English, so the UI shows its own text
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [failed, setFailed] = useState<SupportedLanguageCode | null>(null);

  useEffect(() => {
    if (visible) {
      loadStatuses();
    }
  }, [visible]);

  async function loadStatuses() {
    const list = getInstalledModelList();
    setModels(list);

    // Refresh status for each language
    for (const lang of SUPPORTED_LANGUAGES) {
      await checkModelStatus(lang.code);
    }
    setModels(getInstalledModelList());
  }

  async function handleDownload(code: SupportedLanguageCode) {
    setDownloadingCode(code);
    setFailed(null);
    setProgressMap((prev) => ({ ...prev, [code]: 5 }));
    try {
      await downloadLanguageModel(code, (percent) => {
        setProgressMap((prev) => ({ ...prev, [code]: percent }));
      });
      const label = SUPPORTED_LANGUAGES.find((l) => l.code === code)?.label ?? code;
      toast(t('translate.modelReadyToast', { lang: label }), { label: t('common.backToTrip'), onPress: () => router.navigate('/') });
    } catch {
      setFailed(code);
    } finally {
      setDownloadingCode(null);
      setModels(getInstalledModelList());
    }
  }

  return (
    <Sheet visible={visible} title={t('translate.languageManagerTitle')} onClose={onClose}>
      <Text variant="caption" muted>{t('translate.modelManagerDesc')}</Text>

      {SUPPORTED_LANGUAGES.map((lang) => {
        const modelStatus = models.find((m) => m.language === lang.code);
        const isReady = modelStatus?.status === 'ready';
        const isDownloading = downloadingCode === lang.code || modelStatus?.status === 'downloading';
        const percent = progressMap[lang.code] ?? 0;
        const mb = modelStatus?.sizeMb || (lang.code === 'hi' ? 55 : 30);

        return (
          <Card key={lang.code} tone={isReady ? 'success' : 'default'}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm }}>
              <View style={{ flex: 1 }}>
                <Text variant="label" bold>{lang.label} ({lang.nativeLabel})</Text>
                <Text variant="caption" muted>
                  {isReady
                    ? t('translate.statusReady')
                    : isDownloading
                      ? t('translate.downloading', { percent })
                      : `${t('translate.sizeMb', { mb })} · ${t('translate.notInstalled')}`}
                </Text>
              </View>

              {isReady ? (
                <Pill label={t('translate.downloaded')} tone="success" />
              ) : (
                <Button
                  title={t('translate.downloadBtn')}
                  size="sm"
                  disabled={isDownloading}
                  loading={isDownloading}
                  onPress={() => handleDownload(lang.code)}
                />
              )}
            </View>

            {/* Progress bar */}
            {isDownloading && (
              <View style={{ height: 6, backgroundColor: colors.border, borderRadius: radius.pill, overflow: 'hidden' }}>
                <View style={{ height: '100%', backgroundColor: colors.primary, width: `${Math.max(5, percent)}%` }} />
              </View>
            )}
            {failed === lang.code && <Text variant="caption" color={colors.danger}>{t('translate.downloadFailed')}</Text>}
          </Card>
        );
      })}
    </Sheet>
  );
}
