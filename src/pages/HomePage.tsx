import { ArrowRight, BookOpenCheck, CheckCircle2, Globe2, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { useApp } from '../context/AppContext.tsx';

export function HomePage() {
  const {
    lang,
    navigate,
    settings,
    categories,
    services,
    portfolio,
    t,
    pickLocalized,
    getPortfolioCategoryLabel,
    buildWhatsAppUrl,
  } = useApp();

  const content = settings?.content;
  const business = settings?.business;

  const heroHeading = content
    ? pickLocalized(content as unknown as Record<string, unknown>, 'hero_heading')
    : 'Your Trusted Partner for Professional Designing, Printing & Islamic Publishing';
  const heroSub = content
    ? pickLocalized(content as unknown as Record<string, unknown>, 'hero_sub')
    : '';
  const indiaBanner = content
    ? pickLocalized(content as unknown as Record<string, unknown>, 'india_banner')
    : 'We accept design, typing and printing orders from all parts of India.';
  const aboutIntro = content
    ? pickLocalized(content as unknown as Record<string, unknown>, 'about_intro')
    : '';

  const heroImg = business?.heroBannerUrl || '/src/assets/images/hero_studio_showcase_1796870123180.jpg';
  const aboutImg = business?.aboutBannerUrl || '/src/assets/images/madrasa_publishing_craft_1796870123937.jpg';
  const printingImg = business?.printingBannerUrl || '/src/assets/images/printing_press_production_1796870125490.jpg';
  const mobile = business?.mobile || '9630276721';

  const featuredPortfolio = portfolio.filter((p) => p.featured === 1).slice(0, 6);
  const featuredServices = services.filter((s) => s.featured === 1).slice(0, 6);

  const audienceList = [
    t('about.audience.madrasas'),
    t('about.audience.makatib'),
    t('about.audience.islamic_orgs'),
    t('about.audience.schools'),
    t('about.audience.ed_orgs'),
    t('about.audience.publishers'),
    t('about.audience.individuals'),
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#043927] text-[#FAF8F4] overflow-hidden border-b border-[#C99A3E]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Typographic Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center space-y-6"
            >
              <p className="text-xs sm:text-sm font-medium text-[#E2C07D] tracking-wide">
                {business?.name || 'FAHMI GRAPHICS & DESIGNER'} · {t('home.kicker')}
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-tight text-white leading-[1.15] [text-wrap:balance]">
                {heroHeading}
              </h1>

              <p className="text-base sm:text-lg text-[#FAF8F4]/85 max-w-2xl leading-relaxed">
                {heroSub}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/quote')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C99A3E] hover:bg-[#B4832E] text-[#17201C] font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t('cta.quote')}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-medium text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t('cta.explore')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/portfolio')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#C99A3E]/50 hover:bg-[#C99A3E]/15 text-[#E2C07D] font-medium text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t('cta.work')}</span>
                </button>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#047857] hover:bg-[#059669] text-white font-medium text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t('cta.whatsapp')}</span>
                </a>
              </div>
            </motion.div>

            {/* Right Showcase Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex"
            >
              <div className="w-full rounded-2xl overflow-hidden border border-[#C99A3E]/40 shadow-2xl bg-[#064E3B] min-h-[280px] lg:min-h-[420px]">
                <ResilientImage
                  src={heroImg}
                  alt="FAHMI GRAPHICS & DESIGNER Studio, Printing & Islamic Publishing"
                  fallbackTitle="FAHMI GRAPHICS & DESIGNER"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width India-Wide Trust Strip */}
        <div className="bg-[#032D1F] border-t border-[#C99A3E]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center text-sm">
            <div className="flex items-center gap-2.5 text-[#E2C07D] font-medium">
              <Globe2 className="w-4 h-4 shrink-0" />
              <span>{indiaBanner}</span>
            </div>
            <div className="text-[#FAF8F4]/85 text-xs sm:text-sm md:text-center">
              {t('policy.madrasa_note')}
            </div>
            <div className="flex items-center md:justify-end gap-4 text-xs sm:text-sm">
              <a
                href={`tel:+91${mobile.replace(/\D/g, '')}`}
                className="inline-flex items-center gap-1.5 text-white hover:text-[#E2C07D] font-mono-tabular"
                dir="ltr"
              >
                <Phone className="w-3.5 h-3.5 text-[#C99A3E]" />
                <span>+91 {mobile}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About & Who We Serve Section */}
      <section className="py-16 lg:py-22 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E5DFD3] bg-white shadow-sm aspect-[4/3]">
                <ResilientImage
                  src={aboutImg}
                  alt="Islamic Book Composition and Binding Craft"
                  fallbackTitle="Islamic Publishing & Composition"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#047857] tracking-wide">
                  {t('nav.about')} · {business?.name || 'FAHMI GRAPHICS & DESIGNER'}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#064E3B] [text-wrap:balance]">
                  {t('about.title')}
                </h2>
              </div>

              <p className="text-base text-[#374151] leading-relaxed">{aboutIntro}</p>

              <div className="pt-2">
                <h3 className="text-sm font-semibold text-[#064E3B] mb-3">
                  {t('about.who_we_serve')}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {audienceList.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-[#17201C]">
                      <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#064E3B] hover:bg-[#047857] text-white text-sm font-medium transition-colors"
                >
                  <span>{t('nav.about')}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 7 Service Categories */}
      <section className="py-16 lg:py-22 bg-white border-y border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[#B4832E] tracking-wide">
                {t('nav.services')}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#064E3B] [text-wrap:balance]">
                {t('home.services_heading')}
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563]">{t('home.services_sub')}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#064E3B] text-[#064E3B] hover:bg-[#064E3B] hover:text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 self-start"
            >
              <span>{t('nav.all_services')}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, idx) => {
              const catCount = services.filter((s) => s.category_id === cat.id).length;
              const isWide = idx === 0;
              return (
                <article
                  key={cat.id}
                  onClick={() => navigate(`/services/${cat.slug}`)}
                  className={`group cursor-pointer rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] hover:bg-white hover:border-[#047857]/50 transition-all overflow-hidden flex flex-col ${
                    isWide ? 'md:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div className={`${isWide ? 'lg:col-span-5 h-60 lg:h-full' : 'h-48'} overflow-hidden`}>
                    <ResilientImage
                      src={cat.image_url}
                      alt={pickLocalized(cat as unknown as Record<string, unknown>, 'title')}
                      fallbackTitle={pickLocalized(cat as unknown as Record<string, unknown>, 'title')}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className={`${isWide ? 'lg:col-span-7' : ''} p-6 flex flex-col justify-between gap-4 flex-1`}>
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                        <span className="font-mono-tabular font-semibold text-[#B4832E]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">
                          {catCount} {t('services.count_items')}
                        </span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#064E3B] group-hover:text-[#047857] transition-colors">
                        {pickLocalized(cat as unknown as Record<string, unknown>, 'title')}
                      </h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed">
                        {pickLocalized(cat as unknown as Record<string, unknown>, 'description')}
                      </p>
                    </div>
                    <div className="pt-2 flex items-center gap-2 text-sm font-semibold text-[#047857]">
                      <span>{t('cta.explore')}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Popular Services Strip */}
      {featuredServices.length > 0 && (
        <section className="py-14 bg-[#FAF8F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#064E3B] mb-8">
              {t('home.featured_services')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredServices.map((svc) => {
                const cat = categories.find((c) => c.id === svc.category_id);
                const title = pickLocalized(svc as unknown as Record<string, unknown>, 'title');
                const desc = pickLocalized(svc as unknown as Record<string, unknown>, 'description');
                return (
                  <div
                    key={svc.id}
                    className="rounded-xl border border-[#E5DFD3] bg-white p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <p className="text-xs text-[#6B7280]">
                        {cat
                          ? pickLocalized(cat as unknown as Record<string, unknown>, 'title')
                          : svc.category_id}
                        {' · '}
                        <span className="text-[#047857] font-medium">
                          {svc.price_label === 'Contact for Price'
                            ? t('services.price_contact')
                            : svc.price_label}
                        </span>
                      </p>
                      <h3 className="font-semibold text-base text-[#17201C]">{title}</h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed">{desc}</p>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-[#F3EFE6]">
                      <button
                        type="button"
                        onClick={() => navigate('/quote')}
                        className="px-3.5 py-2 rounded-lg bg-[#064E3B] hover:bg-[#047857] text-white text-xs font-semibold transition-colors"
                      >
                        {t('cta.request_quote')}
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          `Assalamu Alaikum! I would like a quote for: ${svc.title_en}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-lg border border-[#E5DFD3] hover:border-[#047857] text-[#064E3B] text-xs font-medium transition-colors"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Manuscript to Bound Book Publishing Highlight */}
      <section className="py-16 bg-[#064E3B] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E2C07D]">
                <BookOpenCheck className="w-4 h-4" />
                <span>
                  {lang === 'ur'
                    ? 'اسلامی کتب کی کمپوزنگ و پبلشنگ'
                    : lang === 'hi'
                    ? 'इस्लामी पुस्तक कंपोज़िंग व प्रकाशन'
                    : 'Islamic Books & Publishing'}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white [text-wrap:balance]">
                {t('home.manuscript_title')}
              </h2>
              <p className="text-base text-[#FAF8F4]/85 leading-relaxed">{t('home.manuscript_body')}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/services/islamic-books')}
                  className="px-5 py-2.5 rounded-lg bg-[#C99A3E] hover:bg-[#B4832E] text-[#17201C] text-sm font-semibold transition-colors"
                >
                  {t('cta.explore')}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/quote')}
                  className="px-5 py-2.5 rounded-lg border border-white/30 hover:bg-white/10 text-white text-sm font-medium transition-colors"
                >
                  {t('cta.request_quote')}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#C99A3E]/40 aspect-[4/3]">
                <ResilientImage
                  src={printingImg}
                  alt="Commercial Book and Flex Printing Press"
                  fallbackTitle="Book & Commercial Printing"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Portfolio Showcase */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[#B4832E]">{t('nav.portfolio')}</p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#064E3B]">
                {t('home.portfolio_heading')}
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563]">{t('home.portfolio_sub')}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/portfolio')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#064E3B] hover:bg-[#047857] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 self-start"
            >
              <span>{t('cta.work')}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPortfolio.map((item) => (
              <article
                key={item.id}
                onClick={() => navigate('/portfolio')}
                className="group cursor-pointer rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] overflow-hidden flex flex-col hover:border-[#047857]/50 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFECE5]">
                  <ResilientImage
                    src={item.image_url}
                    alt={pickLocalized(item as unknown as Record<string, unknown>, 'title')}
                    fallbackTitle={getPortfolioCategoryLabel(item.category)}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#6B7280]">
                      <span>{getPortfolioCategoryLabel(item.category)}</span>
                      <span aria-hidden="true"> · </span>
                      <span className={item.is_sample ? 'text-[#B4832E] font-medium' : 'text-[#047857] font-medium'}>
                        {item.is_sample ? t('portfolio.sample_label') : t('portfolio.genuine_label')}
                      </span>
                    </p>
                    <h3 className="font-semibold text-base text-[#17201C] group-hover:text-[#064E3B]">
                      {pickLocalized(item as unknown as Record<string, unknown>, 'title')}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4B5563] line-clamp-2">
                      {pickLocalized(item as unknown as Record<string, unknown>, 'description')}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
