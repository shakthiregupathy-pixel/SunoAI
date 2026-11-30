import { SCHEMES, searchSchemes, type SchemeRecord } from '@/lib/schemesData';
import { getLang } from '@/lib/languages';
import type { DemoProfile } from '@/lib/demoProfiles';

export interface AssistantResponse {
  text: string;
  schemes: SchemeRecord[];
  matched: boolean;
  followUp?: string;
}

interface KeywordSet {
  education: string[];
  agriculture: string[];
  pension: string[];
  healthcare: string[];
  women: string[];
  housing: string[];
  employment: string[];
  business: string[];
  family: string[];
  financial: string[];
}

const KEYWORDS: KeywordSet = {
  education: ['scholar', 'education', 'study', 'student', 'school', 'college', 'fee', 'exam', 'padhai', 'shiksha', 'kalvi', 'patasi', 'கல்வி', 'படிப்பு'],
  agriculture: ['farmer', 'agriculture', 'farm', 'kisan', 'krishi', 'crop', 'tractor', 'விவசாய', 'விவசாயம்', 'கிசான்'],
  pension: ['pension', 'elderly', 'old age', 'senior', 'retire', 'pensioner', 'vridha', 'vridhapension', 'ஓய்வூதியம்', 'முதியோர்'],
  healthcare: ['health', 'medical', 'hospital', 'treatment', 'illness', 'sick', 'checkup', 'swasthya', 'asilam', 'சுகாதாரம்', 'மருத்துவம்'],
  women: ['women', 'woman', 'mother', 'maternity', 'pregnant', 'child', 'girl', 'mahila', 'பெண்', 'தாய்', 'குழந்தை'],
  housing: ['house', 'housing', 'home', 'shelter', 'awas', 'ghar', 'வீடு', 'குடியிருப்பு'],
  employment: ['job', 'work', 'employment', 'labour', 'unemployed', 'rozgar', 'வேலை', 'வேலைவாய்ப்பு'],
  business: ['business', 'loan', 'enterprise', 'startup', 'shop', 'udyam', 'வணிகம்'],
  family: ['family', 'household', 'bacche', 'parivar', 'குடும்பம்'],
  financial: ['financial', 'assistance', 'money', 'income', 'support', 'help', 'madad', 'sahayata', 'நிதி', 'உதவி'],
};

const CATEGORY_MAP: Record<keyof KeywordSet, string> = {
  education: 'education',
  agriculture: 'agriculture',
  pension: 'pension',
  healthcare: 'healthcare',
  women: 'women',
  housing: 'housing',
  employment: 'employment',
  business: 'business',
  family: 'family',
  financial: 'financial',
};

// Follow-up questions by category — asked when the user's request is broad.
const FOLLOW_UPS: Record<string, { en: string; hi: string; ta: string }> = {
  education: {
    en: 'To narrow it down — are you in school, college, or a postgraduate course? And do you know your family income roughly?',
    hi: 'थोड़ा और बताइए — आप स्कूल, कॉलेज या परास्नातक में हैं? और आपके परिवार की आय लगभग कितनी है?',
    ta: 'சற்றே கூறுங்கள் — நீங்கள் பள்ளி, கல்லூரி அல்லது முதுகலை படிக்கிறீர்களா? குடும்ப வருவாய் எவ்வளவு என தெரியுமா?',
  },
  agriculture: {
    en: 'A couple of things that help — do you own cultivable land, and do you live in a village or rural area?',
    hi: 'दो बातें बताइए — क्या आपके पास खेती योग्य जमीन है, और क्या आप गाँव या ग्रामीण इलाके में रहते हैं?',
    ta: 'இரண்டு விஷயங்கள் — உங்களுக்கு விவசாய நிலம் உண்டா? கிராமத்தில் வாழ்கிறீர்களா?',
  },
  pension: {
    en: 'To find the right pension — what is your age, and is your household in the BPL or low-income category?',
    hi: 'सही पेंशन खोजने के लिए — आपकी उम्र क्या है, और क्या आपका परिवार BPL या कम आय वर्ग में है?',
    ta: 'சரியான ஓய்வூதியத்தைக் கண்டுபிடிக்க — உங்கள் வயது என்ன, குடும்பம் BPL அல்லது குறைந்த வருவாய் பிரிவில் உள்ளதா?',
  },
  healthcare: {
    en: 'Do you currently have a ration card or an Ayushman card? And is your family listed in the SECC database?',
    hi: 'क्या आपके पास राशन कार्ड या आयुष्मान कार्ड है? और क्या आपका परिवार SECC सूची में है?',
    ta: 'உங்களிடம் ரேஷன் கார்டு அல்லது ஆயுஷ்மான் கார்டு உள்ளதா? குடும்பம் SECC பட்டியலில் உள்ளதா?',
  },
  housing: {
    en: 'Do you currently live in a kutcha or pucca house? And is your household in a rural or urban area?',
    hi: 'क्या आप अभी कच्चे या पक्के घर में रहते हैं? और आप ग्रामीण या शहरी इलाके में हैं?',
    ta: 'நீங்கள் தற்போது குடிசை அல்லது பக்கா வீட்டில் வாழ்கிறீர்களா? கிராமம் அல்லது நகரம்?',
  },
  women: {
    en: 'Are you looking for maternity support, a girl child scheme, or help starting a business?',
    hi: 'क्या आप मातृत्व सहायता, बालिका योजना, या व्यापार शुरू करने में मदद चाहती हैं?',
    ta: 'நீங்கள் தாய்மை உதவி, பெண் குழந்தை திட்டம், அல்லது வணிகம் தொடங்க உதவி தேடுகிறீர்களா?',
  },
  employment: {
    en: 'Are you looking for a job, wage work, or skill training? And do you live in a rural area?',
    hi: 'क्या आप नौकरी, मजदूरी काम, या कौशल प्रशिक्षण चाहते हैं? और क्या आप ग्रामीण इलाके में रहते हैं?',
    ta: 'நீங்கள் வேலை, கூலி வேலை, அல்லது திறன் பயிற்சி தேடுகிறீர்களா? கிராமப்புறமா?',
  },
  business: {
    en: 'How much loan are you looking for, and are you starting a new business or expanding an existing one?',
    hi: 'आप कितना लोन चाहते हैं, और क्या आप नया व्यापार शुरू कर रहे हैं या पुराना बढ़ा रहे हैं?',
    ta: 'எவ்வளவு கடன் தேவை, புதிய வணிகம் தொடங்குகிறீர்களா அல்லது இருக்கும் வணிகத்தை விரிவுபடுத்துகிறீர்களா?',
  },
};

