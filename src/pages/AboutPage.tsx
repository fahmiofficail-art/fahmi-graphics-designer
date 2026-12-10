import { ArrowRight, CheckCircle2, Globe2, ShieldCheck, Sparkles } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { useApp } from '../context/AppContext.tsx';

export function AboutPage() {
  const { navigate, settings, t, pickLocalized, buildWhatsAppUrl } = useApp();

  const business = settings?.business;
  const content = settings?.content;
  const aboutIntro = content
    ? pickLocalized(content as unknown as Record<string, unknown>, 'about_intro')
    : '';
  const indiaBanner = content
    ? pickLocalized(content as unknown as Record<string, unknown>, 'india_banner')
    : '';

  const audiences = [
    t('about.audience.madrasas'),
    t('about.audience.makatib'),
    t('about.audience.islamic_orgs'),
    t('about.audience.schools'),
    t('about.audience.ed_orgs'),
    t('about.audience.publishers'),
    t('about.audience.individuals'),
  ];

  const pillars = [
    {
      num: '01',
      title: t('about.pillar.1.title'),
      desc: t('about.pillar.1.desc'),
    },
    {
      num: '02',
      title: t('about.pillar.2.title'),
      desc: t('about.pillar.2.desc'),
    },
    {
      num: '03',
      title: t('about.pillar.3.title'),
      desc: t('about.pillar.3.desc'),
    },
  ];

  return (
    <div className="bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="bg-[#043927] text-white py-14 sm:py-18 border-b border-[#C99A3E]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold text-[#E2C07D]">
            {business?.name || 'FAHMI GRAPHICS & DESIGNER'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold max-w-3xl [text-wrap:balance]">
            {t('about.title')}
          </h1>
          <p className="text-base sm:text-lg text-[#FAF8F4]/85 max-w-3xl leading-relaxed">
            {aboutIntro}
          </p>
        </div>
      </section>

      {/* Studio Craft & Audience */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#064E3B]">
              {t('about.who_we_serve')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {audiences.map((aud) => (
                <div
                  key={aud}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#E5DFD3]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#17201C]">{aud}</span>
                </div>
              ))}
            </div>
            <div className="p-5 rounded-xl bg-[#064E3B]/5 border border-[#064E3B]/20 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#B4832E] shrink-0 mt-0.5" />
              <p className="text-sm text-[#064E3B] font-medium leading-relaxed">
                {t('policy.madrasa_note')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-[#E5DFD3] aspect-[4/3] bg-white">
              <ResilientImage
                src={business?.aboutBannerUrl || '/src/assets/images/madrasa_publishing_craft_1796870123937.jpg'}
                alt="FAHMI GRAPHICS Islamic Book Composition"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#E5DFD3] aspect-[16/9] bg-white">
              <ResilientImage
                src={business?.printingBannerUrl || '/src/assets/images/printing_press_production_1796870125490.jpg'}
                alt="FAHMI GRAPHICS Printing Press Production"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="py-16 bg-white border-y border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#064E3B] mb-10">
            {t('about.pillars_title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p) => (
              <div
                key={p.num}
                className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#E5DFD3] space-y-3"
              >
                <span className="font-mono-tabular text-sm font-bold text-[#B4832E]">{p.num}</span>
                <h3 className="font-display text-xl font-bold text-[#064E3B]">{p.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* India-Wide Dispatch */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#043927] text-white p-8 sm:p-10 space-y-5 border border-[#C99A3E]/40">
            <div className="flex items-center gap-3 text-[#E2C07D]">
              <Globe2 className="w-6 h-6" />
              <span className="text-sm font-semibold">{indiaBanner}</span>
            </div>
            <p className="text-base text-[#FAF8F4]/90 leading-relaxed">{t('about.india_dispatch')}</p>
            <div className="flex items-start gap-2.5 text-sm text-[#E2C07D]/95">
              <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{t('home.manuscript_body')}</span>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/quote')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C99A3E] hover:bg-[#B4832E] text-[#17201C] text-sm font-semibold"
              >
                <span>{t('cta.quote')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium"
              >
                {t('cta.whatsapp')}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
