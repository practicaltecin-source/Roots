import { COMPANY_COPY, Language, SERVICES_OVERVIEW } from '../data/content';

interface ServicesOverviewSectionProps {
  lang: Language;
}

export function ServicesOverviewSection({ lang }: ServicesOverviewSectionProps) {
  return (
    <section id="services" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0E8A4E]">
            {COMPANY_COPY.servicesSection.eyebrow[lang]}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {COMPANY_COPY.servicesSection.heading[lang]}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {COMPANY_COPY.servicesSection.description[lang]}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_OVERVIEW.map((service) => (
            <article
              key={service.id}
              className="p-6 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-[#0B3B70]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="font-mono tabular-nums text-xs font-semibold text-[#0E8A4E]">
                  {service.index}.
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#0B3B70] leading-snug">
                  {service.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {service.summary[lang]}
                </p>
              </div>

              <p className="mt-5 pt-3.5 border-t border-slate-200 text-xs font-medium text-slate-500">
                {service.examples[lang]}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