function matchCategories(query: string): string[] {
  const q = query.toLowerCase();
  const hits = new Set<string>();
  (Object.keys(KEYWORDS) as (keyof KeywordSet)[]).forEach((key) => {
    if (KEYWORDS[key].some((kw) => q.includes(kw))) {
      hits.add(CATEGORY_MAP[key]);
    }
  });
  return [...hits];
}

function pickFollowUp(categoryId: string, langCode: string): string | undefined {
  const fu = FOLLOW_UPS[categoryId];
  if (!fu) return undefined;
  if (langCode === 'hi') return fu.hi;
  if (langCode === 'ta') return fu.ta;
  return fu.en;
}

function buildResponseText(
  schemes: SchemeRecord[],
  langCode: string,
  isShortQuery: boolean,
): string {
  const top = schemes[0];
  const count = schemes.length;

  if (langCode === 'hi') {
    return `मैंने आपके लिए ${count} योजनाएँ खोजी हैं। सबसे मेल खाने वाली है "${top.name}" — ${top.description} इसका लाभ: ${top.benefit} आप नीचे सभी योजनाएँ देख सकते हैं और "विवरण देखें" पर टैप करके आवश्यक दस्तावेज़ और आवेदन प्रक्रिया देख सकते हैं।`;
  }
  if (langCode === 'ta') {
    return `உங்களுக்காக ${count} திட்டங்களைக் கண்டுபிடித்துள்ளேன். மிகப் பொருத்தமானது "${top.name}" — ${top.description} பயன்: ${top.benefit} கீழே அனைத்துத் திட்டங்களையும் பார்த்து, "விவரம் பார்" என்பதைத் தட்டி தேவையான ஆவணங்கள் மற்றும் விண்ணப்ப முறையைப் பெலலாம்.`;
  }
  const benefitLine = `Benefit: ${top.benefit}`;
  const detailLine = 'Tap "View details" on any scheme below to see required documents, eligibility, and how to apply.';
  if (isShortQuery) {
    return `I found ${count} ${count === 1 ? 'scheme' : 'schemes'} for you. The closest match is "${top.name}" — ${top.description} ${benefitLine} ${detailLine}`;
  }
  return `Here are ${count} ${count === 1 ? 'scheme' : 'schemes'} that match your needs. The top match is "${top.name}" — ${top.description} ${benefitLine} ${detailLine}`;
}

export function generateResponse(
  query: string,
  langCode: string,
  demoProfile?: DemoProfile | null,
): AssistantResponse {
  const lang = getLang(langCode);
  const q = query.trim();

  if (q.length < 2) {
    return { text: lang.fallback, schemes: [], matched: false };
  }

  // If a demo profile is active and its opening line matches the query exactly,
  // use the profile's categories for a more targeted result.
  let cats = matchCategories(q);
  if (demoProfile && cats.length === 0) {
    cats = demoProfile.categories;
  }

  const schemeCats = cats.filter((c) =>
    SCHEMES.some((s) => s.categoryId === c),
  );

  let schemes: SchemeRecord[] = [];
  let followUp: string | undefined;

  if (schemeCats.length > 0) {
    schemes = SCHEMES.filter((s) => schemeCats.includes(s.categoryId)).slice(0, 3);
    followUp = pickFollowUp(schemeCats[0], langCode);
  } else if (cats.includes('family') || cats.includes('financial')) {
    // Broad "family / financial help" -> show a spread.
    schemes = SCHEMES.slice(0, 4);
  } else {
    const scored = searchSchemes(q);
    schemes = scored.slice(0, 3).map((r) => r.scheme);
  }

  if (schemes.length === 0) {
    return {
      text:
        langCode === 'hi'
          ? 'मुझे इस विषय पर अभी कोई योजना नहीं मिली। क्या आप छात्रवृत्ति, पेंशन, आवास, स्वास्थ्य या किसान योजनाओं के बारे में पूछना चाहेंगे?'
          : langCode === 'ta'
            ? 'இந்தத் தலைப்பில் எனக்கு இப்போது திட்டம் இல்லை. உதவித்தொகை, ஓய்வூதியம், வீடு, சுகாதாரம் அல்லது விவசாயத் திட்டங்களைப் பற்றி கேட்க விரும்புகிறீர்களா?'
            : "I couldn't find a scheme for that just yet. Would you like to ask about scholarships, pensions, housing, healthcare or farmer schemes?",
      schemes: [],
      matched: false,
    };
  }

  const isShortQuery = q.split(/\s+/).length <= 4;
  const text = buildResponseText(schemes, langCode, isShortQuery);

  return { text, schemes, matched: true, followUp };
}
