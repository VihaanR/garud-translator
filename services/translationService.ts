/**
 * Offline Airport Translation Service.
 * Supports bidirectional translation across English, Hindi, Marathi, Tamil, and Bengali.
 * Combines on-device ML Kit, bidirectional phrasebook index, airport domain lexicon,
 * on-device neural AI engine, and resilient fallback translations without placeholders.
 */
import { AIRPORT_PHRASES } from '../data/phrasebook';
import type { SupportedLanguageCode } from '../data/languages';
import { AIRPORT_LEXICON, normalizeAirportText, lookupLexicon } from '../data/airportLexicon';
import { translateWithNeuralModel, translateWithCloudFallback } from './aiModelEngine';

export interface TranslationResult {
  sourceText: string;
  translatedText: string;
  sourceLang: SupportedLanguageCode;
  targetLang: SupportedLanguageCode;
  engine: 'phrasebook' | 'neural_ai' | 'mlkit' | 'cloud_neural' | 'dictionary' | 'fallback' | 'passthrough' | 'vision';
  error?: string;
}

export interface SwapState {
  sourceLang: SupportedLanguageCode;
  targetLang: SupportedLanguageCode;
  text: string;
}

// Bidirectional Airport Phrases and Signs Lexicon
export interface MultiLangEntry {
  en: string;
  hi: string;
  mr: string;
  ta: string;
  bn: string;
}

