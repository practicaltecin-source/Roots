import { Car, FileCheck2, PhoneCall } from 'lucide-react';
import {
  ATTESTATION_IMAGE,
  COMPANY_COPY,
  COURIER_IMAGE,
  ESEVA_IMAGE,
  Language,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  lang: Language;
}

const IMAGE_CAPTIONS = {
  eseva: {
    ml: 'ഇ-സേവന & ഡിജിറ്റൽ പോർട്ടൽ ഫയലിംഗ് ഡെസ്ക്',
    en: 'Online e-Seva & Portal Filing Desk',
    hi: 'ई-सेवा एवं ऑनलाइन पोर्टल फाइलिंग डेस्क',
  },
  attestation: {
    ml: 'രേഖാ പരിശോധന, സീൽ & സാക്ഷ്യപ്പെടുത്തൽ',
    en: 'Document Verification & Attestation Unit',
    hi: 'दस्तावेज़ सत्यापन एवं अटेस्टेशन यूनिट',
  },
  courier: {
    ml: 'വിദേശത്തേക്കുള്ള സുരക്ഷിത കൊറിയർ വിഭാഗം',
    en: 'International Sealed Courier Dispatch',
    hi: 'सुरक्षित इंटरनेशनल कूरियर डिस्पैच',
  },
};

export function AboutSection({ lang }: AboutSectionProps) {
  const icons = [FileCheck2, Car, PhoneCall];

  return (
    <section id="about" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Company Narrative & Trust Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#0E8A4E]">
                {COMPANY_COPY.about.eyebrow[lang]}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug">
                {COMPANY_COPY.about.heading[lang]}
              </h2>
            </div>

            <div className="space-y-4 text-base text-slate-600 leading-relaxed">
              {COMPANY_COPY.about.paragraphs[lang].map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-5 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-slate-200">
              {COMPANY_COPY.about.pillars.map((pillar, idx) => {
                const Icon = icons[idx] ?? FileCheck2;
                return (
                  <div key={idx} className="space-y-1.5">
                    <Icon className="w-5 h-5 text-[#0E8A4E]" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-slate-900">
                      {pillar.title[lang]}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {pillar.text[lang]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Documentary Visual Proof */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="col-span-2 rounded-xl overflow-hidden border border-slate-200 bg-white">
              <div className="aspect-[16/10] bg-slate-100">
                <ResilientImage
                  src={ESEVA_IMAGE}
                  alt={IMAGE_CAPTIONS.eseva[lang]}
                  fallbackTitle={IMAGE_CAPTIONS.eseva[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="px-4 py-3 text-xs font-medium text-slate-700 border-t border-slate-100">
                {IMAGE_CAPTIONS.eseva[lang]}
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
              <div className="aspect-[4/3] bg-slate-100">
                <ResilientImage
                  src={ATTESTATION_IMAGE}
                  alt={IMAGE_CAPTIONS.attestation[lang]}
                  fallbackTitle={IMAGE_CAPTIONS.attestation[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="px-3.5 py-2.5 text-xs font-medium text-slate-700 border-t border-slate-100">
                {IMAGE_CAPTIONS.attestation[lang]}
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
              <div className="aspect-[4/3] bg-slate-100">
                <ResilientImage
                  src={COURIER_IMAGE}
                  alt={IMAGE_CAPTIONS.courier[lang]}
                  fallbackTitle={IMAGE_CAPTIONS.courier[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="px-3.5 py-2.5 text-xs font-medium text-slate-700 border-t border-slate-100">
                {IMAGE_CAPTIONS.courier[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
