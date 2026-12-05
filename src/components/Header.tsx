import { useEffect, useState } from 'react';
import { ArrowUpRight, Instagram, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import {
  COMPANY_COPY,
  DESK_DISPLAY_PHONE,
  DESK_INSTAGRAM_HANDLE,
  DESK_INSTAGRAM_URL,
  Language,
  LOGO_IMAGE,
} from '../data/content';

interface HeaderProps {
  lang: Language;
  onGoContact: () => void;
}

export function Header({ lang, onGoContact }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { href: '#about', label: COMPANY_COPY.nav.about[lang] },
    { href: '#services', label: COMPANY_COPY.nav.services[lang] },
    { href: '#reviews', label: COMPANY_COPY.nav.reviews[lang] },
    { href: '#contact', label: COMPANY_COPY.nav.contact[lang] },
  ];

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1 (Left): Three-line menu button on the LEFT + Rootsync Logo Mark & Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="rootsync-about-drawer"
              aria-label={
                lang === 'ml'
                  ? 'എബൗട്ട് അസ് മെനു തുറക്കുക'
                  : lang === 'hi'
                    ? 'हमारे बारे में मेनू खोलें'
                    : 'Open About Us and company menu'
              }
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#0B3B70] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <a
              href="#top"
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E8A4E]"
            >
              <span className="w-9 h-9 rounded-lg overflow-hidden border border-slate-200 bg-white shrink-0 block">
                <img
                  src={LOGO_IMAGE}
                  alt="Rootsync emblem"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_20%] scale-125"
                />
              </span>
              <span className="text-xl font-bold tracking-tight whitespace-nowrap">
                <span className="text-[#0B3B70]">Root</span>
                <span className="text-[#0E8A4E]">sync</span>
              </span>
            </a>
          </div>

          {/* Zone 2 (Center): 4 concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B3B70] hover:underline underline-offset-4 decoration-[#0E8A4E] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3 (Right): 1 primary CTA button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onGoContact}
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0B3B70] hover:bg-[#082C54] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              {COMPANY_COPY.nav.cta[lang]}
            </button>
          </div>
        </div>
      </header>

      {/* Stylized Left-Side Slide-Over Drawer: About Us, Staff Credentials & Clearance Data */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]"
            onClick={closeDrawer}
            aria-hidden="true"
          />

          <aside
            id="rootsync-about-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={COMPANY_COPY.drawer.title[lang]}
            className="relative z-10 w-full max-w-md bg-white h-full overflow-y-auto border-r border-slate-200 flex flex-col justify-between"
          >
            <div>
              {/* Top Drawer Brand Bar */}
              <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50/70">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg overflow-hidden border border-slate-200 bg-white shrink-0">
                    <img
                      src={LOGO_IMAGE}
                      alt="Rootsync logo"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-0.5"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#0E8A4E]">
                      {COMPANY_COPY.drawer.badge[lang]}
                    </p>
                    <h2 className="text-base font-bold text-[#0B3B70]">
                      {COMPANY_COPY.drawer.title[lang]}
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label={
                    lang === 'ml' ? 'അടയ്ക്കുക' : lang === 'hi' ? 'बंद करें' : 'Close menu'
                  }
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* About Us Narrative */}
                <p className="text-sm text-slate-700 leading-relaxed">
                  {COMPANY_COPY.drawer.intro[lang]}
                </p>

                {/* Deep Navy Trust & Staff Credentials Card (Variety Showcase Inside Left Drawer) */}
                <div className="rounded-xl bg-[#0B3B70] text-white p-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{COMPANY_COPY.slogan[lang]}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    {COMPANY_COPY.drawerStats.map((stat) => (
                      <div
                        key={stat.value}
                        className="p-3 rounded-lg bg-white/10 border border-white/15"
                      >
                        <p className="text-xl font-bold font-mono tabular-nums text-white">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-emerald-200 leading-snug">
                          {stat.label[lang]}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-200/80 leading-snug">
                          {stat.detail[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clearance Process Inside Drawer */}
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold text-slate-500">
                    {COMPANY_COPY.drawer.clearanceStepsTitle[lang]}
                  </h3>

                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50/70 px-4">
                    {COMPANY_COPY.drawer.clearanceSteps.map((step) => (
                      <div key={step.code} className="py-3.5 flex items-start gap-3">
                        <span className="font-mono tabular-nums text-xs font-bold text-[#0E8A4E] pt-0.5 shrink-0">
                          {step.code}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-slate-900">
                            {step.title[lang]}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                            {step.text[lang]}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Navigation */}
                <div className="pt-2 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-500 mb-2">
                    {COMPANY_COPY.drawer.menuHeading[lang]}
                  </p>
                  <nav className="grid grid-cols-2 gap-2">
                    {navItems.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={closeDrawer}
                        className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      </a>
                    ))}
                  </nav>
                </div>
              </div>
            </div>

            {/* Direct Phone & Instagram Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <a
                href={`tel:${DESK_DISPLAY_PHONE.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-[#0B3B70] font-mono font-semibold hover:text-[#0E8A4E]"
              >
                <Phone className="w-4 h-4 text-[#0E8A4E]" aria-hidden="true" />
                <span>{DESK_DISPLAY_PHONE}</span>
              </a>
              <a
                href={DESK_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#0B3B70] font-mono font-semibold hover:text-[#0E8A4E]"
              >
                <Instagram className="w-4 h-4 text-[#0E8A4E]" aria-hidden="true" />
                <span>{DESK_INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
