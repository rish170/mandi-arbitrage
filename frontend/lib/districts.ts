export interface DistrictInfo {
  en: string;
  hi: string;
}

export const MAHARASHTRA_DISTRICTS: DistrictInfo[] = [
  { en: "Ahmednagar", hi: "अहमदनगर" },
  { en: "Akola", hi: "अकोला" },
  { en: "Amravati", hi: "अमरावती" },
  { en: "Aurangabad", hi: "औरंगाबाद" },
  { en: "Beed", hi: "बीड" },
  { en: "Bhandara", hi: "भंडारा" },
  { en: "Buldhana", hi: "बुलढाणा" },
  { en: "Chandrapur", hi: "चंद्रपुर" },
  { en: "Dhule", hi: "धुले" },
  { en: "Gadchiroli", hi: "गडचिरोली" },
  { en: "Gondia", hi: "गोंदिया" },
  { en: "Hingoli", hi: "हिंगोली" },
  { en: "Jalgaon", hi: "जलगांव" },
  { en: "Jalna", hi: "जालना" },
  { en: "Kolhapur", hi: "कोल्हापुर" },
  { en: "Latur", hi: "लातूर" },
  { en: "Mumbai", hi: "मुंबई" },
  { en: "Nagpur", hi: "नागपुर" },
  { en: "Nanded", hi: "नांदेड़" },
  { en: "Nandurbar", hi: "नंदुरबार" },
  { en: "Nashik", hi: "नासिक" },
  { en: "Osmanabad", hi: "उस्मानाबाद" },
  { en: "Parbhani", hi: "परभणी" },
  { en: "Pune", hi: "पुणे" },
  { en: "Raigad", hi: "रायगढ़" },
  { en: "Ratnagiri", hi: "रत्नागिरी" },
  { en: "Sangli", hi: "सांगली" },
  { en: "Satara", hi: "सातारा" },
  { en: "Sindhudurg", hi: "सिंधुदुर्ग" },
  { en: "Solapur", hi: "सोलापुर" },
  { en: "Thane", hi: "ठाणे" },
  { en: "Wardha", hi: "वर्धा" },
  { en: "Washim", hi: "वाशिम" },
  { en: "Yavatmal", hi: "यवतमाल" },
];

const DISTRICT_LOOKUP: Record<string, string> = {};
MAHARASHTRA_DISTRICTS.forEach((d) => {
  DISTRICT_LOOKUP[d.en.toLowerCase()] = d.hi;
});

export function getLocalizedDistrict(district: string, lang: string): string {
  if (lang !== "hi") return district;
  return DISTRICT_LOOKUP[district.toLowerCase()] || district;
}

export function getLocalizedState(state: string, lang: string): string {
  if (lang !== "hi") return state;
  if (state.toLowerCase() === "maharashtra") return "महाराष्ट्र";
  return state;
}
