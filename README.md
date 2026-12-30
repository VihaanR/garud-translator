# Garud: translator feature

The translator module I wrote for **Garud**, a team air-travel companion app built at the Elevate 1.0 hackathon (DJSCE, Mumbai).

This repository holds only the translator code, not the whole app, so it does not run on its own. It expects the app's shared UI, theme and storage modules.

## What is here
- `TranslateScreen.tsx`: the translator screen (React Native, Expo, TypeScript)
- `services/`: translation, language detection, OCR, text-to-speech and model management
- `data/`: phrasebook, airport vocabulary and language list
- `components/`: camera capture, OCR review, language picker and result cards
- `__tests__/`: translator tests

Translation relies on vocabulary and phrasebook lookup, with a cloud fallback.

The voice conversation screen that `TranslateScreen.tsx` imports (`./voice/`) is not included.
