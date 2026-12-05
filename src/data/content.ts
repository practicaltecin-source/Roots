export type Language = 'ml' | 'en' | 'hi';

export interface CompanyStat {
  value: string;
  label: Record<Language, string>;
  detail: Record<Language, string>;
}

export interface ServiceOverview {
  id: string;
  index: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  examples: Record<Language, string>;
}

export interface ClientReview {
  id: string;
  authorName: string;
  location: string;
  roleOrContext: Record<Language, string>;
  rating: number;
  date: string;
  comment: Record<Language, string>;
}

export const LOGO_IMAGE = '/assets/aistudio/B65084C4-3D11-4BBC-9755-96B4E5DBA004_a1d4c2fc.png';
export const HERO_IMAGE = '/src/assets/images/hero_nri_desk_1796496947219.jpg';
export const ESEVA_IMAGE = '/src/assets/images/service_akshaya_digital_1796496947537.jpg';
export const ATTESTATION_IMAGE = '/src/assets/images/service_attestation_seal_1796496947849.jpg';
export const COURIER_IMAGE = '/src/assets/images/trust_courier_delivery_1796496948281.jpg';

export const DESK_WHATSAPP_NUMBER = '919847012345';
export const DESK_DISPLAY_PHONE = '+91 98470 12345';
export const DESK_EMAIL = 'desk@rootsync.in';
export const DESK_INSTAGRAM_HANDLE = '@rootsync.official';
export const DESK_INSTAGRAM_URL = 'https://instagram.com/rootsync.official';

