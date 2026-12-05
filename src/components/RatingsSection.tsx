import { FormEvent, useState } from 'react';
import { LogIn, LogOut, Star, UserCheck } from 'lucide-react';
import { ClientReview, COMPANY_COPY, Language } from '../data/content';

interface RatingsSectionProps {
  lang: Language;
  reviews: ClientReview[];
  onAddReview: (review: ClientReview) => void;
}

interface SignedInClient {
  name: string;
  country: string;
  contact: string;
}

const CLIENT_SESSION_KEY = 'rootsync_signed_in_client_v1';

const COPY = {
  avgLabel: {
    ml: 'ശരാശരി റേറ്റിംഗ്',
    en: 'Overall Rating',
    hi: 'औसत रेटिंग',
  },
  basedOn: {
    ml: (count: number) => `${count} പ്രവാസി റേറ്റിംഗുകളുടെ അടിസ്ഥാനത്തിൽ`,
    en: (count: number) => `Based on ${count} verified NRI ratings`,
    hi: (count: number) => `${count} प्रवासी रेटिंग पर आधारित`,
  },
  loginBoxTitle: {
    ml: 'നിങ്ങളുടെ സ്റ്റാർ റേറ്റിംഗ് നൽകാൻ ലോഗിൻ ചെയ്യുക',
    en: 'Sign in to leave a star rating',
    hi: 'स्टार रेटिंग देने के लिए साइन-इन करें',
  },
  loginBoxDesc: {
    ml: 'Rootsync സേവനം വിലയിരുത്താനും റേറ്റിംഗ് നൽകാനും നിങ്ങളുടെ പേരും സ്ഥലവും നൽകി ലോഗിൻ ചെയ്യുക.',
    en: 'Sign in with your name and location to submit your 1 to 5 star rating for Rootsync.',
    hi: 'Rootsync को 1 से 5 स्टार रेटिंग और समीक्षा देने के लिए अपना नाम और स्थान दर्ज कर साइन-इन करें।',
  },
  nameLabel: {
    ml: 'നിങ്ങളുടെ പേര് *',
    en: 'Your Full Name *',
    hi: 'आपका पूरा नाम *',
  },
  namePlaceholder: {
    ml: 'ഉദാ: മുഹമ്മദ് ഷാഫി',
    en: 'e.g. Muhammed Shafi',
    hi: 'जैसे: मोहम्मद शफी',
  },
  countryLabel: {
    ml: 'സ്ഥലം / രാജ്യം *',
    en: 'City / Country *',
    hi: 'शहर / देश *',
  },
  countryPlaceholder: {
    ml: 'ഉദാ: ദുബായ്, യു.എ.ഇ',
    en: 'e.g. Dubai, UAE',
    hi: 'जैसे: दुबई, यूएई',
  },
  contactLabel: {
    ml: 'ഇമെയിൽ അല്ലെങ്കിൽ ഫോൺ *',
    en: 'Email or Phone Number *',
    hi: 'ईमेल या फोन नंबर *',
  },
  contactPlaceholder: {
    ml: 'name@email.com അല്ലെങ്കിൽ +971...',
    en: 'name@email.com or +971...',
    hi: 'name@email.com या +971...',
  },
  signInBtn: {
    ml: 'ലോഗിൻ ചെയ്ത് സ്റ്റാർ നൽകുക',
    en: 'Sign In to Rate',
    hi: 'साइन-इन करें और रेटिंग दें',
  },
  signedInAs: {
    ml: 'ലോഗിൻ ചെയ്തത്:',
    en: 'Signed in as:',
    hi: 'साइन-इन उपयोगकर्ता:',
  },
  signOutBtn: {
    ml: 'ലോഗ് ഔട്ട്',
    en: 'Sign Out',
    hi: 'साइन आउट',
  },
  selectStars: {
    ml: 'സ്റ്റാർ തിരഞ്ഞെടുക്കുക *',
    en: 'Select Star Rating *',
    hi: 'स्टार रेटिंग चुनें *',
  },
  workTypeLabel: {
    ml: 'ചെയ്ത വർക്ക് / സേവനം (ഓപ്ഷണൽ)',
    en: 'Service Context (Optional)',
    hi: 'सेवा का प्रकार (वैकल्पिक)',
  },
  workTypePlaceholder: {
    ml: 'ഉദാ: വാഹന RC മാറ്റൽ / ഇ-സേവനം',
    en: 'e.g. Vehicle RC Transfer / e-Seva',
    hi: 'जैसे: वाहन RC ट्रांसफर / ई-सेवा',
  },
  commentLabel: {
    ml: 'നിങ്ങളുടെ അഭിപ്രായം *',
    en: 'Your Review *',
    hi: 'आपकी समीक्षा *',
  },
  commentPlaceholder: {
    ml: 'Rootsync-നെക്കുറിച്ചുള്ള നിങ്ങളുടെ അനുഭവം എഴുതുക...',
    en: 'Share your experience with Rootsync...',
    hi: 'Rootsync के साथ अपना अनुभव साझा करें...',
  },
  submitRatingBtn: {
    ml: 'സ്റ്റാർ റേറ്റിംഗ് സമർപ്പിക്കുക',
    en: 'Submit Star Rating',
    hi: 'स्टार रेटिंग सबमिट करें',
  },
  thankYouMsg: {
    ml: 'നിങ്ങളുടെ വിലയേറിയ സ്റ്റാർ റേറ്റിംഗിന് നന്ദി! റേറ്റിംഗ് ലിസ്റ്റിൽ ചേർത്തിട്ടുണ്ട്.',
    en: 'Thank you for rating Rootsync! Your star rating is now published below.',
    hi: 'आपकी रेटिंग के लिए धन्यवाद! आपकी समीक्षा नीचे जोड़ दी गई है।',
  },
  errLogin: {
    ml: 'ദയവായി പേര്, രാജ്യം, ഇമെയിൽ/ഫോൺ എന്നിവ നൽകുക.',
    en: 'Please enter your name, city/country, and email or phone.',
    hi: 'कृपया अपना नाम, शहर/देश और ईमेल या फोन दर्ज करें।',
  },
  errComment: {
    ml: 'ദയവായി ഒരു ചെറിയ അഭിപ്രായം കൂടി എഴുതുക.',
    en: 'Please write a short comment along with your star rating.',
    hi: 'कृपया स्टार रेटिंग के साथ एक संक्षिप्त टिप्पणी भी लिखें।',
  },
};

