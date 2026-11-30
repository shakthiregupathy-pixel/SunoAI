export interface AssistantLang {
  code: string;
  bcp47: string;
  native: string;
  label: string;
  greeting: string;
  listening: string;
  processing: string;
  error: string;
  fallback: string;
}

export const LANGUAGES: AssistantLang[] = [
  {
    code: 'en',
    bcp47: 'en-IN',
    native: 'English',
    label: 'English',
    greeting: "Hello! I'm SUNO. Tell me what government support you're looking for.",
    listening: "I'm listening…",
    processing: "Let me find the right schemes for you.",
    error: "I couldn't hear you clearly. Please try again.",
    fallback: "I'm here to help. You can ask about scholarships, pensions, housing, healthcare, farming schemes and more — in your own words.",
  },
  {
    code: 'hi',
    bcp47: 'hi-IN',
    native: 'हिन्दी',
    label: 'Hindi',
    greeting: 'नमस्ते! मैं SUNO हूँ। बताइए, आपको किस तरह की सरकारी सहायता चाहिए?',
    listening: 'मैं सुन रहा हूँ…',
    processing: 'मुझे आपके लिए सही योजनाएँ खोजने दें।',
    error: 'मैं आपकी बात साफ़ सुन नहीं पाया। कृपया दोबारा कोशिश करें।',
    fallback: 'मैं आपकी मदद के लिए यहाँ हूँ। आप अपने शब्दों में छात्रवृत्ति, पेंशन, आवास, स्वास्थ्य या किसान योजनाओं के बारे में पूछ सकते हैं।',
  },
  {
    code: 'ta',
    bcp47: 'ta-IN',
    native: 'தமிழ்',
    label: 'Tamil',
    greeting: 'வணக்கம்! நான் SUNO. என்ன அரசு உதவி தேவையோ சொல்லுங்கள்.',
    listening: 'நான் கேட்கிறேன்…',
    processing: 'உங்களுக்கான சரியான திட்டங்களைத் தேடுகிறேன்.',
    error: 'நான் சரியாகக் கேட்கவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.',
    fallback: 'நான் உதவ இங்கே இருக்கிறேன். உதவித்தொகை, ஓய்வூதியம், வீடு, சுகாதாரம் அல்லது விவசாயத் திட்டங்களைப் பற்றி உங்கள் சொற்களில் கேளுங்கள்.',
  },
];

export function getLang(code: string): AssistantLang {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}
