import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import type { LangCode } from '../types.ts';

const LANG_OPTIONS: Array<{ code: LangCode; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'ur', label: 'اردو' },
  { code: 'hi', label: 'हिन्दी' },
];

export function Navbar() {
  const { lang, setLang, route, navigate, settings, categories, t, pickLocalized } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);

  const enabledLangs = settings?.languages?.enabled || ['en', 'ur', 'hi'];
  const logoUrl = settings?.business?.logoUrl;
  const brandName = settings?.business?.name || 'FAHMI GRAPHICS & DESIGNER';

  const handleNav = (path: string) => {
    setMobileOpen(false);
    setServicesMenuOpen(false);
    navigate(path);
  };

  const isServicesActive = route === '/services' || route.startsWith('/services/');

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark & Logo */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="flex items-center gap-3 text-start whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#047857] rounded-md"
        >
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={brandName}
              referrerPolicy="no-referrer"
              className="h-9 w-auto max-w-[140px] object-contain"
            />
          ) : (
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#064E3B] border border-[#C99A3E]/60 text-[#FAF8F4] font-display font-bold text-sm tracking-tight shrink-0">
              FG
            </span>
          )}
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#064E3B] whitespace-nowrap">
            {brandName.replace(' & DESIGNER', '')}
          </span>
        </button>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#374151]">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              route === '/'
                ? 'border-[#047857] text-[#064E3B] font-semibold'
                : 'border-transparent hover:text-[#064E3B]'
            }`}
          >
            {t('nav.home')}
          </button>

          <button
            type="button"
            onClick={() => handleNav('/about')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              route === '/about'
                ? 'border-[#047857] text-[#064E3B] font-semibold'
                : 'border-transparent hover:text-[#064E3B]'
            }`}
          >
            {t('nav.about')}
          </button>

          <div
            className="relative"
            onMouseEnter={() => setServicesMenuOpen(true)}
            onMouseLeave={() => setServicesMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleNav('/services')}
              className={`py-1 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                isServicesActive
                  ? 'border-[#047857] text-[#064E3B] font-semibold'
                  : 'border-transparent hover:text-[#064E3B]'
              }`}
            >
              <span>{t('nav.services')}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </button>

            {servicesMenuOpen && (
              <div className="absolute top-full start-0 pt-2 w-72 z-50">
                <div className="bg-white border border-[#E5DFD3] rounded-xl shadow-lg py-2">
                  <button
                    type="button"
                    onClick={() => handleNav('/services')}
                    className="w-full text-start px-4 py-2 text-sm font-semibold text-[#064E3B] hover:bg-[#FAF8F4] border-b border-[#F1EDE4]"
                  >
                    {t('nav.all_services')}
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleNav(`/services/${cat.slug}`)}
                      className="w-full text-start px-4 py-2 text-sm text-[#374151] hover:bg-[#FAF8F4] hover:text-[#064E3B] transition-colors"
                    >
                      {pickLocalized(cat as unknown as Record<string, unknown>, 'title')}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('/portfolio')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              route === '/portfolio'
                ? 'border-[#047857] text-[#064E3B] font-semibold'
                : 'border-transparent hover:text-[#064E3B]'
            }`}
          >
            {t('nav.portfolio')}
          </button>

          <button
            type="button"
            onClick={() => handleNav('/contact')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              route === '/contact'
                ? 'border-[#047857] text-[#064E3B] font-semibold'
                : 'border-transparent hover:text-[#064E3B]'
            }`}
          >
            {t('nav.contact')}
          </button>
        </nav>

        {/* Zone 3: Language Switcher + Primary Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            className="flex items-center bg-[#EFECE5] p-0.5 rounded-lg border border-[#E5DFD3]"
            role="group"
            aria-label="Language Switcher"
          >
            {LANG_OPTIONS.filter((opt) => enabledLangs.includes(opt.code)).map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`px-2 sm:px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === opt.code
                    ? 'bg-[#064E3B] text-white shadow-xs'
                    : 'text-[#374151] hover:text-[#064E3B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleNav('/quote')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#047857] hover:bg-[#064E3B] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {t('cta.quote')}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#064E3B] hover:bg-[#EFECE5] min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5DFD3] px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="block w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-[#17201C] hover:bg-[#FAF8F4]"
          >
            {t('nav.home')}
          </button>
          <button
            type="button"
            onClick={() => handleNav('/about')}
            className="block w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-[#17201C] hover:bg-[#FAF8F4]"
          >
            {t('nav.about')}
          </button>
          <button
            type="button"
            onClick={() => handleNav('/services')}
            className="block w-full text-start px-3 py-2.5 rounded-lg text-sm font-semibold text-[#064E3B] hover:bg-[#FAF8F4]"
          >
            {t('nav.all_services')}
          </button>
          <div className="ps-4 space-y-1 border-s border-[#E5DFD3] ms-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleNav(`/services/${cat.slug}`)}
                className="block w-full text-start px-3 py-1.5 text-xs text-[#4B5563] hover:text-[#064E3B]"
              >
                {pickLocalized(cat as unknown as Record<string, unknown>, 'title')}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => handleNav('/portfolio')}
            className="block w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-[#17201C] hover:bg-[#FAF8F4]"
          >
            {t('nav.portfolio')}
          </button>
          <button
            type="button"
            onClick={() => handleNav('/contact')}
            className="block w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-[#17201C] hover:bg-[#FAF8F4]"
          >
            {t('nav.contact')}
          </button>
          <button
            type="button"
            onClick={() => handleNav('/quote')}
            className="w-full mt-2 px-4 py-2.5 rounded-lg bg-[#047857] text-white text-sm font-semibold text-center"
          >
            {t('cta.quote')}
          </button>
        </div>
      )}
    </header>
  );
}