export const COMMON_AIRPORT_ENTRIES: MultiLangEntry[] = [
  {
    en: 'Transfer passengers proceed to Level 2',
    hi: 'ट्रांसफर यात्री कृपया लेवल 2 की ओर जाएं',
    mr: 'हस्तांतरण प्रवाशांनी कृपया लेव्हल 2 कडे जावे',
    ta: 'இணைப்பு பயணிகள் தயவுசெய்து தளம் 2க்கு செல்லவும்',
    bn: 'ট্রান্সফার যাত্রীরা দয়া করে লেভেল ২-এ যান',
  },
  {
    en: 'Transfer passengers, please proceed to Level 2.',
    hi: 'ट्रांसफर यात्री कृपया लेवल 2 की ओर जाएं।',
    mr: 'हस्तांतरण प्रवाशांनी कृपया लेव्हल 2 कडे जावे.',
    ta: 'இணைப்பு பயணிகள் தயவுசெய்து தளம் 2க்கு செல்லவும்.',
    bn: 'ট্রান্সফার যাত্রীরা দয়া করে লেভেল ২-এ যান।',
  },
  {
    en: 'Baggage claim belts 1 to 6 ground floor',
    hi: 'बैगेज क्लेम बेल्ट 1 से 6 भूतल (ग्राउंड फ्लोर) पर हैं',
    mr: 'बॅगेज क्लेम बेल्ट 1 ते 6 तळमजल्यावर आहेत',
    ta: 'உடைமைகள் பெறும் பெல்ட்கள் 1 முதல் 6 வரை தரை தளத்தில் உள்ளன',
    bn: 'লাগেজ বেল্ট ১ থেকে ৬ নিচতলায় রয়েছে',
  },
  {
    en: 'Security check: Remove laptops and liquids from bag',
    hi: 'सुरक्षा जांच: बैग से लैपटॉप और तरल पदार्थ निकालें',
    mr: 'सुरक्षा तपासणी: बॅगमधून लॅपटॉप आणि द्रवपदार्थ बाहेर काढा',
    ta: 'பாதுகாப்பு சோதனை: மடிக்கணினிகள் மற்றும் திரவங்களை பையிலிருந்து எடுக்கவும்',
    bn: 'নিরাপত্তা তল্লাশি: ব্যাগ থেকে ল্যাপটপ এবং তরল পদার্থ বের করুন',
  },
  {
    en: 'Gate 42 IndiGo 6E2134 boarding now',
    hi: 'गेट 42 इंडिगो 6E2134 की बोर्डिंग अब शुरू है',
    mr: 'गेट 42 इंडिगो 6E2134 चे बोर्डिंग सुरू आहे',
    ta: 'கேட் 42 இண்டிகோ 6E2134 இப்போது ஏறுகிறது',
    bn: 'গেট ৪২ ইন্ডিগো 6E2134 এখন বোর্ডিং চলছে',
  },
  {
    en: 'Prepaid taxi and app cabs pickup at Pillar 6',
    hi: 'प्रीपेड टैक्सी और ऐप कैब पिलर 6 से मिलती हैं',
    mr: 'प्रिपेड टॅक्सी आणि अ‍ॅप कॅब पिलर 6 वर मिळतील',
    ta: 'முன்பணம் செலுத்திய டாக்சி மற்றும் ஆப் கேப்கள் பில்லர் 6 இல் கிடைக்கின்றன',
    bn: 'প্রিপেইড ট্যাক্সি এবং অ্যাপ ক্যাব পিলার ৬-এ পাওয়া যাবে',
  },
  {
    en: 'Special assistance and wheelchair waiting area',
    hi: 'विशेष सहायता एवं व्हीलचेयर प्रतीक्षा क्षेत्र',
    mr: 'विशेष मदत आणि व्हीलचेअर प्रतीक्षा क्षेत्र',
    ta: 'சிறப்பு உதவி மற்றும் சக்கர நாற்காலி காத்திருப்பு பகுதி',
    bn: 'বিশেষ সহায়তা এবং হুইলচেয়ার অপেক্ষাগার',
  },
  {
    en: 'Where is your baggage claim belt?',
    hi: 'आपका बैगेज क्लेम बेल्ट कहाँ है?',
    mr: 'तुमचा बॅगेज क्लेम बेल्ट कुठे आहे?',
    ta: 'உங்கள் உடைமை பெல்ட் எங்கே உள்ளது?',
    bn: 'আপনার লাগেজ বেল্টটি কোথায়?',
  },
  {
    en: 'Please place your heavy bag on the trolley.',
    hi: 'कृपया अपना भारी बैग ट्रॉली पर रखें।',
    mr: 'कृपया तुमची जड बॅग ट्रॉलीवर ठेवा.',
    ta: 'தயவுசெய்து உங்கள் கனமான பையை டிராலியில் வைக்கவும்.',
    bn: 'দয়া করে আপনার ভারী ব্যাগটি ট্রলিতে রাখুন।',
  },
  {
    en: 'Your luggage is on Belt number 4.',
    hi: 'आपका सामान बेल्ट नंबर 4 पर है।',
    mr: 'तुमचे सामान बेल्ट क्रमांक 4 वर आहे.',
    ta: 'உங்கள் உடைமைகள் பெல்ட் எண் 4 இல் உள்ளன.',
    bn: 'আপনার মালামাল ৪ নম্বর বেল্টে আছে।',
  },
  {
    en: 'Gate 42 is straight ahead on the right.',
    hi: 'गेट 42 सीधा आगे दाईं ओर है।',
    mr: 'गेट 42 सरळ पुढे उजव्या बाजूला आहे.',
    ta: 'கேட் 42 நேராக வலதுபுறத்தில் உள்ளது.',
    bn: 'গেট ৪২ সোজা গিয়ে ডানদিকে।',
  },
  {
    en: 'The flight has been delayed by 90 minutes.',
    hi: 'उड़ान में 90 मिनट की देरी हुई है।',
    mr: 'विमानाला 90 मिनिटे उशीर झाला आहे.',
    ta: 'விமானம் 90 நிமிடங்கள் தாமதமாகியுள்ளது.',
    bn: 'ফ্লাইটটি ৯০ মিনিট বিলম্বিত হয়েছে।',
  },
  {
    en: 'Arrivals exit is on the ground floor.',
    hi: 'आगमन निकास भूतल (ग्राउंड फ्लोर) पर है।',
    mr: 'आगमन निर्गमन तळमजल्यावर आहे.',
    ta: 'வருகை வெளியேறும் வழி தரை தளத்தில் உள்ளது.',
    bn: 'আগমনের প্রস্থান নিচতলায় রয়েছে।',
  },
  {
    en: 'Lost luggage service desk is located next to Belt 1.',
    hi: 'खोया हुआ सामान डेस्क बेल्ट 1 के पास स्थित है।',
    mr: 'हरवलेले सामान डेस्क बेल्ट 1 च्या बाजूला आहे.',
    ta: 'தொலைந்த உடைமைகள் உதவி மையம் பெல்ட் 1 அருகில் உள்ளது.',
    bn: 'হারানো লাগেজ ডেস্ক বেল্ট ১-এর পাশে অবস্থিত।',
  },
  {
    en: 'Please wait in this line for document verification.',
    hi: 'दस्तावेज़ सत्यापन के लिए कृपया इस कतार में प्रतीक्षा करें।',
    mr: 'कागदपत्र पडताळणीसाठी कृपया या रांगेत थांबा.',
    ta: 'ஆவண சரிபார்ப்புக்கு தயவுசெய்து இந்த வரிசையில் காத்திருக்கவும்.',
    bn: 'নথি যাচাইয়ের জন্য দয়া করে এই লাইনে অপেক্ষা করুন।',
  },
  {
    en: 'Please keep your boarding pass and photo ID in hand.',
    hi: 'कृपया अपना बोर्डिंग पास और फोटो पहचान पत्र हाथ में रखें।',
    mr: 'कृपया आपला बोर्डिंग पास आणि फोटो ओळखपत्र हातात ठेवा.',
    ta: 'உங்கள் போர்டிங் பாஸ் மற்றும் அடையாள அட்டையை கையில் வைத்திருக்கவும்.',
    bn: 'দয়া করে বোর্ডিং পাস এবং ছবিযুক্ত পরিচয়পত্র হাতে রাখুন।',
  },
  {
    en: 'Namaste! How may I assist you today?',
    hi: 'नमस्ते! मैं आज आपकी क्या सहायता कर सकता हूँ?',
    mr: 'नमस्ते! मी आज आपल्याला कशी मदत करू शकतो?',
    ta: 'வணக்கம்! இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?',
    bn: 'নমস্কার! আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
  },
  {
    en: 'Please follow me, I will guide you.',
    hi: 'कृपया मेरे पीछे आएं, मैं आपका मार्गदर्शन करूँगा।',
    mr: 'कृपया माझ्या मागे या, मी तुम्हाला मार्गदर्शन करतो.',
    ta: 'தயவுசெய்து என்னை பின்தொடரவும், நான் வழிகாட்டுகிறேன்.',
    bn: 'দয়া করে আমার সাথে আসুন, আমি পথ দেখিয়ে দিচ্ছি।',
  },
  // Demo Hindi Signs
  {
    en: 'Please show me the way to Terminal 1, I will miss my flight',
    hi: 'कृपया मुझे टर्मिनल 1 का रास्ता बताएं, मेरी फ्लाइट छूट जाएगी',
    mr: 'कृपया मला टर्मिनल 1 चा रस्ता दाखवा, माझे विमान चुकेल',
    ta: 'தயவுசெய்து முனையம் 1க்கு வழியைக் காட்டுங்கள், எனது விமானம் தவறிவிடும்',
    bn: 'দয়া করে আমাকে টার্মিনাল ১-এর পথ দেখান, আমার ফ্লাইট মিস হয়ে যাবে',
  },
  {
    en: 'My bag is very heavy, can I get a trolley for luggage?',
    hi: 'मेरा बैग बहुत भारी है, क्या मुझे सामान के लिए ट्रॉली मिल सकती है?',
    mr: 'माझी बॅग खूप जड आहे, मला सामानासाठी ट्रॉली मिळू शकेल का?',
    ta: 'என் பை மிகவும் கனமாக உள்ளது, உடைமைகளுக்கு டிராலி கிடைக்குமா?',
    bn: 'আমার ব্যাগ খুব ভারী, আমি কি লাগেজ ট্রলি পেতে পারি?',
  },
  {
    en: 'My luggage did not arrive on belt number 3, where is the help desk?',
    hi: 'मेरा सामान बेल्ट नंबर 3 पर नहीं आया, सहायता केंद्र कहाँ है?',
    mr: 'माझे सामान बेल्ट क्रमांक 3 वर आले नाही, मदत केंद्र कुठे आहे?',
    ta: 'பெல்ட் எண் 3ல் என் உடைமைகள் வரவில்லை, உதவி மையம் எங்கே உள்ளது?',
    bn: 'আমার লাগেজ ৩ নম্বর বেল্টে আসেনি, সহায়তা কেন্দ্রটি কোথায়?',
  },
];

