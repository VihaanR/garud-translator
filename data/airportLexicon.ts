/**
 * Multilingual Airport Lexicon and Domain Glossary.
 * Covers bidirectional airport terminology across:
 * English ('en'), Hindi ('hi'), Marathi ('mr'), Tamil ('ta'), Bengali ('bn').
 */
import type { SupportedLanguageCode } from './languages';

export interface LexiconEntry {
  en: string;
  hi: string;
  mr: string;
  ta: string;
  bn: string;
  category?: 'facility' | 'travel' | 'service' | 'direction' | 'action' | 'question' | 'courtesy';
}

export const AIRPORT_LEXICON: LexiconEntry[] = [
  // Facilities & Navigation
  {
    en: 'airport',
    hi: 'हवाई अड्डा',
    mr: 'विमानतळ',
    ta: 'விமான நிலையம்',
    bn: 'বিমানবন্দর',
    category: 'facility',
  },
  {
    en: 'terminal 1',
    hi: 'टर्मिनल 1',
    mr: 'टर्मिनल 1',
    ta: 'முனையம் 1',
    bn: 'টার্মিনাল ১',
    category: 'facility',
  },
  {
    en: 'terminal 2',
    hi: 'टर्मिनल 2',
    mr: 'टर्मिनल 2',
    ta: 'முனையம் 2',
    bn: 'টার্মিনাল ২',
    category: 'facility',
  },
  {
    en: 'terminal',
    hi: 'टर्मिनल',
    mr: 'टर्मिनल',
    ta: 'முனையம்',
    bn: 'টার্মিনাল',
    category: 'facility',
  },
  {
    en: 'gate 42',
    hi: 'गेट 42',
    mr: 'गेट 42',
    ta: 'கேட் 42',
    bn: 'গেট ৪২',
    category: 'facility',
  },
  {
    en: 'boarding gate',
    hi: 'बोर्डिंग गेट',
    mr: 'बोर्डिंग गेट',
    ta: 'போர்டிங் கேட்',
    bn: 'বোর্ডিং গেট',
    category: 'facility',
  },
  {
    en: 'gate',
    hi: 'गेट',
    mr: 'गेट',
    ta: 'கேட்',
    bn: 'গেট',
    category: 'facility',
  },
  {
    en: 'baggage claim',
    hi: 'बैगेज क्लेम',
    mr: 'बॅगेज क्लेम',
    ta: 'உடைமைகள் பெறும் இடம்',
    bn: 'লাগেজ বেল্ট',
    category: 'facility',
  },
  {
    en: 'baggage claim belt',
    hi: 'बैगेज क्लेम बेल्ट',
    mr: 'बॅगेज क्लेम बेल्ट',
    ta: 'உடைமை பெல்ட்',
    bn: 'লাগেজ বেল্টটি',
    category: 'facility',
  },
  {
    en: 'baggage belt',
    hi: 'बैगेज बेल्ट',
    mr: 'बॅगेज बेल्ट',
    ta: 'உடைமை பெல்ட்',
    bn: 'লাগেজ বেল্ট',
    category: 'facility',
  },
  {
    en: 'belt 1',
    hi: 'बेल्ट 1',
    mr: 'बेल्ट 1',
    ta: 'பெல்ட் 1',
    bn: '১ নম্বর বেল্ট',
    category: 'facility',
  },
  {
    en: 'belt 3',
    hi: 'बेल्ट 3',
    mr: 'बेल्ट 3',
    ta: 'பெல்ட் 3',
    bn: '৩ নম্বর বেল্ট',
    category: 'facility',
  },
  {
    en: 'belt 4',
    hi: 'बेल्ट 4',
    mr: 'बेल्ट 4',
    ta: 'பெல்ட் 4',
    bn: '৪ নম্বর বেল্ট',
    category: 'facility',
  },
  {
    en: 'ground floor',
    hi: 'भूतल (ग्राउंड फ्लोर)',
    mr: 'तळमजला',
    ta: 'தரை தளம்',
    bn: 'নিচতলা',
    category: 'facility',
  },
  {
    en: 'level 1',
    hi: 'लेवल 1',
    mr: 'लेव्हल 1',
    ta: 'தளம் 1',
    bn: 'লেভেল ১',
    category: 'facility',
  },
  {
    en: 'level 2',
    hi: 'लेवल 2',
    mr: 'लेव्हल 2',
    ta: 'தளம் 2',
    bn: 'লেভেল ২',
    category: 'facility',
  },
  {
    en: 'security check',
    hi: 'सुरक्षा जांच',
    mr: 'सुरक्षा तपासणी',
    ta: 'பாதுகாப்பு சோதனை',
    bn: 'নিরাপত্তা তল্লাশি',
    category: 'service',
  },
  {
    en: 'customs',
    hi: 'सीमा शुल्क',
    mr: 'सीमा शुल्क',
    ta: 'சுங்கச் சோதனை',
    bn: 'শুল্ক বিভাগ',
    category: 'service',
  },
  {
    en: 'restroom',
    hi: 'शौचालय',
    mr: 'शौचालय',
    ta: 'கழிப்பறை',
    bn: 'শৌচাগার',
    category: 'facility',
  },
  {
    en: 'washroom',
    hi: 'वॉशरूम',
    mr: 'वॉशरुम',
    ta: 'கழிப்பறை',
    bn: 'ওয়াশরুম',
    category: 'facility',
  },
  {
    en: 'drinking water',
    hi: 'पीने का पानी',
    mr: 'पिण्याचे पाणी',
    ta: 'குடிநீர்',
    bn: 'খাবার জল',
    category: 'facility',
  },
  {
    en: 'water',
    hi: 'पानी',
    mr: 'पाणी',
    ta: 'தண்ணீர்',
    bn: 'জল',
    category: 'facility',
  },
  {
    en: 'elevator',
    hi: 'लिफ्ट',
    mr: 'लिफ्ट',
    ta: 'மின்தூக்கி',
    bn: 'লিফট',
    category: 'facility',
  },
  {
    en: 'escalator',
    hi: 'एस्केलेटर',
    mr: 'एस्केलेटर',
    ta: 'நகரும் படிகள்',
    bn: 'এসকেলেটর',
    category: 'facility',
  },
  {
    en: 'prepaid taxi',
    hi: 'प्रीपेड टैक्सी',
    mr: 'प्रिपेड टॅक्सी',
    ta: 'முன்பணம் செலுத்திய டாக்சி',
    bn: 'প্রিপেইড ট্যাক্সি',
    category: 'service',
  },
  {
    en: 'taxi',
    hi: 'टैक्सी',
    mr: 'टॅक्सी',
    ta: 'டாக்சி',
    bn: 'ট্যাক্সি',
    category: 'service',
  },
  {
    en: 'app cabs',
    hi: 'ऐप कैब',
    mr: 'अ‍ॅप कॅब',
    ta: 'ஆப் கேப்கள்',
    bn: 'অ্যাপ ক্যাব',
    category: 'service',
  },
  {
    en: 'pillar 6',
    hi: 'पिलर 6',
    mr: 'पिलर 6',
    ta: 'பில்லர் 6',
    bn: 'পিলার ৬',
    category: 'facility',
  },
  {
    en: 'trolley',
    hi: 'ट्रॉली',
    mr: 'ट्रॉली',
    ta: 'டிராலி',
    bn: 'ট্রলি',
    category: 'service',
  },
  {
    en: 'luggage trolley',
    hi: 'सामान ट्रॉली',
    mr: 'सामान ट्रॉली',
    ta: 'உடைமை டிராலி',
    bn: 'লাগেজ ট্রলি',
    category: 'service',
  },
  {
    en: 'wheelchair assistance',
    hi: 'व्हीलचेयर सहायता',
    mr: 'व्हीलचेअर मदत',
    ta: 'சக்கர நாற்காலி உதவி',
    bn: 'হুইলচেয়ার সহায়তা',
    category: 'service',
  },
  {
    en: 'wheelchair',
    hi: 'व्हीलचेयर',
    mr: 'व्हीलचेअर',
    ta: 'சக்கர நாற்காலி',
    bn: 'হুইলচেয়ার',
    category: 'service',
  },
  {
    en: 'lost luggage',
    hi: 'खोया हुआ सामान',
    mr: 'हरवलेले सामान',
    ta: 'தொலைந்த உடைமைகள்',
    bn: 'হারানো লাগেজ',
    category: 'service',
  },
  {
    en: 'lost property',
    hi: 'खोया हुआ सामान',
    mr: 'हरवलेले सामान',
    ta: 'தொலைந்த உடைமைகள்',
    bn: 'হারানো মালামাল',
    category: 'service',
  },
  {
    en: 'help desk',
    hi: 'सहायता केंद्र',
    mr: 'मदत केंद्र',
    ta: 'உதவி மையம்',
    bn: 'সহায়তা কেন্দ্র',
    category: 'service',
  },
  {
    en: 'waiting area',
    hi: 'प्रतीक्षा क्षेत्र',
    mr: 'प्रतीक्षा क्षेत्र',
    ta: 'காத்திருப்பு பகுதி',
    bn: 'অপেক্ষাগার',
    category: 'facility',
  },
  {
    en: 'exit',
    hi: 'निकास',
    mr: 'बाहेर पडण्याचा मार्ग',
    ta: 'வெளியேறும் வழி',
    bn: 'প্রস্থান',
    category: 'direction',
  },
  {
    en: 'arrivals exit',
    hi: 'आगमन निकास',
    mr: 'आगमन निर्गमन',
    ta: 'வருகை வெளியேறும் வழி',
    bn: 'আগমনের প্রস্থান',
    category: 'direction',
  },

  // Travel Items & Flight Concepts
  {
    en: 'flight',
    hi: 'उड़ान',
    mr: 'विमान',
    ta: 'விமானம்',
    bn: 'ফ্লাইট',
    category: 'travel',
  },
  {
    en: 'ticket',
    hi: 'टिकट',
    mr: 'तिकीट',
    ta: 'டிக்கெட்',
    bn: 'টিকিট',
    category: 'travel',
  },
  {
    en: 'boarding pass',
    hi: 'बोर्डिंग पास',
    mr: 'बोर्डिंग पास',
    ta: 'போர்டிங் பாஸ்',
    bn: 'বোর্ডিং পাস',
    category: 'travel',
  },
  {
    en: 'passport',
    hi: 'पासपोर्ट',
    mr: 'पासपोर्ट',
    ta: 'கடவுச்சீட்டு',
    bn: 'পাসপোর্ট',
    category: 'travel',
  },
  {
    en: 'photo id',
    hi: 'फोटो पहचान पत्र',
    mr: 'फोटो ओळखपत्र',
    ta: 'அடையாள அட்டை',
    bn: 'ছবিযুক্ত পরিচয়পত্র',
    category: 'travel',
  },
  {
    en: 'document',
    hi: 'दस्तावेज़',
    mr: 'कागदपत्र',
    ta: 'ஆவணம்',
    bn: 'নথি',
    category: 'travel',
  },
  {
    en: 'document verification',
    hi: 'दस्तावेज़ सत्यापन',
    mr: 'कागदपत्र पडताळणी',
    ta: 'ஆவண சரிபார்ப்பு',
    bn: 'নথি যাচাই',
    category: 'service',
  },
  {
    en: 'luggage',
    hi: 'सामान',
    mr: 'सामान',
    ta: 'உடைமைகள்',
    bn: 'মালামাল',
    category: 'travel',
  },
  {
    en: 'baggage',
    hi: 'बैगेज',
    mr: 'बॅगेज',
    ta: 'உடைமைகள்',
    bn: 'ব্যাগেজ',
    category: 'travel',
  },
  {
    en: 'heavy bag',
    hi: 'भारी बैग',
    mr: 'जड बॅग',
    ta: 'கனமான பை',
    bn: 'ভারী ব্যাগ',
    category: 'travel',
  },
  {
    en: 'bag',
    hi: 'बैग',
    mr: 'बॅग',
    ta: 'பை',
    bn: 'ব্যাগ',
    category: 'travel',
  },
  {
    en: 'baggage tag',
    hi: 'बैगेज टैग',
    mr: 'बॅगेज टॅग',
    ta: 'பேக்கேஜ் குறிச்சொல்',
    bn: 'ব্যাগেজ ট্যাগ',
    category: 'travel',
  },
  {
    en: 'flight delay',
    hi: 'उड़ान में देरी',
    mr: 'विमानाला उशीर',
    ta: 'விமான தாமதம்',
    bn: 'ফ্লাইট বিলম্ব',
    category: 'travel',
  },
  {
    en: 'delayed',
    hi: 'देरी',
    mr: 'उशीर',
    ta: 'தாமதம்',
    bn: 'বিলম্বিত',
    category: 'travel',
  },
  {
    en: 'cancelled',
    hi: 'रद्द',
    mr: 'रद्द',
    ta: 'ரத்து',
    bn: 'বাতিল',
    category: 'travel',
  },
  {
    en: 'boarding now',
    hi: 'बोर्डिंग शुरू है',
    mr: 'बोर्डिंग सुरू आहे',
    ta: 'இப்போது ஏறுகிறது',
    bn: 'এখন বোর্ডিং চলছে',
    category: 'travel',
  },
  {
    en: 'arrivals',
    hi: 'आगमन',
    mr: 'आगमन',
    ta: 'வருகை',
    bn: 'আগমন',
    category: 'travel',
  },
  {
    en: 'departures',
    hi: 'प्रस्थान',
    mr: 'निर्गमन',
    ta: 'புறப்பாடு',
    bn: 'প্রস্থান',
    category: 'travel',
  },
  {
    en: 'passenger',
    hi: 'यात्री',
    mr: 'प्रवासी',
    ta: 'பயணி',
    bn: 'যাত্রী',
    category: 'travel',
  },
  {
    en: 'transfer passengers',
    hi: 'ट्रांसफर यात्री',
    mr: 'हस्तांतरण प्रवासी',
    ta: 'இணைப்பு பயணிகள்',
    bn: 'ট্রান্সফার যাত্রী',
    category: 'travel',
  },
  {
    en: 'medical assistance',
    hi: 'चिकित्सकीय सहायता',
    mr: 'वैद्यकीय मदत',
    ta: 'மருத்துவ உதவி',
    bn: 'চিকিৎসা সহায়তা',
    category: 'service',
  },

  // Courtesies & Queries
  {
    en: 'where is',
    hi: 'कहाँ है',
    mr: 'कुठे आहे',
    ta: 'எங்கே உள்ளது',
    bn: 'কোথায়',
    category: 'question',
  },
  {
    en: 'where',
    hi: 'कहाँ',
    mr: 'कुठे',
    ta: 'எங்கே',
    bn: 'কোথায়',
    category: 'question',
  },
  {
    en: 'please',
    hi: 'कृपया',
    mr: 'कृपया',
    ta: 'தயவுசெய்து',
    bn: 'দয়া করে',
    category: 'courtesy',
  },
  {
    en: 'thank you',
    hi: 'धन्यवाद',
    mr: 'धन्यवाद',
    ta: 'நன்றி',
    bn: 'ধন্যবাদ',
    category: 'courtesy',
  },
  {
    en: 'namaste',
    hi: 'नमस्ते',
    mr: 'नमस्ते',
    ta: 'வணக்கம்',
    bn: 'নমস্কার',
    category: 'courtesy',
  },
  {
    en: 'hello',
    hi: 'नमस्ते',
    mr: 'नमस्कार',
    ta: 'வணக்கம்',
    bn: 'নমস্কার',
    category: 'courtesy',
  },
  {
    en: 'help',
    hi: 'मदद',
    mr: 'मदत',
    ta: 'உதவி',
    bn: 'সাহায্য',
    category: 'courtesy',
  },
  {
    en: 'follow me',
    hi: 'मेरे पीछे आएं',
    mr: 'माझ्या मागे या',
    ta: 'என்னை பின்தொடரவும்',
    bn: 'আমার সাথে আসুন',
    category: 'direction',
  },
  {
    en: 'straight ahead',
    hi: 'सीधा आगे',
    mr: 'सरळ पुढे',
    ta: 'நேராக',
    bn: 'সোজা এগিয়ে',
    category: 'direction',
  },
  {
    en: 'on the right',
    hi: 'दाईं ओर',
    mr: 'उजव्या बाजूला',
    ta: 'வலதுபுறத்தில்',
    bn: 'ডানদিকে',
    category: 'direction',
  },
  {
    en: 'on the left',
    hi: 'बाईं ओर',
    mr: 'डाव्या बाजूला',
    ta: 'இடதுபுறத்தில்',
    bn: 'বাঁদিকে',
    category: 'direction',
  },
  {
    en: 'wait here',
    hi: 'यहाँ प्रतीक्षा करें',
    mr: 'येथे थांबा',
    ta: 'இங்கே காத்திருக்கவும்',
    bn: 'এখানে অপেক্ষা করুন',
    category: 'action',
  },
  {
    en: 'have a seat',
    hi: 'कृपया बैठें',
    mr: 'कृपया बसा',
    ta: 'தயவுசெய்து அமரவும்',
    bn: 'দয়া করে বসুন',
    category: 'action',
  },
  {
    en: 'yes',
    hi: 'हाँ',
    mr: 'होय',
    ta: 'ஆம்',
    bn: 'হ্যাঁ',
    category: 'courtesy',
  },
  {
    en: 'no',
    hi: 'नहीं',
    mr: 'नाही',
    ta: 'இல்லை',
    bn: 'না',
    category: 'courtesy',
  },
];

/**
 * Normalizes text for reliable multilingual comparisons.
 * Normalizes Unicode (NFC), strips zero-width chars and punctuation.
 */
export function normalizeAirportText(str: string): string {
  if (!str) return '';
  return str
    .normalize('NFC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()।?]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Looks up a term or phrase in the airport domain lexicon.
 */
export function lookupLexicon(
  text: string,
  sourceLang: SupportedLanguageCode,
  targetLang: SupportedLanguageCode
): string | null {
  const normInput = normalizeAirportText(text);
  if (!normInput) return null;

  for (const entry of AIRPORT_LEXICON) {
    const src = normalizeAirportText(entry[sourceLang]);
    if (src && src === normInput) {
      return entry[targetLang];
    }
  }

  return null;
}