export const COMPANY_COPY = {
  brand: 'Rootsync',
  slogan: {
    ml: 'നിങ്ങളുടെ നാട്ടിലെ എല്ലാ വർക്കുകളും — വിദേശത്ത് നിന്ന്',
    en: 'Your Work. Back Home.',
    hi: 'आपके देश के सभी काम — विदेश से',
  },
  nav: {
    about: { ml: 'ഞങ്ങളെക്കുറിച്ച്', en: 'About Us', hi: 'हमारे बारे में' },
    services: { ml: 'സേവനങ്ങൾ', en: 'Services', hi: 'सेवाएं' },
    reviews: { ml: 'റേറ്റിംഗ്', en: 'Ratings', hi: 'रेटिंग्स' },
    contact: { ml: 'ബന്ധപ്പെടുക', en: 'Contact', hi: 'संपर्क' },
    cta: { ml: 'വാട്സ്ആപ്പ് / കോൾ', en: 'Call / WhatsApp', hi: 'कॉल / व्हाट्सएप' },
  },
  drawer: {
    badge: {
      ml: 'കമ്പനി പ്രൊഫൈൽ & ട്രസ്റ്റ് ഡാറ്റ',
      en: 'Company Profile & Desk Ledger',
      hi: 'कंपनी प्रोफाइल एवं विश्वसनीय आंकड़े',
    },
    title: {
      ml: 'എബൗട്ട് അസ് & ക്ലിയറൻസ് ഡാറ്റ',
      en: 'About Us & Clearance Data',
      hi: 'हमारे बारे में एवं क्लियरेंस डेटा',
    },
    intro: {
      ml: 'പ്രവാസികൾക്ക് നാട്ടിലേക്ക് ടിക്കറ്റെടുത്ത് വരാതെ തന്നെ ഇ-സേവന വർക്കുകൾ, റവന്യൂ സർട്ടിഫിക്കറ്റുകൾ, വാഹന ആർ.ടി.ഒ കാര്യങ്ങൾ, ഭൂമി രേഖകൾ എന്നിവ വിശ്വാസത്തോടെ പൂർത്തിയാക്കാൻ തുടങ്ങിയ സ്ഥാപനമാണ് Rootsync.',
      en: 'Rootsync was built years ago so NRIs never have to spend lakhs on flight tickets home for a single certificate, vehicle RTO filing, or revenue record. We handle your Indian online and office clearances end-to-end.',
      hi: 'Rootsync की शुरुआत प्रवासियों को एक दस्तावेज़, वाहन RTO कार्य या राजस्व प्रमाणपत्र के लिए महंगी फ्लाइट टिकट लेकर भारत आने की परेशानी से बचाने के लिए की गई थी।',
    },
    clearanceStepsTitle: {
      ml: 'ഞങ്ങളുടെ ക്ലിയറൻസ് പ്രവർത്തന രീതി',
      en: 'Inside Our Clearance Operations',
      hi: 'हमारी क्लियरेंस कार्यप्रणाली',
    },
    clearanceSteps: [
      {
        code: '01',
        title: {
          ml: 'ഡോക്യുമെന്റ് പരിശോധന & രജിസ്ട്രേഷൻ',
          en: 'Initial Document Scrutiny',
          hi: 'प्राथमिक दस्तावेज़ जांच',
        },
        text: {
          ml: 'നിങ്ങൾ അയക്കുന്ന സ്കാനുകൾ 18 അംഗ സ്റ്റാഫ് ഡെസ്ക് പരിശോധിച്ച് കൃത്യത ഉറപ്പാക്കുന്നു.',
          en: 'Our 18-member specialist desk verifies your scanned IDs and eligibility first.',
          hi: 'हमारा 18-सदस्यीय स्टाफ डेस्क पहले आपके स्कैन की जांच कर पुष्टि करता है।',
        },
      },
      {
        code: '02',
        title: {
          ml: 'ഇ-സേവന & ഓഫീസ് ഫോളോ-അപ്പ്',
          en: 'Portal Filing & Field Follow-Up',
          hi: 'ई-सेवा पोर्टल एवं ऑफिस फॉलो-अप',
        },
        text: {
          ml: 'ഔദ്യോഗിക പോർട്ടൽ നമ്പറും സർക്കാർ ചലാൻ രസീതും ക്ലയന്റിന് നേരിട്ട് അയക്കുന്നു.',
          en: 'Direct government portal application IDs and official fee receipts shared on WhatsApp.',
          hi: 'आधिकारिक पोर्टल नंबर और सरकारी चालान रसीद सीधे व्हाट्सएप पर भेजी जाती है।',
        },
      },
      {
        code: '03',
        title: {
          ml: 'ഡിജിറ്റൽ & കൊറിയർ ഡെലിവറി',
          en: 'Digital & Tracked Delivery',
          hi: 'डिजिटल एवं कूरियर डिलीवरी',
        },
        text: {
          ml: 'ക്ലിയറായ സർട്ടിഫിക്കറ്റുകൾ PDF ആയും ആവശ്യമെങ്കിൽ കൊറിയറായും വിദേശത്ത് എത്തിക്കുന്നു.',
          en: 'Cleared documents delivered as verified PDFs or via tracked global courier.',
          hi: 'तैयार दस्तावेज़ सत्यापित PDF या इंटरनेशनल कूरियर से विदेश भेजे जाते हैं।',
        },
      },
    ],
    menuHeading: {
      ml: 'വെബ്സൈറ്റ് വിഭാഗങ്ങൾ',
      en: 'Quick Navigation',
      hi: 'त्वरित लिंक',
    },
  },
  drawerStats: [
    {
      value: '2021',
      label: {
        ml: 'പ്രവർത്തനം ആരംഭിച്ചത്',
        en: 'Established Since',
        hi: 'स्थापना वर्ष',
      },
      detail: {
        ml: '5+ വർഷത്തെ പരിചയം',
        en: '5+ years serving NRIs',
        hi: '5+ वर्षों का अनुभव',
      },
    },
    {
      value: '18',
      label: {
        ml: 'സ്ഥിരം സ്റ്റാഫുകൾ',
        en: 'Dedicated Staff',
        hi: 'स्थायी कर्मचारी',
      },
      detail: {
        ml: 'ഓഫീസ് & ഫീൽഡ് ടീം',
        en: 'Desk & field coordinators',
        hi: 'ऑफिस व फील्ड टीम',
      },
    },
    {
      value: '4,800+',
      label: {
        ml: 'വിശ്വസിക്കുന്ന പ്രവാസികൾ',
        en: 'NRIs Trusting Us',
        hi: 'प्रवासी ग्राहक',
      },
      detail: {
        ml: 'ലോകമെമ്പാടുമുള്ള ക്ലയന്റുകൾ',
        en: 'Across GCC, UK, EU & US',
        hi: 'दुनिया भर के परिवार',
      },
    },
    {
      value: '12,400+',
      label: {
        ml: 'ക്ലിയർ ചെയ്ത രേഖകൾ',
        en: 'Documents Cleared',
        hi: 'क्लियर किए गए दस्तावेज़',
      },
      detail: {
        ml: 'രസീതുകളോടെ പൂർത്തിയാക്കിയവ',
        en: 'With official govt receipts',
        hi: 'सरकारी रसीदों सहित पूर्ण',
      },
    },
  ] as CompanyStat[],
  hero: {
    kicker: {
      ml: 'ഇ-സേവന കേന്ദ്രം · ഡോക്യുമെന്റ് ക്ലിയറൻസ് · വാഹന ആർ.ടി.ഒ · ഭൂമി & സിവിൽ രേഖകൾ',
      en: 'Online e-Seva · Document Clearance · Vehicle RTO · Property & Civil Works',
      hi: 'ई-सेवा केंद्र · डॉक्यूमेंट क्लियरेंस · वाहन RTO · भूमि एवं सिविल कार्य',
    },
    headline: {
      ml: 'നിങ്ങളുടെ നാട്ടിലെ എല്ലാ ഡോക്യുമെന്റ് വർക്കുകളും — വിദേശത്ത് നിന്ന് വിശ്വാസത്തോടെ പൂർത്തിയാക്കാം.',
      en: 'Your Work. Back Home. Clear Indian documents and vehicle works from abroad.',
      hi: 'आपके देश के सभी कागज़ात और वाहन कार्य — विदेश में रहते हुए भरोसे के साथ पूरे करवाएं।',
    },
    subheadline: {
      ml: 'ഒരു സർട്ടിഫിക്കറ്റിനോ വാഹന രേഖയ്ക്കോ വേണ്ടി വിമാന ടിക്കറ്റെടുത്ത് നാട്ടിൽ വരേണ്ടതില്ല. നാട്ടിലെ ഒരു ഇ-സേവന കേന്ദ്രം പോലെ എല്ലാ ഓൺലൈൻ അപേക്ഷകളും ഓഫീസ് ക്ലിയറൻസുകളും Rootsync ചെയ്തു നൽകുന്നു.',
      en: 'No need to buy expensive flights home for a single certificate or vehicle RC transfer. Rootsync works as your trusted Indian online services and documentation partner—handling filings, receipts, and delivery while you stay abroad.',
      hi: 'एक प्रमाणपत्र या वाहन RC ट्रांसफर के लिए महंगी फ्लाइट टिकट लेकर भारत आने की जरूरत नहीं। Rootsync आपके विश्वसनीय भारतीय ई-सेवा पार्टनर के रूप में सभी ऑनलाइन आवेदन और क्लियरेंस पूरे करता है।',
    },
    primaryCta: {
      ml: 'ഞങ്ങളുടെ സേവനങ്ങൾ കാണുക',
      en: 'Explore Services',
      hi: 'हमारी सेवाएं देखें',
    },
    secondaryCta: {
      ml: 'സ്റ്റാർ റേറ്റിംഗ് നൽകുക',
      en: 'Rate Our Service',
      hi: 'स्टार रेटिंग दें',
    },
    imageCaption: {
      ml: 'പ്രവാസികൾക്കായി നാട്ടിൽ പ്രവർത്തിക്കുന്ന Rootsync ഡോക്യുമെന്റ് & ഇ-സേവന ഫെസിലിറ്റേഷൻ ഡെസ്ക്.',
      en: 'Rootsync Indian documentation & online e-Seva desk serving NRIs worldwide.',
      hi: 'प्रवासियों के लिए भारत में कार्यरत Rootsync डॉक्यूमेंट एवं ई-सेवा सुविधा डेस्क।',
    },
  },
  about: {
    eyebrow: {
      ml: 'ഞങ്ങളെക്കുറിച്ച് · എന്തിനാണ് Rootsync',
      en: 'About Rootsync · Built for NRIs',
      hi: 'Rootsync के बारे में · प्रवासियों के लिए समर्पित',
    },
    heading: {
      ml: 'വിദേശത്ത് നിൽക്കുന്നവർക്ക് നാട്ടിലെ ഏത് ചെറിയ വർക്കും വിശ്വസിച്ച് ഏൽപ്പിക്കാവുന്ന പങ്കാളി',
      en: 'A dependable hometown desk in India when you cannot fly back in person',
      hi: 'भारत में आपका भरोसेमंद ऑफिस डेस्क जब आप स्वयं यात्रा नहीं कर सकते',
    },
    paragraphs: {
      ml: [
        'വിദേശത്ത് ജോലി ചെയ്യുന്ന ഒരാൾക്ക് നാട്ടിലെ ഒരു വില്ലേജ് സർട്ടിഫിക്കറ്റോ, വാഹനത്തിന്റെ ആർ.സി ട്രാൻസ്ഫറോ, ജനന-വിവാഹ രേഖയോ, ഭൂമിയുടെ കരമോ ശരിയാക്കണമെങ്കിൽ ലക്ഷങ്ങൾ ടിക്കറ്റിന് മുടക്കി അവധിയെടുത്ത് വരേണ്ട അവസ്ഥ ഒഴിവാക്കാനാണ് Rootsync രൂപീകരിച്ചത്.',
        'നിങ്ങൾ അയക്കുന്ന രേഖകൾ ഞങ്ങളുടെ പരിചയസമ്പന്നരായ സ്റ്റാഫുകൾ പരിശോധിക്കുകയും, ഇ-സേവന പോർട്ടലുകൾ വഴിയും ബന്ധപ്പെട്ട ഓഫീസുകൾ വഴിയും കൃത്യമായ ഔദ്യോഗിക രസീതുകളോടെ വർക്കുകൾ ക്ലിയർ ചെയ്ത് തിരിച്ചയക്കുകയും ചെയ്യുന്നു.',
      ],
      en: [
        'Rootsync was founded to eliminate the stress and airfare expense NRIs face whenever an Indian certificate, vehicle RTO filing, property record, or attestation requires attention back home.',
        'Working like a comprehensive online e-Seva center for the diaspora, our team verifies your documents, files through official Indian government portals, shares direct tracking receipts, and returns completed records digitally or via sealed courier.',
      ],
      hi: [
        'Rootsync की स्थापना इस उद्देश्य से की गई कि विदेश में रहने वाले प्रवासियों को किसी प्रमाणपत्र, वाहन RTO कार्य, भूमि रिकॉर्ड या अटेस्टेशन के लिए महंगी फ्लाइट टिकट खरीदकर भारत न आना पड़े।',
        'हमारी अनुभवी टीम आपके दस्तावेज़ों की जांच कर आधिकारिक सरकारी पोर्टलों और कार्यालयों के माध्यम से काम पूरा करती है और रसीद सहित डिजिटल या कूरियर द्वारा वापस भेजती है।',
      ],
    },
    pillars: [
      {
        title: {
          ml: 'സുതാര്യമായ ഔദ്യോഗിക രസീതുകൾ',
          en: 'Direct Portal Receipts',
          hi: 'सीधी सरकारी रसीदें',
        },
        text: {
          ml: 'ഓരോ അപേക്ഷയുടെയും സർക്കാർ ആപ്ലിക്കേഷൻ നമ്പറും ഫീസ് ചലാനും ക്ലയന്റിന് നൽകുന്നു.',
          en: 'Official government application IDs and challan receipts shared directly for every filing.',
          hi: 'प्रत्येक आवेदन का असली सरकारी पोर्टल नंबर और चालान रसीद ग्राहक को भेजी जाती है।',
        },
      },
      {
        title: {
          ml: 'വാഹനം മുതൽ ഭൂമി രേഖകൾ വരെ',
          en: 'End-to-End Scope',
          hi: 'संपूर्ण सेवा दायरा',
        },
        text: {
          ml: 'ഇ-സേവനം, വാഹന ആർ.ടി.ഒ, സിവിൽ രേഖകൾ, ഭൂനികുതി, അറ്റസ്റ്റേഷൻ എന്നിവയെല്ലാം ഒരിടത്ത്.',
          en: 'e-Seva certificates, Vehicle RTO works, Civil records, Land tax, and Attestation under one roof.',
          hi: 'ई-सेवा प्रमाणपत्र, वाहन RTO, सिविल रिकॉर्ड, भूमि कर और अटेस्टेशन सब एक ही छत के नीचे।',
        },
      },
      {
        title: {
          ml: 'നേരിട്ടുള്ള ഫോൺ & ഇൻസ്റ്റാഗ്രാം സപ്പോർട്ട്',
          en: 'Direct Human Support',
          hi: 'सीधा संपर्क एवं सहायता',
        },
        text: {
          ml: 'സംശയങ്ങൾക്കും ഫോളോ-അപ്പിനും വാട്സ്ആപ്പ്, ഫോൺ, ഇൻസ്റ്റാഗ്രാം വഴി എളുപ്പത്തിൽ ബന്ധപ്പെടാം.',
          en: 'Reach real coordinators anytime by phone, WhatsApp, email, or our official Instagram.',
          hi: 'किसी भी प्रश्न के लिए फोन, व्हाट्सएप, ईमेल या इंस्टाग्राम पर सीधे संपर्क करें।',
        },
      },
    ],
  },
  servicesSection: {
    eyebrow: {
      ml: 'Rootsync സേവനങ്ങൾ · നാട്ടിൽ ചെയ്യാവുന്ന എല്ലാ ഓൺലൈൻ & ഓഫീസ് വർക്കുകളും',
      en: 'Rootsync Services · Complete Indian Remote Clearances',
      hi: 'Rootsync सेवाएं · भारत में होने वाले सभी ऑनलाइन एवं ऑफिस कार्य',
    },
    heading: {
      ml: 'വാഹന വർക്കുകൾ, ഇ-സേവനം, ഭൂമി & സർട്ടിഫിക്കറ്റുകൾ — എല്ലാം ഒരിടത്ത്',
      en: 'From Vehicle RTO & e-Seva certificates to Property & Attestation',
      hi: 'वाहन RTO और ई-सेवा प्रमाणपत्र से लेकर भूमि रिकॉर्ड और अटेस्टेशन तक',
    },
    description: {
      ml: 'നാട്ടിൽ നിയമപരമായി ഓൺലൈനിലൂടെയും പ്രതിനിധി വഴിയും ചെയ്യാൻ സാധിക്കുന്ന എല്ലാ പ്രധാന വർക്കുകളും ഞങ്ങൾ ചെയ്തു നൽകുന്നു.',
      en: 'Everything that can be legally filed online or coordinated in India without your physical travel is handled cleanly by our desk.',
      hi: 'भारत में आपकी उपस्थिति के बिना ऑनलाइन या अधिकृत प्रक्रिया से पूरे होने वाले सभी प्रमुख कार्य हमारी टीम करती है।',
    },
  },
  reviewsSection: {
    eyebrow: {
      ml: 'ക്ലയന്റ് റേറ്റിംഗുകൾ & അഭിപ്രായങ്ങൾ',
      en: 'Client Ratings & Reviews',
      hi: 'ग्राहक रेटिंग एवं समीक्षाएं',
    },
    heading: {
      ml: 'പ്രവാസികൾ Rootsync-ന് നൽകിയ റേറ്റിംഗുകളും അനുഭവങ്ങളും',
      en: 'Trusted ratings from NRIs who used Rootsync',
      hi: 'Rootsync पर प्रवासियों का विश्वास और स्टार रेटिंग',
    },
    subtitle: {
      ml: 'ഞങ്ങളുടെ സേവനത്തെ പിന്തുണയ്ക്കാനും റേറ്റിംഗ് നൽകാനും നിങ്ങളുടെ പേര് നൽകി ലോഗിൻ ചെയ്ത് സ്റ്റാർ ഇടാവുന്നതാണ്.',
      en: 'Sign in with your name and location to submit a 1 to 5 star rating and review for Rootsync.',
      hi: 'Rootsync को 1 से 5 स्टार रेटिंग और अपनी समीक्षा देने के लिए नीचे अपना नाम दर्ज कर साइन-इन करें।',
    },
  },
  contactSection: {
    eyebrow: {
      ml: 'നേരിട്ട് ബന്ധപ്പെടുക',
      en: 'Contact Rootsync',
      hi: 'Rootsync से संपर्क करें',
    },
    heading: {
      ml: 'നിങ്ങളുടെ നാട്ടിലെ വർക്കുകൾക്കായി ഞങ്ങളുടെ ഡെസ്കുമായി ബന്ധപ്പെടുക',
      en: 'Reach our team by Phone, WhatsApp, or Instagram',
      hi: 'अपने काम की जानकारी के लिए फोन, व्हाट्सएप या इंस्टाग्राम पर जुड़ें',
    },
  },
};

