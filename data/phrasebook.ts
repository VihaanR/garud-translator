import type { SupportedLanguageCode } from './languages';

export type PhraseCategory =
  | 'baggage'
  | 'directions'
  | 'arrivals_departures'
  | 'taxi_pickup'
  | 'wheelchair'
  | 'lost_property'
  | 'queues'
  | 'general';

export interface PhraseCategoryInfo {
  id: PhraseCategory;
  titleKey: string;
  defaultTitle: string;
}

export const PHRASE_CATEGORIES: PhraseCategoryInfo[] = [
  { id: 'baggage', titleKey: 'translate.categories.baggage', defaultTitle: 'Baggage Assistance' },
  { id: 'directions', titleKey: 'translate.categories.directions', defaultTitle: 'Directions & Gates' },
  { id: 'arrivals_departures', titleKey: 'translate.categories.arrivals_departures', defaultTitle: 'Arrivals & Departures' },
  { id: 'taxi_pickup', titleKey: 'translate.categories.taxi_pickup', defaultTitle: 'Taxi & Pickup' },
  { id: 'wheelchair', titleKey: 'translate.categories.wheelchair', defaultTitle: 'Wheelchair Assistance' },
  { id: 'lost_property', titleKey: 'translate.categories.lost_property', defaultTitle: 'Lost Property' },
  { id: 'queues', titleKey: 'translate.categories.queues', defaultTitle: 'Waiting & Queues' },
  { id: 'general', titleKey: 'translate.categories.general', defaultTitle: 'General Help' },
];

export interface PhraseItem {
  id: string;
  category: PhraseCategory;
  translations: Record<SupportedLanguageCode, string>;
}

