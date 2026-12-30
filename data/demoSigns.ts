export interface DemoSign {
  id: string;
  label: string;
  text: string;
  category: string;
}

export const DEMO_SIGNS: DemoSign[] = [
  {
    id: 'sign_1',
    label: 'Transfer Passengers (English)',
    text: 'TRANSFER PASSENGERS PROCEED TO LEVEL 2',
    category: 'Directions',
  },
  {
    id: 'sign_2',
    label: 'Baggage Claim Belts (English)',
    text: 'BAGGAGE CLAIM BELTS 1 TO 6 GROUND FLOOR',
    category: 'Baggage',
  },
  {
    id: 'sign_3',
    label: 'Security Screening (English)',
    text: 'SECURITY CHECK: REMOVE LAPTOPS AND LIQUIDS FROM BAG',
    category: 'Security',
  },
  {
    id: 'sign_4',
    label: 'Boarding Gate (English)',
    text: 'GATE 42 INDIGO 6E2134 BOARDING NOW',
    category: 'Boarding',
  },
  {
    id: 'sign_5',
    label: 'Taxi Pickup (English)',
    text: 'PREPAID TAXI AND APP CABS PICKUP AT PILLAR 6',
    category: 'Transport',
  },
  {
    id: 'sign_hi_1',
    label: 'Hindi: Passenger Assistance Request',
    text: 'कृपया मुझे टर्मिनल 1 का रास्ता बताएं, मेरी फ्लाइट छूट जाएगी',
    category: 'Hindi Speech',
  },
  {
    id: 'sign_hi_2',
    label: 'Hindi: Heavy Luggage Trolley',
    text: 'मेरा बैग बहुत भारी है, क्या मुझे सामान के लिए ट्रॉली मिल सकती है?',
    category: 'Hindi Speech',
  },
  {
    id: 'sign_hi_3',
    label: 'Hindi: Lost Luggage Inquiry',
    text: 'मेरा सामान बेल्ट नंबर 3 पर नहीं आया, सहायता केंद्र कहाँ है?',
    category: 'Hindi Speech',
  },
];