export const SERVICES_OVERVIEW: ServiceOverview[] = [
  {
    id: 'eseva-revenue',
    index: '01',
    title: {
      ml: 'ഇ-സേവന & റവന്യൂ സർട്ടിഫിക്കറ്റുകൾ',
      en: 'e-Seva & Village Revenue Certificates',
      hi: 'ई-सेवा एवं राजस्व प्रमाणपत्र',
    },
    summary: {
      ml: 'ഇ-ഡിസ്ട്രിക്റ്റ് വഴി ലഭിക്കേണ്ട വരുമാനം, ജാതി, നേറ്റിവിറ്റി, നോൺ-ക്രീമിലെയർ, പൊസഷൻ, ലൊക്കേഷൻ, ലീഗൽ ഹെയർ സഹായ സർട്ടിഫിക്കറ്റുകൾ എന്നിവ ചെയ്തു നൽകുന്നു.',
      en: 'Income, Nativity, Community, Non-Creamy Layer, Possession, Location, and Legal Heir documentation via official e-District portals.',
      hi: 'ई-डिस्ट्रिक्ट पोर्टल से आय, निवास, जाति, नॉन-क्रीमी लेयर, पज़ेशन, लोकेशन और लीगल हेयर प्रमाणपत्र सहायता।',
    },
    examples: {
      ml: 'വില്ലേജ് · താലൂക്ക് · ഇ-ഡിസ്ട്രിക്റ്റ് ഇ-സേവനം',
      en: 'Village · Taluk · e-District Online Services',
      hi: 'ग्राम कार्यालय · तहसील · ई-डिस्ट्रिक्ट ई-सेवा',
    },
  },
  {
    id: 'vehicle-rto',
    index: '02',
    title: {
      ml: 'വാഹനങ്ങളുടെ ആർ.ടി.ഒ & പരിവാഹൻ വർക്കുകൾ',
      en: 'Vehicle & RTO Works (Parivahan Services)',
      hi: 'वाहन एवं RTO से जुड़े सभी कार्य (परिवहन)',
    },
    summary: {
      ml: 'വാഹനത്തിന്റെ ആർ.സി ഉടമസ്ഥാവകാശം മാറ്റൽ (Ownership Transfer), ലോൺ ഹൈപ്പോത്തിക്കേഷൻ (HP) കാൻസലേഷൻ, അഡ്രസ് അപ്ഡേറ്റ്, ഫിറ്റ്നസ് & റോഡ് ടാക്സ് അടവ്, ഇന്റർ-സ്റ്റേറ്റ് NOC, ഡ്യൂപ്ലിക്കേറ്റ് RC, വിദേശ ലൈസൻസിനുള്ള DL Extract എന്നിവ ചെയ്തു നൽകുന്നു.',
      en: 'RC Ownership Transfer, Loan Hypothecation (HP) Removal, RC Address Change, Road Tax & Fitness Renewal, Inter-State NOC, Duplicate RC, and Indian DL Extract for overseas licence conversion.',
      hi: 'RC ओनरशिप ट्रांसफर, लोन हाइपोथिकेशन (HP) हटाना, RC पता अपडेट, रोड टैक्स व फिटनेस नवीनीकरण, NOC, डुप्लीकेट RC और विदेशी लाइसेंस हेतु DL एक्सट्रैक्ट।',
    },
    examples: {
      ml: 'ആർ.സി ട്രാൻസ്ഫർ · HP കാൻസൽ · DL എക്സ്ട്രാക്റ്റ് · ടാക്സ്',
      en: 'RC Transfer · HP Removal · DL Extract · Road Tax',
      hi: 'RC ट्रांसफर · HP कंसल · DL एक्सट्रैक्ट · टैक्स',
    },
  },
  {
    id: 'civil-family',
    index: '03',
    title: {
      ml: 'ജനന, വിവാഹ, മരണ സർട്ടിഫിക്കറ്റുകൾ (K-SMART)',
      en: 'Birth, Marriage & Death Certificates',
      hi: 'जन्म, विवाह एवं मृत्यु प्रमाणपत्र',
    },
    summary: {
      ml: 'ഫാമിലി വിസയ്ക്കും പി.ആർ ആവശ്യങ്ങൾക്കുമായി K-SMART / പഞ്ചായത്ത് / മുനിസിപ്പാലിറ്റി സർട്ടിഫിക്കറ്റുകൾ, ബൈലിംഗ്വൽ പകർപ്പുകൾ, പേര്/തീയതി തിരുത്തലുകൾ എന്നിവ പൂർത്തിയാക്കുന്നു.',
      en: 'New digital extracts, K-SMART linking, bilingual copies, and name or date spelling corrections for overseas family visas.',
      hi: 'फैमिली वीज़ा के लिए K-SMART / नगर निगम / पंचायत प्रमाणपत्र, नई प्रति और नाम या तिथि सुधार कार्य।',
    },
    examples: {
      ml: 'K-SMART · മുനിസിപ്പാലിറ്റി · പഞ്ചായത്ത് രജിസ്ട്രി',
      en: 'K-SMART · Municipality · Panchayat Registry',
      hi: 'K-SMART · नगर निगम · पंचायत रजिस्ट्री',
    },
  },
  {
    id: 'property-land',
    index: '04',
    title: {
      ml: 'ഭൂമി നികുതി, കുടിക്കട സർട്ടിഫിക്കറ്റ് (EC) & ആധാരം',
      en: 'Land Tax, Encumbrance Certificate (EC) & Deeds',
      hi: 'भूमि कर, एन्कम्ब्रन्स सर्टिफिकेट (EC) एवं रजिस्ट्री',
    },
    summary: {
      ml: 'നാട്ടിലെ സ്ഥലത്തിന്റെ ഓൺലൈൻ കരം അടവ്, 15–30 വർഷത്തെ കുടിക്കട സർട്ടിഫിക്കറ്റ് (EC), തണ്ടപ്പേർ, RoR, സർട്ടിഫൈഡ് ആധാര പകർപ്പ് (CC) എന്നിവ നാട്ടിൽ വരാതെ നേടാം.',
      en: 'Online land tax payment, 15–30 year Encumbrance Certificates (EC), Thandaper extracts, RoR, and certified deed copies.',
      hi: 'ऑनलाइन भूमि कर भुगतान, 15–30 वर्षीय EC, थंडपेर, RoR और प्रमाणित डीड कॉपी बिना भारत आए प्राप्त करें।',
    },
    examples: {
      ml: 'സബ് രജിസ്ട്രാർ · ReLIS · PEARL പോർട്ടൽ',
      en: 'Sub-Registrar · ReLIS · PEARL Portal',
      hi: 'सब-रजिस्ट्रार · ReLIS · PEARL पोर्टल',
    },
  },
  {
    id: 'bills-pan-kyc',
    index: '05',
    title: {
      ml: 'NRI പാൻ കാർഡ്, ബിൽ & കെട്ടിട നികുതി, റേഷൻ കാർഡ്',
      en: 'NRI PAN, Building Tax, Utility & Ration Card Works',
      hi: 'NRI पैन कार्ड, बिल/भवन कर एवं राशन कार्ड कार्य',
    },
    summary: {
      ml: 'പുതിയ NRI പാൻ കാർഡ് & തിരുത്തലുകൾ, കെട്ടിട നികുതി, KSEB/വാട്ടർ ബില്ലുകളും പേര് മാറ്റലും, റേഷൻ കാർഡ് അംഗങ്ങളെ ചേർക്കൽ/ഒഴിവാക്കൽ, ബാങ്ക് KYC രേഖാ സഹായം എന്നിവ ചെയ്യുന്നു.',
      en: 'NRI PAN applications & updates, municipal building tax, KSEB/Water utility payments & ownership updates, Ration card changes, and NRE KYC support.',
      hi: 'नया NRI पैन कार्ड व सुधार, भवन कर, बिजली/पानी बिल व नाम ट्रांसफर, राशन कार्ड अपडेट और NRE बैंक KYC सहायता।',
    },
    examples: {
      ml: 'NSDL പാൻ · KSEB · കെട്ടിട നികുതി · റേഷൻ കാർഡ്',
      en: 'NSDL PAN · Building Tax · KSEB · Ration Card',
      hi: 'NSDL पैन · भवन कर · बिजली बिल · राशन कार्ड',
    },
  },
  {
    id: 'attestation-norka',
    index: '06',
    title: {
      ml: 'NORKA, MEA അപ്പോസ്റ്റിൽ, എംബസി അറ്റസ്റ്റേഷൻ & PCC',
      en: 'NORKA, MEA Apostille, Embassy Attestation & PCC',
      hi: 'NORKA, MEA अपोस्टिल, एम्बेसी अटेस्टेशन एवं PCC',
    },
    summary: {
      ml: 'വിദ്യാഭ്യാസ-വ്യക്തിഗത സർട്ടിഫിക്കറ്റുകളുടെ നോർക്ക/MEA/എംബസി അറ്റസ്റ്റേഷൻ, പ്രവാസി ക്ഷേമനിധി അടവ്, നോർക്ക കാർഡ്, കേരള പോലീസ് PCC അപേക്ഷ, ട്രാക്ക് ചെയ്ത കൊറിയർ ഡെലിവറി.',
      en: 'State/NORKA, MEA Apostille, and Embassy attestations with international courier, plus Pravasi Welfare renewals, NORKA ID, and Police Clearance filing.',
      hi: 'राज्य/NORKA, MEA और एम्बेसी अटेस्टेशन सुरक्षित कूरियर सहित, प्रवासी कल्याण नवीनीकरण, NORKA कार्ड और पुलिस PCC आवेदन।',
    },
    examples: {
      ml: 'അറ്റസ്റ്റേഷൻ · നോർക്ക · പോലീസ് PCC · DHL കൊറിയർ',
      en: 'Attestation · NORKA · Police PCC · Global Courier',
      hi: 'अटेस्टेशन · NORKA · पुलिस PCC · ग्लोबल कूरियर',
    },
  },
];