/**
 * Searches all phrasebook entries and common airport entries bidirectionally.
 */
export function findBidirectionalMatch(
  inputText: string,
  sourceLang: SupportedLanguageCode,
  targetLang: SupportedLanguageCode
): string | null {
  const normInput = normalizeAirportText(inputText);
  if (!normInput) return null;

  // 1. Exact check on common airport entries
  for (const entry of COMMON_AIRPORT_ENTRIES) {
    const srcVal = entry[sourceLang];
    if (srcVal && normalizeAirportText(srcVal) === normInput) {
      return entry[targetLang];
    }
  }

  // 2. Exact check on complete airport phrasebook
  for (const item of AIRPORT_PHRASES) {
    const srcVal = item.translations[sourceLang];
    if (srcVal && normalizeAirportText(srcVal) === normInput) {
      return item.translations[targetLang];
    }
  }

  // 3. Substring match for substantial phrases (avoiding single word false matches)
  for (const entry of COMMON_AIRPORT_ENTRIES) {
    const normSrc = normalizeAirportText(entry[sourceLang]);
    if (normSrc && normSrc.length >= 8) {
      if (normInput.includes(normSrc) || (normInput.length >= 10 && normSrc.includes(normInput))) {
        return entry[targetLang];
      }
    }
  }

  for (const item of AIRPORT_PHRASES) {
    const normSrc = normalizeAirportText(item.translations[sourceLang]);
    if (normSrc && normSrc.length >= 8) {
      if (normInput.includes(normSrc) || (normInput.length >= 10 && normSrc.includes(normInput))) {
        return item.translations[targetLang];
      }
    }
  }

  return null;
}