export function RatingsSection({ lang, reviews, onAddReview }: RatingsSectionProps) {
  const [client, setClient] = useState<SignedInClient | null>(() => {
    try {
      const saved = window.localStorage.getItem(CLIENT_SESSION_KEY);
      if (saved) {
        return JSON.parse(saved) as SignedInClient;
      }
    } catch {
      // Ignore storage error
    }
    return null;
  });

  const [loginName, setLoginName] = useState('');
  const [loginCountry, setLoginCountry] = useState('');
  const [loginContact, setLoginContact] = useState('');
  const [loginError, setLoginError] = useState('');

  const [stars, setStars] = useState<number>(5);
  const [hoverStars, setHoverStars] = useState<number>(0);
  const [workContext, setWorkContext] = useState('');
  const [comment, setComment] = useState('');
  const [ratingError, setRatingError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (
      loginName.trim().length < 2 ||
      loginCountry.trim().length < 2 ||
      loginContact.trim().length < 5
    ) {
      setLoginError(COPY.errLogin[lang]);
      return;
    }

    const nextClient: SignedInClient = {
      name: loginName.trim(),
      country: loginCountry.trim(),
      contact: loginContact.trim(),
    };
    setClient(nextClient);
    try {
      window.localStorage.setItem(CLIENT_SESSION_KEY, JSON.stringify(nextClient));
    } catch {
      // Ignore storage error
    }
  };

  const handleSignOut = () => {
    setClient(null);
    setSubmittedNotice(false);
    try {
      window.localStorage.removeItem(CLIENT_SESSION_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const handleRatingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!client) return;
    setRatingError('');

    if (comment.trim().length < 5) {
      setRatingError(COPY.errComment[lang]);
      return;
    }

    const contextText =
      workContext.trim() ||
      (lang === 'ml'
        ? 'പ്രവാസി ഡോക്യുമെന്റ് ക്ലിയറൻസ്'
        : lang === 'hi'
          ? 'प्रवासी दस्तावेज़ क्लियरेंस'
          : 'NRI Document Clearance');

    const newReview: ClientReview = {
      id: `rev-${Date.now()}`,
      authorName: client.name,
      location: client.country,
      roleOrContext: {
        ml: contextText,
        en: contextText,
        hi: contextText,
      },
      rating: stars,
      date: 'Dec 2026',
      comment: {
        ml: comment.trim(),
        en: comment.trim(),
        hi: comment.trim(),
      },
    };

    onAddReview(newReview);
    setComment('');
    setWorkContext('');
    setStars(5);
    setSubmittedNotice(true);
  };

  return (
    <section id="reviews" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0E8A4E]">
              {COMPANY_COPY.reviewsSection.eyebrow[lang]}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {COMPANY_COPY.reviewsSection.heading[lang]}
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              {COMPANY_COPY.reviewsSection.subtitle[lang]}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl px-6 py-4 flex items-center gap-5 shrink-0">
            <div>
              <p className="text-xs text-slate-500">{COPY.avgLabel[lang]}</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-[#0B3B70]">
                {avgRating} <span className="text-base font-normal text-slate-400">/ 5.0</span>
              </p>
            </div>
            <div className="border-l border-slate-200 pl-5 space-y-1">
              <div className="flex items-center gap-1" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-600">{COPY.basedOn[lang](reviews.length)}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="p-6 rounded-xl border border-slate-200 bg-white space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#0B3B70]">{rev.authorName}</h3>
                    <p className="text-xs text-slate-500">
                      {rev.location} · {rev.roleOrContext[lang]} · {rev.date}
                    </p>
                  </div>

                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${rev.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`w-4 h-4 ${
                          n <= rev.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{rev.comment[lang]}</p>
              </article>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
            {!client ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0E8A4E]">
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                  <span>{COPY.loginBoxTitle[lang]}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {COPY.loginBoxDesc[lang]}
                </p>

                <div>
                  <label
                    htmlFor="login-name"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    {COPY.nameLabel[lang]}
                  </label>
                  <input
                    id="login-name"
                    type="text"
                    required
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    placeholder={COPY.namePlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#0B3B70] min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="login-country"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    {COPY.countryLabel[lang]}
                  </label>
                  <input
                    id="login-country"
                    type="text"
                    required
                    value={loginCountry}
                    onChange={(e) => setLoginCountry(e.target.value)}
                    placeholder={COPY.countryPlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#0B3B70] min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="login-contact"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    {COPY.contactLabel[lang]}
                  </label>
                  <input
                    id="login-contact"
                    type="text"
                    required
                    value={loginContact}
                    onChange={(e) => setLoginContact(e.target.value)}
                    placeholder={COPY.contactPlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#0B3B70] min-h-[44px]"
                  />
                </div>

                {loginError && (
                  <p className="text-xs font-medium text-red-700" role="alert">
                    {loginError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B3B70] hover:bg-[#082C54] rounded-lg transition-colors min-h-[44px] cursor-pointer"
                >
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                  <span>{COPY.signInBtn[lang]}</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleRatingSubmit} className="space-y-4" noValidate>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <UserCheck className="w-4 h-4 text-[#0E8A4E] shrink-0" aria-hidden="true" />
                    <span>
                      {COPY.signedInAs[lang]}{' '}
                      <strong className="text-[#0B3B70]">{client.name}</strong> ({client.country})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{COPY.signOutBtn[lang]}</span>
                  </button>
                </div>

                {submittedNotice && (
                  <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-900">
                    {COPY.thankYouMsg[lang]}
                  </div>
                )}

                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-2">
                    {COPY.selectStars[lang]}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => {
                      const active = n <= (hoverStars || stars);
                      return (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setStars(n)}
                          onMouseEnter={() => setHoverStars(n)}
                          onMouseLeave={() => setHoverStars(0)}
                          aria-label={`${n} stars`}
                          className="p-1.5 rounded-md hover:bg-slate-100 cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              active ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="ml-2 text-sm font-mono font-semibold text-slate-700">
                      {stars}.0 / 5.0
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rate-context"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    {COPY.workTypeLabel[lang]}
                  </label>
                  <input
                    id="rate-context"
                    type="text"
                    value={workContext}
                    onChange={(e) => setWorkContext(e.target.value)}
                    placeholder={COPY.workTypePlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#0B3B70] min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rate-comment"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    {COPY.commentLabel[lang]}
                  </label>
                  <textarea
                    id="rate-comment"
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={COPY.commentPlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#0B3B70]"
                  />
                </div>

                {ratingError && (
                  <p className="text-xs font-medium text-red-700" role="alert">
                    {ratingError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E8A4E] hover:bg-[#0B7140] rounded-lg transition-colors min-h-[44px] cursor-pointer"
                >
                  <Star className="w-4 h-4" aria-hidden="true" />
                  <span>{COPY.submitRatingBtn[lang]}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