export const AIRPORT_PHRASES: PhraseItem[] = [
  // Baggage Assistance
  {
    id: 'bag_1',
    category: 'baggage',
    translations: {
      en: 'Where is your baggage claim belt?',
      hi: 'आपका बैगेज क्लेम बेल्ट कहाँ है?',
      mr: 'तुमचा बॅगेज क्लेम बेल्ट कुठे आहे?',
      ta: 'உங்கள் உடைமை பெல்ட் எங்கே உள்ளது?',
      bn: 'আপনার লাগেজ বেল্টটি কোথায়?',
    },
  },
  {
    id: 'bag_2',
    category: 'baggage',
    translations: {
      en: 'Please place your heavy bag on the trolley.',
      hi: 'कृपया अपना भारी बैग ट्रॉली पर रखें।',
      mr: 'कृपया तुमची जड बॅग ट्रॉलीवर ठेवा.',
      ta: 'தயவுசெய்து உங்கள் கனமான பையை டிராலியில் வைக்கவும்.',
      bn: 'দয়া করে আপনার ভারী ব্যাগটি ট্রলিতে রাখুন।',
    },
  },
  {
    id: 'bag_3',
    category: 'baggage',
    translations: {
      en: 'Your luggage is on Belt number 4.',
      hi: 'आपका सामान बेल्ट नंबर 4 पर है।',
      mr: 'तुमचे सामान बेल्ट क्रमांक 4 वर आहे.',
      ta: 'உங்கள் உடைமைகள் பெல்ட் எண் 4 இல் உள்ளன.',
      bn: 'আপনার মালামাল ৪ নম্বর বেল্টে আছে।',
    },
  },
  {
    id: 'bag_4',
    category: 'baggage',
    translations: {
      en: 'Please check your baggage tag before leaving.',
      hi: 'बाहर जाने से पहले कृपया अपना बैगेज टैग चेक कर लें।',
      mr: 'बाहेर पडण्यापूर्वी कृपया आपला बॅगेज टॅग तपासा.',
      ta: 'வெளியேறும் முன் உங்கள் பேக்கேஜ் குறிச்சொல்லைச் சரிபார்க்கவும்.',
      bn: 'বের হওয়ার আগে দয়া করে আপনার ব্যাগেজ ট্যাগ দেখে নিন।',
    },
  },

  // Terminal & Gate Directions
  {
    id: 'dir_1',
    category: 'directions',
    translations: {
      en: 'Transfer passengers, please proceed to Level 2.',
      hi: 'ट्रांसफर यात्री कृपया लेवल 2 की ओर जाएं।',
      mr: 'हस्तांतरण प्रवाशांनी कृपया लेव्हल 2 कडे जावे.',
      ta: 'இணைப்பு பயணிகள் தயவுசெய்து தளம் 2க்கு செல்லவும்.',
      bn: 'ট্রান্সফার যাত্রীরা দয়া করে লেভেল ২-এ যান।',
    },
  },
  {
    id: 'dir_2',
    category: 'directions',
    translations: {
      en: 'Gate 42 is straight ahead on the right.',
      hi: 'गेट 42 सीधा आगे दाईं ओर है।',
      mr: 'गेट 42 सरळ पुढे उजव्या बाजूला आहे.',
      ta: 'கேட் 42 நேராக வலதுபுறத்தில் உள்ளது.',
      bn: 'গেট ৪২ সোজা গিয়ে ডানদিকে।',
    },
  },
  {
    id: 'dir_3',
    category: 'directions',
    translations: {
      en: 'Security check is just around the corner.',
      hi: 'सुरक्षा जांच बस सामने कोने पर है।',
      mr: 'सुरक्षा तपासणी समोरच वळणावर आहे.',
      ta: 'பாதுகாப்பு சோதனை முன்னால் உள்ளது.',
      bn: 'নিরাপত্তা তল্লাশি ঠিক সামনেই।',
    },
  },
  {
    id: 'dir_4',
    category: 'directions',
    translations: {
      en: 'Elevators and escalators are available on your left.',
      hi: 'लिफ्ट और एस्केलेटर आपकी बाईं ओर उपलब्ध हैं।',
      mr: 'लिफ्ट आणि एस्केलेटर तुमच्या डाव्या बाजूला आहेत.',
      ta: 'மின்தூக்கி மற்றும் நகரும் படிகள் உங்கள் இடதுபுறத்தில் உள்ளன.',
      bn: 'লিফট ও এসকেলেটর আপনার বাঁদিকে রয়েছে।',
    },
  },

  // Arrivals & Departures
  {
    id: 'arr_1',
    category: 'arrivals_departures',
    translations: {
      en: 'Flight 6E2134 is now boarding at Gate 42.',
      hi: 'उड़ान 6E2134 की बोर्डिंग अब गेट 42 पर हो रही है।',
      mr: 'विमान 6E2134 चे बोर्डिंग आता गेट 42 वर सुरू आहे.',
      ta: 'விமானம் 6E2134 இப்போது கேட் 42 இல் ஏறுகிறது.',
      bn: 'ফ্লাইট 6E2134 এখন গেট ৪২-এ বোর্ডিং শুরু হয়েছে।',
    },
  },
  {
    id: 'arr_2',
    category: 'arrivals_departures',
    translations: {
      en: 'Arrivals exit is on the ground floor.',
      hi: 'आगमन निकास भूतल (ग्राउंड फ्लोर) पर है।',
      mr: 'आगमन निर्गमन तळमजल्यावर आहे.',
      ta: 'வருகை வெளியேறும் வழி தரை தளத்தில் உள்ளது.',
      bn: 'আগমনের প্রস্থান নিচতলায় রয়েছে।',
    },
  },
  {
    id: 'arr_3',
    category: 'arrivals_departures',
    translations: {
      en: 'The flight has been delayed by 90 minutes.',
      hi: 'उड़ान में 90 मिनट की देरी हुई है।',
      mr: 'विमानाला 90 मिनिटे उशीर झाला आहे.',
      ta: 'விமானம் 90 நிமிடங்கள் தாமதமாகியுள்ளது.',
      bn: 'ফ্লাইটটি ৯০ মিনিট বিলম্বিত হয়েছে।',
    },
  },

  // Taxi & Pickup
  {
    id: 'taxi_1',
    category: 'taxi_pickup',
    translations: {
      en: 'Prepaid taxi counter is outside Pillar 6.',
      hi: 'प्रीपेड टैक्सी काउंटर पिलर 6 के बाहर है।',
      mr: 'प्रिपेड टॅक्सी काउंटर पिलर 6 च्या बाहेर आहे.',
      ta: 'முன்பணம் செலுத்திய டாக்சி கவுண்டர் பில்லர் 6 வெளியே உள்ளது.',
      bn: 'প্রিপেইড ট্যাক্সি কাউন্টার পিলার ৬-এর বাইরে।',
    },
  },
  {
    id: 'taxi_2',
    category: 'taxi_pickup',
    translations: {
      en: 'App cabs (Uber/Ola) pick up from Multi-Level Parking Level 2.',
      hi: 'ऐप कैब (Uber/Ola) मल्टी-लेवल पार्किंग लेवल 2 से मिलती हैं।',
      mr: 'अ‍ॅप कॅब (Uber/Ola) मल्टि-लेव्हल पार्किंग लेव्हल 2 वरून मिळतात.',
      ta: 'ஆப் டாக்சிகள் பல அடுக்கு பார்க்கிங் தளம் 2 இல் வருகின்றன.',
      bn: 'অ্যাপ ক্যাব মাল্টি-লেভেল পার্কিং লেভেল ২ থেকে পাবেন।',
    },
  },
  {
    id: 'taxi_3',
    category: 'taxi_pickup',
    translations: {
      en: 'Would you like to share a cab with passengers from your flight?',
      hi: 'क्या आप अपनी फ्लाइट के यात्रियों के साथ कैब साझा करना चाहेंगे?',
      mr: 'तुम्ही तुमच्या विमानातील प्रवाशांसोबत कॅब शेअर करू इच्छिता का?',
      ta: 'உங்கள் விமானப் பயணிகளுடன் டாக்சியைப் பகிர்ந்து கொள்ள விரும்புகிறீர்களா?',
      bn: 'আপনি কি আপনার ফ্লাইটের সহযাত্রীদের সাথে ক্যাব শেয়ার করতে চান?',
    },
  },

  // Wheelchair Assistance
  {
    id: 'wheel_1',
    category: 'wheelchair',
    translations: {
      en: 'Wheelchair assistance has been requested. Please have a seat.',
      hi: 'व्हीलचेयर सहायता का अनुरोध किया गया है। कृपया बैठें।',
      mr: 'व्हीलचेअर मदतीची विनंती केली आहे. कृपया बसा.',
      ta: 'சக்கர நாற்காலி உதவி கோரப்பட்டுள்ளது. தயவுசெய்து அமரவும்.',
      bn: 'হুইলচেয়ার সহায়তার অনুরোধ করা হয়েছে। দয়া করে বসুন।',
    },
  },
  {
    id: 'wheel_2',
    category: 'wheelchair',
    translations: {
      en: 'I will assist you all the way to your aircraft seat.',
      hi: 'मैं आपको विमान की सीट तक ले जाने में मदद करूँगा।',
      mr: 'मी तुम्हाला विमानाच्या जागेपर्यंत मदत करेन.',
      ta: 'உங்கள் விமான இருக்கை வரை நான் உங்களுக்கு உதவுவேன்.',
      bn: 'আমি আপনাকে বিমানের আসন পর্যন্ত সাহায্য করব।',
    },
  },

  // Lost Property
  {
    id: 'lost_1',
    category: 'lost_property',
    translations: {
      en: 'Lost luggage service desk is located next to Belt 1.',
      hi: 'खोया हुआ सामान डेस्क बेल्ट 1 के पास स्थित है।',
      mr: 'हरवलेले सामान डेस्क बेल्ट 1 च्या बाजूला आहे.',
      ta: 'தொலைந்த உடைமைகள் உதவி மையம் பெல்ட் 1 அருகில் உள்ளது.',
      bn: 'হারানো লাগেজ ডেস্ক বেল্ট ১-এর পাশে অবস্থিত।',
    },
  },
  {
    id: 'lost_2',
    category: 'lost_property',
    translations: {
      en: 'Please keep your boarding pass and baggage slip ready.',
      hi: 'कृपया अपना बोर्डिंग पास और सामान की रसीद तैयार रखें।',
      mr: 'कृपया आपला बोर्डिंग पास आणि बॅगेज पावती तयार ठेवा.',
      ta: 'உங்கள் போர்டிங் பாஸ் மற்றும் பேக்கேஜ் ரசீதை தயாராக வைத்திருக்கவும்.',
      bn: 'দয়া করে আপনার বোর্ডিং পাস এবং লাগেজ স্লিপ প্রস্তুত রাখুন।',
    },
  },

  // Waiting & Queues
  {
    id: 'queue_1',
    category: 'queues',
    translations: {
      en: 'Please wait in this line for document verification.',
      hi: 'दस्तावेज़ सत्यापन के लिए कृपया इस कतार में प्रतीक्षा करें।',
      mr: 'कागदपत्र पडताळणीसाठी कृपया या रांगेत थांबा.',
      ta: 'ஆவண சரிபார்ப்புக்கு தயவுசெய்து இந்த வரிசையில் காத்திருக்கவும்.',
      bn: 'নথি যাচাইয়ের জন্য দয়া করে এই লাইনে অপেক্ষা করুন।',
    },
  },
  {
    id: 'queue_2',
    category: 'queues',
    translations: {
      en: 'Please keep your boarding pass and photo ID in hand.',
      hi: 'कृपया अपना बोर्डिंग पास और फोटो पहचान पत्र हाथ में रखें।',
      mr: 'कृपया आपला बोर्डिंग पास आणि फोटो ओळखपत्र हातात ठेवा.',
      ta: 'உங்கள் போர்டிங் பாஸ் மற்றும் அடையாள அட்டையை கையில் வைத்திருக்கவும்.',
      bn: 'দয়া করে বোর্ডিং পাস এবং ছবিযুক্ত পরিচয়পত্র হাতে রাখুন।',
    },
  },

  // General Passenger Help
  {
    id: 'gen_1',
    category: 'general',
    translations: {
      en: 'Namaste! How may I assist you today?',
      hi: 'नमस्ते! मैं आज आपकी क्या सहायता कर सकता हूँ?',
      mr: 'नमस्ते! मी आज आपल्याला कशी मदत करू शकतो?',
      ta: 'வணக்கம்! இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?',
      bn: 'নমস্কার! আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
    },
  },
  {
    id: 'gen_2',
    category: 'general',
    translations: {
      en: 'Please follow me, I will guide you.',
      hi: 'कृपया मेरे पीछे आएं, मैं आपका मार्गदर्शन करूँगा।',
      mr: 'कृपया माझ्या मागे या, मी तुम्हाला मार्गदर्शन करतो.',
      ta: 'தயவுசெய்து என்னை பின்தொடரவும், நான் வழிகாட்டுகிறேன்.',
      bn: 'দয়া করে আমার সাথে আসুন, আমি পথ দেখিয়ে দিচ্ছি।',
    },
  },
  {
    id: 'gen_3',
    category: 'general',
    translations: {
      en: 'Do you need medical assistance or water?',
      hi: 'क्या आपको चिकित्सकीय सहायता या पानी की आवश्यकता है?',
      mr: 'तुम्हाला वैद्यकीय मदत किंवा पाणी हवे आहे का?',
      ta: 'உங்களுக்கு மருத்துவ உதவி அல்லது தண்ணீர் தேவையா?',
      bn: 'আপনার কি কোনো চিকিৎসা সহায়তা বা জলের প্রয়োজন?',
    },
  },
  // Demo Signs and Extended Passenger Assistance
  {
    id: 'demo_sign_1',
    category: 'directions',
    translations: {
      en: 'Transfer passengers proceed to Level 2',
      hi: 'ट्रांसफर यात्री कृपया लेवल 2 की ओर जाएं',
      mr: 'हस्तांतरण प्रवाशांनी कृपया लेव्हल 2 कडे जावे',
      ta: 'இணைப்பு பயணிகள் தயவுசெய்து தளம் 2க்கு செல்லவும்',
      bn: 'ট্রান্সফার যাত্রীরা দয়া করে লেভেল ২-এ যান',
    },
  },
  {
    id: 'demo_sign_2',
    category: 'baggage',
    translations: {
      en: 'Baggage claim belts 1 to 6 ground floor',
      hi: 'बैगेज क्लेम बेल्ट 1 से 6 भूतल (ग्राउंड फ्लोर) पर हैं',
      mr: 'बॅगेज क्लेम बेल्ट 1 ते 6 तळमजल्यावर आहेत',
      ta: 'உடைமைகள் பெறும் பெல்ட்கள் 1 முதல் 6 வரை தரை தளத்தில் உள்ளன',
      bn: 'লাগেজ বেল্ট ১ থেকে ৬ নিচতলায় রয়েছে',
    },
  },
  {
    id: 'demo_sign_3',
    category: 'general',
    translations: {
      en: 'Security check: Remove laptops and liquids from bag',
      hi: 'सुरक्षा जांच: बैग से लैपटॉप और तरल पदार्थ निकालें',
      mr: 'सुरक्षा तपासणी: बॅगमधून लॅपटॉप आणि द्रवपदार्थ बाहेर काढा',
      ta: 'பாதுகாப்பு சோதனை: மடிக்கணினிகள் மற்றும் திரவங்களை பையிலிருந்து எடுக்கவும்',
      bn: 'নিরাপত্তা তল্লাশি: ব্যাগ থেকে ল্যাপটপ এবং তরল পদার্থ বের করুন',
    },
  },
  {
    id: 'demo_sign_4',
    category: 'arrivals_departures',
    translations: {
      en: 'Gate 42 IndiGo 6E2134 boarding now',
      hi: 'गेट 42 इंडिगो 6E2134 की बोर्डिंग अब शुरू है',
      mr: 'गेट 42 इंडिगो 6E2134 चे बोर्डिंग सुरू आहे',
      ta: 'கேட் 42 இண்டிகோ 6E2134 இப்போது ஏறுகிறது',
      bn: 'গেট ৪২ ইন্ডিগো 6E2134 এখন বোর্ডিং চলছে',
    },
  },
  {
    id: 'demo_sign_5',
    category: 'taxi_pickup',
    translations: {
      en: 'Prepaid taxi and app cabs pickup at Pillar 6',
      hi: 'प्रीपेड टैक्सी और ऐप कैब पिलर 6 से मिलती हैं',
      mr: 'प्रिपेड टॅक्सी आणि अ‍ॅप कॅब पिलर 6 वर मिळतील',
      ta: 'முன்பணம் செலுத்திய டாக்சி மற்றும் ஆப் கேப்கள் பில்லர் 6 இல் கிடைக்கின்றன',
      bn: 'প্রিপেইড ট্যাক্সি এবং অ্যাপ ক্যাব পিলার ৬-এ পাওয়া যাবে',
    },
  },
  {
    id: 'demo_sign_hi_1',
    category: 'directions',
    translations: {
      en: 'Please show me the way to Terminal 1, I will miss my flight',
      hi: 'कृपया मुझे टर्मिनल 1 का रास्ता बताएं, मेरी फ्लाइट छूट जाएगी',
      mr: 'कृपया मला टर्मिनल 1 चा रस्ता दाखवा, माझे विमान चुकेल',
      ta: 'தயவுசெய்து முனையம் 1க்கு வழியைக் காட்டுங்கள், எனது விமானம் தவறிவிடும்',
      bn: 'দয়া করে আমাকে টার্মিনাল ১-এর পথ দেখান, আমার ফ্লাইট মিস হয়ে যাবে',
    },
  },
  {
    id: 'demo_sign_hi_2',
    category: 'baggage',
    translations: {
      en: 'My bag is very heavy, can I get a trolley for luggage?',
      hi: 'मेरा बैग बहुत भारी है, क्या मुझे सामान के लिए ट्रॉली मिल सकती है?',
      mr: 'माझी बॅग खूप जड आहे, मला सामानासाठी ट्रॉली मिळू शकेल का?',
      ta: 'என் பை மிகவும் கனமாக உள்ளது, உடைமைகளுக்கு டிராலி கிடைக்குமா?',
      bn: 'আমার ব্যাগ খুব ভারী, আমি কি লাগেজ ট্রলি পেতে পারি?',
    },
  },
  {
    id: 'demo_sign_hi_3',
    category: 'lost_property',
    translations: {
      en: 'My luggage did not arrive on belt number 3, where is the help desk?',
      hi: 'मेरा सामान बेल्ट नंबर 3 पर नहीं आया, सहायता केंद्र कहाँ है?',
      mr: 'माझे सामान बेल्ट क्रमांक 3 वर आले नाही, मदत केंद्र कुठे आहे?',
      ta: 'பெல்ட் எண் 3ல் என் உடைமைகள் வரவில்லை, உதவி மையம் எங்கே உள்ளது?',
      bn: 'আমার লাগেজ ৩ নম্বর বেল্টে আসেনি, সহায়তা কেন্দ্রটি কোথায়?',
    },
  },
];
