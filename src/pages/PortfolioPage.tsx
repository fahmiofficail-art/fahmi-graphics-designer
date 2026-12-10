import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Columns3,
  LayoutGrid,
  Maximize2,
  RotateCcw,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { useApp } from '../context/AppContext.tsx';
import { PORTFOLIO_CATEGORIES, type PortfolioItem } from '../types.ts';

export function PortfolioPage() {
  const {
    portfolio,
    t,
    pickLocalized,
    getPortfolioCategoryLabel,
    navigate,
    setPrefillQuote,
    buildWhatsAppUrl,
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'masonry'>('grid');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState<number>(1);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return portfolio.filter((item) => {
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.title_en.toLowerCase().includes(q) ||
        item.title_ur.toLowerCase().includes(q) ||
        item.title_hi.toLowerCase().includes(q) ||
        item.description_en.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [portfolio, selectedCategory, searchQuery]);

  const activeItem: PortfolioItem | null =
    activeIndex !== null && filteredItems[activeIndex] ? filteredItems[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : null));
        setZoom(1);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null
        );
        setZoom(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filteredItems.length]);

  const openLightbox = (idx: number) => {
    setZoom(1);
    setActiveIndex(idx);
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      {/* Header */}
      <section className="bg-[#043927] text-white py-12 sm:py-16 border-b border-[#C99A3E]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#E2C07D]">
            {t('nav.portfolio')} · FAHMI GRAPHICS &amp; DESIGNER
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold [text-wrap:balance]">
            {t('portfolio.title')}
          </h1>
          <p className="text-base text-[#FAF8F4]/85 max-w-2xl leading-relaxed">
            {t('portfolio.subtitle')}
          </p>
          <p className="text-xs text-[#E2C07D]/90">{t('portfolio.zoom_hint')}</p>
        </div>
      </section>

      {/* Toolbar */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#6B7280] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('portfolio.search')}
                className="w-full ps-10 pe-4 py-2.5 rounded-lg bg-white border border-[#E5DFD3] text-sm text-[#17201C] focus:outline-none focus:border-[#047857]"
              />
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <div className="inline-flex bg-white border border-[#E5DFD3] rounded-lg p-0.5">
                <button
                  type="button"
                  onClick={() => setLayoutMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                    layoutMode === 'grid'
                      ? 'bg-[#064E3B] text-white'
                      : 'text-[#4B5563] hover:text-[#064E3B]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>{t('portfolio.grid')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('masonry')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                    layoutMode === 'masonry'
                      ? 'bg-[#064E3B] text-white'
                      : 'text-[#4B5563] hover:text-[#064E3B]'
                  }`}
                >
                  <Columns3 className="w-3.5 h-3.5" />
                  <span>{t('portfolio.masonry')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* 14 Categories Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                selectedCategory === 'ALL'
                  ? 'bg-[#064E3B] text-white'
                  : 'bg-white border border-[#E5DFD3] text-[#374151] hover:border-[#047857]'
              }`}
            >
              {t('services.all_categories')}
            </button>
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#064E3B] text-white'
                    : 'bg-white border border-[#E5DFD3] text-[#374151] hover:border-[#047857]'
                }`}
              >
                {getPortfolioCategoryLabel(cat)}
              </button>
            ))}
          </div>

          {/* Gallery Items */}
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-[#E5DFD3] bg-white p-12 text-center space-y-3">
              <p className="text-sm text-[#4B5563]">{t('portfolio.empty')}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
              >
                {t('services.all_categories')}
              </button>
            </div>
          ) : layoutMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, idx) => (
                <PortfolioCard
                  key={item.id}
                  item={item}
                  masonry={false}
                  onOpen={() => openLightbox(idx)}
                  title={pickLocalized(item as unknown as Record<string, unknown>, 'title')}
                  description={pickLocalized(item as unknown as Record<string, unknown>, 'description')}
                  categoryLabel={getPortfolioCategoryLabel(item.category)}
                  sampleLabel={t('portfolio.sample_label')}
                  genuineLabel={t('portfolio.genuine_label')}
                />
              ))}
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filteredItems.map((item, idx) => (
                <div key={item.id} className="break-inside-avoid">
                  <PortfolioCard
                    item={item}
                    masonry={true}
                    onOpen={() => openLightbox(idx)}
                    title={pickLocalized(item as unknown as Record<string, unknown>, 'title')}
                    description={pickLocalized(item as unknown as Record<string, unknown>, 'description')}
                    categoryLabel={getPortfolioCategoryLabel(item.category)}
                    sampleLabel={t('portfolio.sample_label')}
                    genuineLabel={t('portfolio.genuine_label')}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Fullscreen Lightbox with Zoom */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex flex-col justify-between p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 text-white">
            <div className="min-w-0">
              <p className="text-xs text-[#E2C07D]">
                {getPortfolioCategoryLabel(activeItem.category)} ·{' '}
                {activeItem.is_sample ? t('portfolio.sample_label') : t('portfolio.genuine_label')}
              </p>
              <h2 className="text-sm sm:text-base font-semibold truncate">
                {pickLocalized(activeItem as unknown as Record<string, unknown>, 'title')}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                aria-label="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="font-mono-tabular text-xs w-12 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                aria-label="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                aria-label="Reset Zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="p-2 rounded-lg bg-white/15 hover:bg-white/25 text-white ms-2"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div className="relative flex-1 my-4 overflow-auto flex items-center justify-center">
            <button
              type="button"
              onClick={() => {
                setActiveIndex((activeIndex - 1 + filteredItems.length) % filteredItems.length);
                setZoom(1);
              }}
              className="fixed start-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 z-10"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
            </button>

            <img
              src={activeItem.image_url}
              alt={pickLocalized(activeItem as unknown as Record<string, unknown>, 'title')}
              referrerPolicy="no-referrer"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
              className="max-h-[72vh] max-w-full object-contain rounded-lg transition-transform duration-150"
            />

            <button
              type="button"
              onClick={() => {
                setActiveIndex((activeIndex + 1) % filteredItems.length);
                setZoom(1);
              }}
              className="fixed end-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 z-10"
              aria-label="Next Image"
            >
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>

          {/* Bottom Caption & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white/85 text-xs sm:text-sm border-t border-white/15 pt-3">
            <p className="max-w-3xl">
              {pickLocalized(activeItem as unknown as Record<string, unknown>, 'description')}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setPrefillQuote({
                    category: activeItem.category,
                    product: activeItem.title_en,
                  });
                  setActiveIndex(null);
                  navigate('/quote');
                }}
                className="px-4 py-2 rounded-lg bg-[#C99A3E] hover:bg-[#B4832E] text-[#17201C] font-semibold text-xs"
              >
                {t('cta.request_quote')}
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Assalamu Alaikum! I saw "${activeItem.title_en}" in your gallery and would like to inquire about similar work.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#059669] text-white font-semibold text-xs"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PortfolioCard({
  item,
  masonry,
  onOpen,
  title,
  description,
  categoryLabel,
  sampleLabel,
  genuineLabel,
}: {
  item: PortfolioItem;
  masonry: boolean;
  onOpen: () => void;
  title: string;
  description: string;
  categoryLabel: string;
  sampleLabel: string;
  genuineLabel: string;
}) {
  return (
    <article
      onClick={onOpen}
      className="group cursor-pointer rounded-2xl border border-[#E5DFD3] bg-white overflow-hidden hover:border-[#047857]/60 transition-colors"
    >
      <div className={`relative overflow-hidden bg-[#EFECE5] ${masonry ? '' : 'aspect-[4/3]'}`}>
        <ResilientImage
          src={item.image_url}
          alt={title}
          fallbackTitle={categoryLabel}
          className={`w-full ${masonry ? 'h-auto' : 'h-full'} object-cover group-hover:scale-[1.02] transition-transform duration-300`}
        />
        <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-3 end-3 p-2 rounded-lg bg-black/70 text-white">
          <Maximize2 className="w-4 h-4" />
        </span>
      </div>
      <div className="p-5 space-y-2">
        <p className="text-xs text-[#6B7280]">
          <span>{categoryLabel}</span>
          <span aria-hidden="true"> · </span>
          <span className={item.is_sample ? 'text-[#B4832E] font-medium' : 'text-[#047857] font-medium'}>
            {item.is_sample ? sampleLabel : genuineLabel}
          </span>
        </p>
        <h3 className="font-semibold text-base text-[#064E3B]">{title}</h3>
        {description && <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">{description}</p>}
      </div>
    </article>
  );
}
