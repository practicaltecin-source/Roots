import { ExternalLink, Instagram, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import {
  COMPANY_COPY,
  DESK_DISPLAY_PHONE,
  DESK_EMAIL,
  DESK_INSTAGRAM_HANDLE,
  DESK_INSTAGRAM_URL,
  DESK_WHATSAPP_NUMBER,
  Language,
} from '../data/content';

interface ContactSectionProps {
  lang: Language;
}

const COPY = {
  phoneLabel: {
    ml: 'ഫോൺ & വാട്സ്ആപ്പ് നമ്പർ',
    en: 'Phone & WhatsApp Desk',
    hi: 'फोन एवं व्हाट्सएप नंबर',
  },
  phoneDesc: {
    ml: 'ഡോക്യുമെന്റ് വിവരങ്ങൾ ചോദിക്കാനും അയക്കാനും നേരിട്ട് വിളിക്കുകയോ വാട്സ്ആപ്പ് ചെയ്യുകയോ ചെയ്യാം.',
    en: 'Call or message on WhatsApp directly to share your document or vehicle requirement.',
    hi: 'दस्तावेज़ या वाहन संबंधी कार्य के लिए सीधे कॉल या व्हाट्सएप करें।',
  },
  whatsappCta: {
    ml: 'വാട്സ്ആപ്പിൽ ബന്ധപ്പെടുക',
    en: 'Message on WhatsApp',
    hi: 'व्हाट्सएप पर संदेश भेजें',
  },
  instagramLabel: {
    ml: 'ഇൻസ്റ്റാഗ്രാം പേജ്',
    en: 'Official Instagram',
    hi: 'आधिकारिक इंस्टाग्राम',
  },
  instagramDesc: {
    ml: 'ഞങ്ങളുടെ പുതിയ അപ്ഡേറ്റുകളും പ്രവാസി സേവന വിവരങ്ങളും ഇൻസ്റ്റാഗ്രാമിൽ കാണാം.',
    en: 'Follow our official updates, documentation tips, and client stories on Instagram.',
    hi: 'हमारे नए अपडेट और प्रवासी सेवा जानकारी इंस्टाग्राम पर देखें।',
  },
  instagramCta: {
    ml: 'ഇൻസ്റ്റാഗ്രാം തുറക്കുക',
    en: 'Visit Instagram',
    hi: 'इंस्टाग्राम खोलें',
  },
  officeLabel: {
    ml: 'ഇന്ത്യ കോർഡിനേഷൻ ഓഫീസ്',
    en: 'India Coordination Office',
    hi: 'भारत समन्वय कार्यालय',
  },
  officeAddress: {
    ml: 'Rootsync · എം.ജി റോഡ്, എറണാകുളം & തൃശൂർ, കേരളം, ഇന്ത്യ',
    en: 'Rootsync · MG Road, Ernakulam & Thrissur, Kerala, India',
    hi: 'Rootsync · एम.जी रोड, एर्नाकुलम एवं त्रिशूर, केरल, भारत',
  },
  officeHours: {
    ml: 'തിങ്കൾ – ശനി · 09:30 AM – 06:30 PM IST',
    en: 'Mon – Sat · 09:30 AM – 06:30 PM IST',
    hi: 'सोमवार – शनिवार · 09:30 AM – 06:30 PM IST',
  },
};

export function ContactSection({ lang }: ContactSectionProps) {
  return (
    <section id="contact" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#0E8A4E]">
            {COMPANY_COPY.contactSection.eyebrow[lang]}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {COMPANY_COPY.contactSection.heading[lang]}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0E8A4E]">
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{COPY.phoneLabel[lang]}</span>
              </div>
              <p className="mt-3 text-xl font-bold font-mono text-[#0B3B70]">
                <a
                  href={`tel:${DESK_DISPLAY_PHONE.replace(/\s+/g, '')}`}
                  className="hover:text-[#0E8A4E]"
                >
                  {DESK_DISPLAY_PHONE}
                </a>
              </p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {COPY.phoneDesc[lang]}
              </p>
            </div>

            <div className="mt-6">
              <a
                href={`https://wa.me/${DESK_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0E8A4E] hover:bg-[#0B7140] rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>{COPY.whatsappCta[lang]}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0E8A4E]">
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{COPY.instagramLabel[lang]}</span>
              </div>
              <p className="mt-3 text-xl font-bold font-mono text-[#0B3B70]">
                {DESK_INSTAGRAM_HANDLE}
              </p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {COPY.instagramDesc[lang]}
              </p>
            </div>

            <div className="mt-6">
              <a
                href={DESK_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B3B70] bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
              >
                <Instagram className="w-4 h-4 text-[#0E8A4E]" aria-hidden="true" />
                <span>{COPY.instagramCta[lang]}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0E8A4E]">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{COPY.officeLabel[lang]}</span>
              </div>
              <p className="mt-3 text-base font-semibold text-[#0B3B70] leading-snug">
                {COPY.officeAddress[lang]}
              </p>
              <p className="mt-2 text-xs font-mono text-slate-600">{COPY.officeHours[lang]}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200">
              <a
                href={`mailto:${DESK_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm font-mono font-medium text-[#0B3B70] hover:text-[#0E8A4E]"
              >
                <Mail className="w-4 h-4 text-[#0E8A4E]" aria-hidden="true" />
                <span>{DESK_EMAIL}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
