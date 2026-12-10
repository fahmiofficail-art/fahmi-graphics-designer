import { useMemo, useState } from 'react';
import { BookOpenCheck, MessageCircle, Search } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { useApp } from '../context/AppContext.tsx';

interface ServicesPageProps {
  categorySlug?: string;
}

export function ServicesPage({ categorySlug }: ServicesPageProps) {
  const {
    navigate,
    categories,
    services,
    t,
    pickLocalized,
    buildWhatsAppUrl,
    setPrefillQuote,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');

  const activeCategory = useMemo(() => {
    if (!categorySlug) return null;
    return categories.find((c) => c.slug === categorySlug || c.id === categorySlug) || null;
  }, [categories, categorySlug]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((svc) => {
      if (activeCategory && svc.category_id !== activeCategory.id) return false;
      if (!q) return true;
      return (
        svc.title_en.toLowerCase().includes(q) ||
        svc.title_ur.toLowerCase().includes(q) ||
        svc.title_hi.toLowerCase().includes(q) ||
        svc.description_en.toLowerCase().includes(q) ||
        svc.description_ur.toLowerCase().includes(q) ||
        svc.description_hi.toLowerCase().includes(q)
      );
    });
  }, [services, activeCategory, searchQuery]);

  const handleRequestQuote = (catTitle: string, productTitle: string) => {
    setPrefillQuote({ category: catTitle, product: productTitle });
    navigate('/quote');
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#043927] text-white py-12 sm:py-16 border-b border-[#C99A3E]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold text-[#E2C07D]">
              {t('nav.services')} · FAHMI GRAPHICS &amp; DESIGNER
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold [text-wrap:balance]">
              {activeCategory
                ? pickLocalized(activeCategory as unknown as Record<string, unknown>, 'title')
                : t('home.services_heading')}
            </h1>
            <p className="text-base text-[#FAF8F4]/85 max-w-2xl leading-relaxed">
              {activeCategory
                ? pickLocalized(activeCategory as unknown as Record<string, unknown>, 'description')
                : t('home.services_sub')}
            </p>
            <p className="text-xs sm:text-sm text-[#E2C07D] pt-1">{t('policy.madrasa_note')}</p>
          </div>
          {activeCategory && (
            <div className="lg:col-span-4">
              <div className="rounded-xl overflow-hidden border border-[#C99A3E]/40 aspect-[4/3]">
                <ResilientImage
                  src={activeCategory.image_url}
                  alt={pickLocalized(activeCategory as unknown as Record<string, unknown>, 'title')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Manuscript Notice when viewing Islamic Books & Publishing */}
      {(!activeCategory || activeCategory.slug === 'islamic-books') && (
        <section className="bg-white border-b border-[#E5DFD3] py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <BookOpenCheck className="w-6 h-6 text-[#047857] shrink-0" />
            <div className="space-y-1 flex-1">
              <h2 className="text-sm font-semibold text-[#064E3B]">{t('home.manuscript_title')}</h2>
              <p className="text-xs sm:text-sm text-[#4B5563]">{t('home.manuscript_body')}</p>
            </div>
          </div>
        </section>
      )}

      {/* Filter & Search Toolbar */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#6B7280] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('services.search_placeholder')}
                className="w-full ps-10 pe-4 py-2.5 rounded-lg bg-white border border-[#E5DFD3] text-sm text-[#17201C] focus:outline-none focus:border-[#047857]"
              />
            </div>

            <div className="text-xs font-mono-tabular text-[#4B5563]">
              {filteredServices.length} {t('services.count_items')}
            </div>
          </div>

          {/* Category Switcher Tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate('/services')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                !activeCategory
                  ? 'bg-[#064E3B] text-white'
                  : 'bg-white border border-[#E5DFD3] text-[#374151] hover:border-[#047857]'
              }`}
            >
              {t('services.all_categories')}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate(`/services/${cat.slug}`)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory?.id === cat.id
                    ? 'bg-[#064E3B] text-white'
                    : 'bg-white border border-[#E5DFD3] text-[#374151] hover:border-[#047857]'
                }`}
              >
                {pickLocalized(cat as unknown as Record<string, unknown>, 'title')}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          {filteredServices.length === 0 ? (
            <div className="rounded-2xl border border-[#E5DFD3] bg-white p-12 text-center space-y-3">
              <p className="text-sm text-[#4B5563]">No services matched your search query.</p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredServices.map((svc, idx) => {
                const cat = categories.find((c) => c.id === svc.category_id);
                const catTitle = cat
                  ? pickLocalized(cat as unknown as Record<string, unknown>, 'title')
                  : svc.category_id;
                const svcTitle = pickLocalized(svc as unknown as Record<string, unknown>, 'title');
                const svcDesc = pickLocalized(svc as unknown as Record<string, unknown>, 'description');

                return (
                  <article
                    key={svc.id}
                    className="rounded-xl border border-[#E5DFD3] bg-white overflow-hidden flex flex-col justify-between hover:border-[#047857]/50 transition-colors"
                  >
                    {svc.image_url && (
                      <div className="aspect-[16/9] overflow-hidden bg-[#FAF8F4]">
                        <ResilientImage
                          src={svc.image_url}
                          alt={svcTitle}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-5 space-y-2.5 flex-1">
                      <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                        <span className="font-mono-tabular text-[#B4832E] font-semibold">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{catTitle}</span>
                      </div>
                      <h3 className="font-semibold text-base text-[#064E3B]">{svcTitle}</h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed">{svcDesc}</p>
                    </div>
                    <div className="px-5 py-4 bg-[#FAF8F4] border-t border-[#F1EDE4] flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#047857]">
                        {svc.price_label === 'Contact for Price'
                          ? t('services.price_contact')
                          : svc.price_label}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleRequestQuote(cat?.title_en || svc.category_id, svc.title_en)}
                          className="px-3 py-1.5 rounded-lg bg-[#064E3B] hover:bg-[#047857] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                        >
                          {t('cta.request_quote')}
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            `Assalamu Alaikum! I want to inquire about "${svc.title_en}" (${cat?.title_en || ''}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp about ${svcTitle}`}
                          className="p-2 rounded-lg border border-[#E5DFD3] bg-white hover:border-[#047857] text-[#064E3B] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