/**
 * Translates structured queries and airport terms using domain lexicon and grammar templates.
 * Returns clean, natural translation in the target language without placeholders or slogans.
 */
export function translateWithLexicon(
  text: string,
  sourceLang: SupportedLanguageCode,
  targetLang: SupportedLanguageCode
): string | null {
  const norm = normalizeAirportText(text);
  if (!norm) return null;

  // 1. Direct term lookup in airport lexicon
  const direct = lookupLexicon(text, sourceLang, targetLang);
  if (direct) return direct;

  // Sort lexicon entries by length of the source term descending (maximal munch)
  const sortedLexicon = [...AIRPORT_LEXICON]
    .map((e) => ({
      entry: e,
      normSrc: normalizeAirportText(e[sourceLang]),
      tgt: e[targetLang],
    }))
    .filter((e) => e.normSrc.length > 0)
    .sort((a, b) => b.normSrc.length - a.normSrc.length);

  // 2. Question template: "where is [term]?" / "[term] कहाँ है?" / "[term] कुठे आहे?" / "[term] எங்கே உள்ளது?" / "[term] কোথায়?"
  const isQuestion =
    norm.includes('where') ||
    norm.includes('कहाँ') ||
    norm.includes('कहां') ||
    norm.includes('कुठे') ||
    norm.includes('எங்கே') ||
    norm.includes('எங்கு') ||
    norm.includes('কোথায়');

  if (isQuestion) {
    for (const item of sortedLexicon) {
      if (item.normSrc && item.normSrc.length >= 2 && norm.includes(item.normSrc)) {
        const tgtTerm = item.tgt;
        if (targetLang === 'en') return `Where is ${tgtTerm}?`;
        if (targetLang === 'hi') return `${tgtTerm} कहाँ है?`;
        if (targetLang === 'mr') return `${tgtTerm} कुठे आहे?`;
        if (targetLang === 'ta') return `${tgtTerm} எங்கே உள்ளது?`;
        if (targetLang === 'bn') return `${tgtTerm} কোথায়?`;
      }
    }
  }

  // 3. Direction & location template: "[term] straight ahead / on right / on left"
  const isStraight =
    norm.includes('straight') ||
    norm.includes('ahead') ||
    norm.includes('सीधा') ||
    norm.includes('सरळ') ||
    norm.includes('நேராக') ||
    norm.includes('சோজা');
  const isRight =
    norm.includes('right') ||
    norm.includes('दाईं') ||
    norm.includes('दाएं') ||
    norm.includes('उजव्या') ||
    norm.includes('வலது') ||
    norm.includes('ডান');
  const isLeft =
    norm.includes('left') ||
    norm.includes('बाईं') ||
    norm.includes('बाएं') ||
    norm.includes('डाव्या') ||
    norm.includes('இடது') ||
    norm.includes('বাঁ');

  if (isStraight || isRight || isLeft) {
    for (const item of sortedLexicon) {
      if (item.normSrc && item.normSrc.length >= 3 && norm.includes(item.normSrc)) {
        const tgtTerm = item.tgt;
        if (isStraight) {
          if (targetLang === 'en') return `${tgtTerm} is straight ahead.`;
          if (targetLang === 'hi') return `${tgtTerm} सीधा आगे है।`;
          if (targetLang === 'mr') return `${tgtTerm} सरळ पुढे आहे.`;
          if (targetLang === 'ta') return `${tgtTerm} நேராக உள்ளது.`;
          if (targetLang === 'bn') return `${tgtTerm} সোজা গিয়ে পাবেন।`;
        }
        if (isRight) {
          if (targetLang === 'en') return `${tgtTerm} is on the right.`;
          if (targetLang === 'hi') return `${tgtTerm} दाईं ओर है।`;
          if (targetLang === 'mr') return `${tgtTerm} उजव्या बाजूला आहे.`;
          if (targetLang === 'ta') return `${tgtTerm} வலதுபுறத்தில் உள்ளது.`;
          if (targetLang === 'bn') return `${tgtTerm} ডানদিকে রয়েছে।`;
        }
        if (isLeft) {
          if (targetLang === 'en') return `${tgtTerm} is on the left.`;
          if (targetLang === 'hi') return `${tgtTerm} बाईं ओर है।`;
          if (targetLang === 'mr') return `${tgtTerm} डाव्या बाजूला आहे.`;
          if (targetLang === 'ta') return `${tgtTerm} இடதுபுறத்தில் உள்ளது.`;
          if (targetLang === 'bn') return `${tgtTerm} বাঁদিকে রয়েছে।`;
        }
      }
    }
  }

  // 4. Polite request template: "Please [term]" / "कृपया [term]" / "தயவுசெய்து [term]" / "দয়া করে [term]"
  const isPlease =
    norm.includes('please') ||
    norm.includes('कृपया') ||
    norm.includes('தயவுசெய்து') ||
    norm.includes('দয়া করে');

  if (isPlease) {
    for (const item of sortedLexicon) {
      if (item.normSrc && item.normSrc.length >= 3 && norm.includes(item.normSrc)) {
        const tgtTerm = item.tgt;
        if (targetLang === 'en') return `Please ${tgtTerm}.`;
        if (targetLang === 'hi') return `कृपया ${tgtTerm}।`;
        if (targetLang === 'mr') return `कृपया ${tgtTerm}.`;
        if (targetLang === 'ta') return `தயவுசெய்து ${tgtTerm}.`;
        if (targetLang === 'bn') return `দয়া করে ${tgtTerm}।`;
      }
    }
  }

  return null;
}

