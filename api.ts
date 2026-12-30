// Step 11 · P2 · on-device first (ML Kit text recognition, phrasebook, dictionary). Online only: sign photo -> vision LLM.
import { api, type Schemas } from '@/api/client';

export type SignTranslation = Schemas['SignTranslation'];

/** Photo of a sign -> its text + translation (server vision model, MODEL_VISION=1). Throws when it is not available. */
export const translateImage = (image_base64: string, target_lang: Schemas['SignImageRequest']['target_lang']) =>
  api.post('/api/translate/image', { body: { image_base64, target_lang } });
