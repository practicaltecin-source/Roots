import { ArrowRight, Globe, Star } from 'lucide-react';
import { COMPANY_COPY, HERO_IMAGE, Language, LOGO_IMAGE } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

const LANG_OPTIONS: { id: Language; label: string }[] = [
  { id: 'ml', label: 'മലയാളം' },
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी' },
];

export function HeroSection({ lang, onChangeLang }: HeroSectionProps) {
  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 lg:pt-8 lg:pb-20">
        {/* Clean top workspace bar: Kicker + Language Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-slate-200/80">
          <p className="text-xs sm:text-sm font-medium text-slate-600">
            {COMPANY_COPY.hero.kicker[lang]}
          </p>

          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="w-4 h-4 text-slate-500 ml-2 mr-1 shrink-0" aria-hidden="true" />
            {LANG_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => onChangeLang(option.id)}
                aria-pressed={lang === option.id}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === option.id
                    ? 'bg-white text-[#0B3B70] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Clean Company Hero (No employee stat clutter on main landing view) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              {/* Official Rootsync Brand Showcase Card */}
              <div className="mb-7 inline-flex items-center gap-5 p-3.5 pr-6 rounded-xl border border-slate-200 bg-slate-50/70">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-white border border-slate-200 p-1.5 shrink-0 flex items-center justify-center">
                  <ResilientImage
                    src={LOGO_IMAGE}
                    alt="Rootsync – Your Work. Back Home."
                    fallbackTitle="Rootsync"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold tracking-tight">
                    <span className="text-[#0B3B70]">Root</span>
                    <span className="text-[#0E8A4E]">sync</span>
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">
                    {COMPANY_COPY.slogan[lang]}
                  </p>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 leading-[1.2] max-w-2xl">
                {COMPANY_COPY.hero.headline[lang]}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {COMPANY_COPY.hero.subheadline[lang]}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#0E8A4E] hover:bg-[#0B7140] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>{COMPANY_COPY.hero.primaryCta[lang]}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#reviews"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0B3B70] hover:text-slate-900 border border-slate-300 hover:border-slate-400 bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Star className="w-4 h-4 text-amber-500" aria-hidden="true" />
                <span>{COMPANY_COPY.hero.secondaryCta[lang]}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[300px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={HERO_IMAGE}
                alt={
                  lang === 'ml'
                    ? 'ഇന്ത്യയിലെ Rootsync ഡോക്യുമെന്റ് ഫെസിലിറ്റേഷൻ ഡെസ്ക്'
                    : lang === 'hi'
                      ? 'भारतीय Rootsync दस्तावेज़ सुविधा डेस्क'
                      : 'Rootsync Indian documentation facilitation desk'
                }
                fallbackTitle="Rootsync"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/50 to-transparent p-5">
                <p className="text-xs sm:text-sm text-slate-100 leading-snug">
                  {COMPANY_COPY.hero.imageCaption[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