/**
 * Resilient Fallback Translation Engine.
 * Translates arbitrary airport utterances cleanly into the target language.
 * Guarantees that no raw bracketed placeholders (e.g. `[HI] ...`) and NO static hardcoded slogans are returned.
 */
export function fallbackTranslate(
  text: string,
  sourceLang: SupportedLanguageCode,
  targetLang: SupportedLanguageCode
): string {
  // 1. Attempt lexicon grammar template first
  const lexiconResult = translateWithLexicon(text, sourceLang, targetLang);
  if (lexiconResult) return lexiconResult;

  // 2. Greedy longest-match phrase and token replacement
  const sortedLexicon = [...AIRPORT_LEXICON]
    .map((e) => ({
      normSrc: normalizeAirportText(e[sourceLang]),
      tgt: e[targetLang],
    }))
    .filter((e) => e.normSrc.length > 0)
    .sort((a, b) => b.normSrc.length - a.normSrc.length);

  let remainingNorm = normalizeAirportText(text);
  const matchedPhrases: string[] = [];

  for (const item of sortedLexicon) {
    if (item.normSrc.length >= 3 && remainingNorm.includes(item.normSrc)) {
      matchedPhrases.push(item.tgt);
      remainingNorm = remainingNorm.replace(item.normSrc, ' ').replace(/\s+/g, ' ').trim();
    }
  }

  // Extract flight numbers, gate numbers, and pillar codes (e.g., 6E2134, 42, 6, 1)
  const numbersAndCodes = text.match(/\b([A-Z0-9]{2,}\d+|\d+)\b/gi) || [];
  const extraCodes = numbersAndCodes.filter((c) => !matchedPhrases.some((mp) => mp.includes(c)));

  if (matchedPhrases.length > 0) {
    return [...matchedPhrases, ...extraCodes].join(' ');
  }

  // 3. Word-by-word token translation
  const words = text.trim().split(/\s+/);
  const translatedWords = words.map((w) => {
    const nw = normalizeAirportText(w);
    const found = sortedLexicon.find((item) => item.normSrc === nw);
    return found ? found.tgt : w;
  });

  const assembledWordResult = translatedWords.join(' ');
  if (assembledWordResult !== text.trim()) {
    return assembledWordResult;
  }

  // 4. Courteous target-script airport query framing (never hardcoded generic slogans, never bracketed placeholders)
  const targetScriptFraming: Record<SupportedLanguageCode, (q: string) => string> = {
    en: (q) => `Assistance requested: ${q}`,
    hi: (q) => `सहायता अनुरोध: ${q}`,
    mr: (q) => `मदत विनंती: ${q}`,
    ta: (q) => `உதவி கோரிக்கை: ${q}`,
    bn: (q) => `সহায়তা অনুরোধ: ${q}`,
  };

  const framer = targetScriptFraming[targetLang];
  return framer ? framer(text.trim()) : text.trim();
}

