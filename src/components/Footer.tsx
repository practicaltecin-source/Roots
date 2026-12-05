import {
  COMPANY_COPY,
  DESK_DISPLAY_PHONE,
  DESK_EMAIL,
  DESK_INSTAGRAM_HANDLE,
  DESK_INSTAGRAM_URL,
  Language,
  LOGO_IMAGE,
} from '../data/content';

interface FooterProps {
  lang: Language;
}

const COPY = {
  tagline: {
    ml: 'വിദേശത്ത് നിന്ന് നാട്ടിലെ എല്ലാ ഡോക്യുമെന്റ് & വാഹന വർക്കുകൾക്കുമുള്ള വിശ്വസ്ത പങ്കാളി',
    en: 'Your Work. Back Home. Trusted Indian Document & Vehicle Clearance Partner for NRIs',
    hi: 'Your Work. Back Home. प्रवासियों के लिए विश्वसनीय भारतीय दस्तावेज़ एवं वाहन कार्य सेवा',
  },
  disclaimer: {
    ml: 'സ്വതന്ത്ര ഡോക്യുമെന്റ് ഫെസിലിറ്റേഷൻ സ്ഥാപനം — ഔദ്യോഗിക സർക്കാർ പോർട്ടലുകൾ വഴി സേവനം നൽകുന്നു.',
    en: 'Independent documentation facilitation company operating via official Indian government portals.',
    hi: 'आधिकारिक भारतीय सरकारी पोर्टलों के माध्यम से संचालित स्वतंत्र दस्तावेज़ सुविधा कंपनी।',
  },
};

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-lg overflow-hidden border border-slate-200 bg-white shrink-0 block">
              <img
                src={LOGO_IMAGE}
                alt="Rootsync emblem"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_20%] scale-125"
              />
            </span>
            <div>
              <p className="text-base font-bold">
                <span className="text-[#0B3B70]">Root</span>
                <span className="text-[#0E8A4E]">sync</span>
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{COPY.tagline[lang]}</p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#about" className="hover:text-[#0B3B70]">
              {COMPANY_COPY.nav.about[lang]}
            </a>
            <a href="#services" className="hover:text-[#0B3B70]">
              {COMPANY_COPY.nav.services[lang]}
            </a>
            <a href="#reviews" className="hover:text-[#0B3B70]">
              {COMPANY_COPY.nav.reviews[lang]}
            </a>
            <a href="#contact" className="hover:text-[#0B3B70]">
              {COMPANY_COPY.nav.contact[lang]}
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © 2026 {COMPANY_COPY.brand}. {COPY.disclaimer[lang]}
          </p>
          <div className="flex flex-wrap items-center gap-3 font-mono">
            <a
              href={`tel:${DESK_DISPLAY_PHONE.replace(/\s+/g, '')}`}
              className="hover:text-[#0B3B70]"
            >
              {DESK_DISPLAY_PHONE}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={DESK_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0B3B70]"
            >
              {DESK_INSTAGRAM_HANDLE}
            </a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${DESK_EMAIL}`} className="hover:text-[#0B3B70]">
              {DESK_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
