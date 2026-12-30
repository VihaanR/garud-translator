import { useState } from 'react';
import { Image, Platform, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import * as ImagePicker from 'expo-image-picker';

import { Button, Card, ListRow, LoadingCard, Pill, Sheet, Text } from '@/components/ui';
import { useOnline } from '@/lib/useOnline';
import { useTheme } from '@/theme';
import { translateImage, type SignTranslation } from '../api';
import { DEMO_SIGNS, type DemoSign } from '../data/demoSigns';
import type { SupportedLanguageCode } from '../data/languages';
import { recognizeTextFromImage } from '../services/ocrService';

interface Props {
  onTextExtracted: (text: string) => void;
  isProcessing: boolean;
  setIsProcessing: (val: boolean) => void;
  targetLang: SupportedLanguageCode;
  onVisionResult: (result: SignTranslation) => void; // online: the server read + translated the photo
  onOpenPhrasebook: () => void;
}

export function CameraCaptureCard({ onTextExtracted, isProcessing, setIsProcessing, targetLang, onVisionResult, onOpenPhrasebook }: Props) {
  const { t } = useTranslation();
  const { colors, spacing, radius } = useTheme();
  const online = useOnline();
  const [offlineHint, setOfflineHint] = useState(false);

  const [demoModalVisible, setDemoModalVisible] = useState(false);
  const [capturedImageUri, setCapturedImageUri] = useState<string | null>(null);
  const [ocrBadge, setOcrBadge] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);

  /** Online: the server's vision model reads + translates the photo. Otherwise (or if that is not set up) the phone
   * reads it (ML Kit) and the offline dictionary translates. The service's progress text is English, so we show our own. */
  async function readPhoto(uri: string, base64?: string | null) {
    setCapturedImageUri(uri);
    setOfflineHint(false);
    setIsProcessing(true);
    try {
      if (online !== false && base64) {
        try {
          const result = await translateImage(base64, targetLang);
          setOcrBadge(t('translate.visionDone'));
          onVisionResult(result);
          return;
        } catch {
          // no vision model on the server (MODEL_VISION off) or it failed: read the photo on the phone
        }
      }
      const ocr = await recognizeTextFromImage(uri);
      if (ocr.text) {
        setOcrBadge(t('translate.ocrDone'));
        onTextExtracted(ocr.text);
      } else {
        setOcrBadge(null);
        setOfflineHint(online === false);
        setPhotoError(t(online === false ? 'translate.offlinePhoto'
          : ocr.source === 'manual' && Platform.OS !== 'web' ? 'translate.needsBuild' : 'translate.noText'));
        onTextExtracted('');
      }
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleTakePhoto() {
    setPhotoError(null);
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setPhotoError(t('translate.cameraPermissionRequired'));
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        quality: 0.6,
        base64: true, // for the online photo translation
      });

      if (!result.canceled && result.assets && result.assets[0]?.uri) {
        await readPhoto(result.assets[0].uri, result.assets[0].base64);
      }
    } catch (err) {
      setIsProcessing(false);
      setPhotoError(t('translate.photoFailed'));
      console.warn('[CameraCaptureCard] Photo capture error:', err);
    }
  }

  async function handlePickImage() {
    setPhotoError(null);
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setPhotoError(t('translate.galleryPermissionRequired'));
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.6,
        base64: true,
      });

      if (!result.canceled && result.assets && result.assets[0]?.uri) {
        await readPhoto(result.assets[0].uri, result.assets[0].base64);
      }
    } catch (err) {
      setIsProcessing(false);
      setPhotoError(t('translate.photoFailed'));
      console.warn('[CameraCaptureCard] Image pick error:', err);
    }
  }

  function handleSelectDemoSign(sign: DemoSign) {
    setCapturedImageUri(null);
    setPhotoError(null);
    setOcrBadge(`${t('translate.demoSign')}: ${t(`translate.signs.${sign.id}`, sign.label)}`);
    onTextExtracted(sign.text);
    setDemoModalVisible(false);
  }

  return (
    <Card>
      <Text variant="heading">{t('translate.scanSignTitle')}</Text>
      <Text muted>{t('translate.scanSignSubtitle')}</Text>

      {/* Captured photo preview */}
      {capturedImageUri && (
        <View style={{ borderRadius: radius.md, overflow: 'hidden', borderWidth: 1, borderColor: colors.border }}>
          <Image source={{ uri: capturedImageUri }} style={{ width: '100%', height: 160 }} resizeMode="cover" />
        </View>
      )}
      {ocrBadge && <Pill label={ocrBadge} tone="primary" />}

      {isProcessing && <LoadingCard text={t('translate.reading')} />}
      {photoError && <Text color={colors.danger} accessibilityRole="alert">{photoError}</Text>}
      {offlineHint && <Button title={t('translate.openPhrasebook')} variant="secondary" size="sm" onPress={onOpenPhrasebook} />}

      {/* Action buttons */}
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Button
          title={t('translate.takePhoto')}
          style={{ flex: 1 }}
          disabled={isProcessing}
          onPress={handleTakePhoto}
        />
        <Button
          title={t('translate.gallery')}
          variant="secondary"
          style={{ flex: 1 }}
          disabled={isProcessing}
          onPress={handlePickImage}
        />
      </View>

      <Button
        title={t('translate.usePresetSign')}
        variant="secondary"
        disabled={isProcessing}
        onPress={() => setDemoModalVisible(true)}
      />

      {/* Demo airport signs */}
      <Sheet visible={demoModalVisible} title={t('translate.sampleSignsTitle')} onClose={() => setDemoModalVisible(false)}>
        <Text variant="caption" muted>{t('translate.sampleSignsHint')}</Text>
        {DEMO_SIGNS.map((sign, i) => (
          <ListRow
            key={sign.id}
            title={t(`translate.signs.${sign.id}`, sign.label)}
            subtitle={sign.text}
            last={i === DEMO_SIGNS.length - 1}
            onPress={() => handleSelectDemoSign(sign)}
          />
        ))}
      </Sheet>
    </Card>
  );
}