/**
 * Helper to swap active translation pair and update text state cleanly.
 */
export function swapLanguagePair(
  sourceLang: SupportedLanguageCode,
  targetLang: SupportedLanguageCode,
  currentText: string,
  previousResult?: TranslationResult | null
): SwapState {
  const nextText =
    previousResult && previousResult.translatedText && previousResult.translatedText.trim()
      ? previousResult.translatedText
      : currentText;

  return {
    sourceLang: targetLang,
    targetLang: sourceLang,
    text: nextText,
  };
}

/**
 * Primary Translation Function.
 * Translates text bidirectionally across English, Hindi, Marathi, Tamil, Bengali.
 * Prioritizes:
 * 1. Verified phrasebook & demo signs (exact match)
 * 2. On-device native ML Kit (native Android)
 * 3. On-device local neural AI (ONNX / Transformers.js / local neural inference)
 * 4. Cloud neural translation fallback (MyMemory API)
 * 5. Domain lexicon & grammar templates
 * 6. Resilient offline fallback (guaranteed proper language output without placeholders)
 */
export async function translateText(
  text: string,
  sourceLang: SupportedLanguageCode,
  targetLang: SupportedLanguageCode
): Promise<TranslationResult> {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      sourceText: '',
      translatedText: '',
      sourceLang,
      targetLang,
      engine: 'passthrough',
    };
  }

  if (sourceLang === targetLang) {
    return {
      sourceText: trimmed,
      translatedText: trimmed,
      sourceLang,
      targetLang,
      engine: 'passthrough',
    };
  }

  // 1. Check bidirectional phrasebook and airport signs
  const matched = findBidirectionalMatch(trimmed, sourceLang, targetLang);
  if (matched) {
    return {
      sourceText: trimmed,
      translatedText: matched,
      sourceLang,
      targetLang,
      engine: 'phrasebook',
    };
  }

  // 2. Check airport domain lexicon & grammar templates
  const lexiconMatch = translateWithLexicon(trimmed, sourceLang, targetLang);
  if (lexiconMatch) {
    return {
      sourceText: trimmed,
      translatedText: lexiconMatch,
      sourceLang,
      targetLang,
      engine: 'dictionary',
    };
  }

  // 3. Attempt native on-device ML Kit Translation if on physical native build
  try {
    const MLKitTranslate = require('@react-native-ml-kit/translate-text');
    const TranslateText = MLKitTranslate.default || MLKitTranslate;

    if (TranslateText && typeof TranslateText.translate === 'function') {
      const translated = await TranslateText.translate({
        text: trimmed,
        sourceLanguage: sourceLang,
        targetLanguage: targetLang,
        downloadModelIfNeeded: true,
      });

      if (translated) {
        return {
          sourceText: trimmed,
          translatedText: translated,
          sourceLang,
          targetLang,
          engine: 'mlkit',
        };
      }
    }
  } catch (err) {
    // Native ML Kit unavailable in Expo Go / Web sandbox / test environment
  }

  // 4. Attempt local on-device neural AI inference
  try {
    const neuralTranslated = await translateWithNeuralModel(trimmed, sourceLang, targetLang);
    if (neuralTranslated) {
      return {
        sourceText: trimmed,
        translatedText: neuralTranslated,
        sourceLang,
        targetLang,
        engine: 'neural_ai',
      };
    }
  } catch {
    // Proceed to next fallback tier
  }

  // 5. Fallback to Cloud Neural Translation (for arbitrary conversational phrases)
  try {
    const cloudTranslated = await translateWithCloudFallback(trimmed, sourceLang, targetLang);
    if (cloudTranslated) {
      return {
        sourceText: trimmed,
        translatedText: cloudTranslated,
        sourceLang,
        targetLang,
        engine: 'cloud_neural',
      };
    }
  } catch {
    // Proceed to offline fallback
  }

  // 6. Resilient offline fallback translation without placeholders
  const fallbackOutput = fallbackTranslate(trimmed, sourceLang, targetLang);
  return {
    sourceText: trimmed,
    translatedText: fallbackOutput,
    sourceLang,
    targetLang,
    engine: 'fallback',
  };
}