export const INITIAL_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    authorName: 'Abdul Rasheed K.',
    location: 'Dubai, UAE',
    roleOrContext: {
      ml: 'വാഹന RC ട്രാൻസ്ഫർ & 15 വർഷത്തെ EC',
      en: 'Vehicle RC Transfer & 15-Year EC',
      hi: 'वाहन RC ट्रांसफर एवं 15-वर्षीय EC',
    },
    rating: 5,
    date: 'Nov 2026',
    comment: {
      ml: 'ദുബായിൽ നിന്ന് നാട്ടിൽ വരാൻ ₹55,000-ന് മുകളിൽ ടിക്കറ്റ് ചെലവാകുമായിരുന്നു. Rootsync വഴി 5 ദിവസത്തിനുള്ളിൽ ഔദ്യോഗിക രസീത് സഹിതം EC-യും വാഹനത്തിന്റെ ഹൈപ്പോത്തിക്കേഷൻ മാറ്റലും ശരിയാക്കി തന്നു.',
      en: 'Flying from Dubai would have cost over ₹55,000 in airfare. Rootsync cleared my Encumbrance Certificate and vehicle hypothecation removal within 5 days with official portal receipts.',
      hi: 'दुबई से भारत जाने में ₹55,000 से अधिक खर्च हो जाते। Rootsync ने 5 दिनों के भीतर सरकारी रसीद के साथ मेरा EC और वाहन लोन HP क्लियर कर दिया।',
    },
  },
  {
    id: 'rev-2',
    authorName: 'Sneha Mathew',
    location: 'Manchester, UK',
    roleOrContext: {
      ml: 'ജനന സർട്ടിഫിക്കറ്റ് തിരുത്തൽ & അറ്റസ്റ്റേഷൻ',
      en: 'Birth Certificate Correction & Attestation',
      hi: 'जन्म प्रमाणपत्र सुधार एवं अटेस्टेशन',
    },
    rating: 5,
    date: 'Oct 2026',
    comment: {
      ml: 'വിസയ്ക്ക് വേണ്ടി ജനന സർട്ടിഫിക്കറ്റിലെ പേര് തിരുത്തി നോർക്ക അറ്റസ്റ്റേഷൻ ചെയ്യണമായിരുന്നു. ഓരോ ഘട്ടത്തിലും Rootsync ടീം വിവരം അറിയിക്കുകയും സീൽ ചെയ്ത കോപ്പി യുകെയിലേക്ക് കൊറിയർ ചെയ്യുകയും ചെയ്തു.',
      en: 'Needed a spelling correction and NORKA attestation for my dependent visa. Rootsync coordinators updated me at every stage and couriered the sealed original safely to the UK.',
      hi: 'वीज़ा के लिए जन्म प्रमाणपत्र में नाम सुधार और NORKA अटेस्टेशन करवाना था। Rootsync टीम ने हर चरण की जानकारी दी और मूल कॉपी सुरक्षित यूके कूरियर कर दी।',
    },
  },
  {
    id: 'rev-3',
    authorName: 'Rajesh Nair',
    location: 'Riyadh, Saudi Arabia',
    roleOrContext: {
      ml: 'ഡ്രൈവിംഗ് ലൈസൻസ് എക്സ്ട്രാക്റ്റ് & പാൻ അപ്ഡേറ്റ്',
      en: 'Indian DL Extract & NRI PAN Update',
      hi: 'भारतीय DL एक्सट्रैक्ट एवं NRI पैन अपडेट',
    },
    rating: 5,
    date: 'Sep 2026',
    comment: {
      ml: 'വളരെ വിശ്വസ്തമായ സർവീസ് ആണ്. സർക്കാർ ഫീസിനും സർവീസ് ചാർജിനും വ്യക്തമായ രസീത് ലഭിച്ചതിനാൽ റിയാദിൽ നിന്ന് തന്നെ ഒരു സംശയവുമില്ലാതെ വർക്ക് പൂർത്തിയായി.',
      en: 'Genuine and well-organized team. They shared clear fee receipts and government portal reference numbers, making the entire DL extract and PAN work stress-free from Riyadh.',
      hi: 'बहुत ही भरोसेमंद और व्यवस्थित सेवा है। सरकारी शुल्क और रसीद पहले ही साझा करने से रियाद में रहते हुए सारा काम बिना चिंता के पूरा हो गया।',
    },
  },
];
