import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DICTIONARY, PORTFOLIO_CATEGORY_LABELS } from '../lib/i18n.ts';
import type {
  AdminUser,
  LangCode,
  PortfolioItem,
  ServiceCategory,
  ServiceItem,
  SiteSettings,
  TranslationRow,
} from '../types.ts';

interface AppContextValue {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  isRtl: boolean;
  route: string;
  navigate: (path: string) => void;
  loading: boolean;
  settings: SiteSettings | null;
  categories: ServiceCategory[];
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  translationRows: TranslationRow[];
  refreshBootstrap: () => Promise<void>;
  t: (key: string, fallback?: string) => string;
  getPortfolioCategoryLabel: (cat: string) => string;
  pickLocalized: <T extends Record<string, unknown>>(obj: T, prefix: string) => string;
  buildWhatsAppUrl: (message?: string) => string;
  adminToken: string | null;
  adminUser: AdminUser | null;
  setAdminSession: (token: string | null, user: AdminUser | null) => void;
  prefillQuote: { category?: string; product?: string } | null;
  setPrefillQuote: (val: { category?: string; product?: string } | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const DEFAULT_LANG_KEY = 'fahmi_lang';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() => {
    try {
      const saved = localStorage.getItem(DEFAULT_LANG_KEY);
      if (saved === 'en' || saved === 'ur' || saved === 'hi') return saved;
    } catch {
      // ignore
    }
    return 'en';
  });

  const [route, setRoute] = useState<string>(() => window.location.pathname || '/');
  const [loading, setLoading] = useState<boolean>(true);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [translationRows, setTranslationRows] = useState<TranslationRow[]>([]);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [prefillQuote, setPrefillQuote] = useState<{ category?: string; product?: string } | null>(null);

  const setLang = useCallback((next: LangCode) => {
    setLangState(next);
    try {
      localStorage.setItem(DEFAULT_LANG_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const clean = path.startsWith('/') ? path : `/${path}`;
    if (window.location.pathname !== clean) {
      window.history.pushState({}, '', clean);
    }
    setRoute(clean);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const refreshBootstrap = useCallback(async () => {
    try {
      const res = await fetch('/api/bootstrap');
      if (!res.ok) return;
      const data = await res.json();
      setSettings(data.settings || null);
      setCategories(data.categories || []);
      setServices(data.services || []);
      setPortfolio(data.portfolio || []);
      setTranslationRows(data.translations || []);
    } catch {
      // ignore transient error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshBootstrap();
  }, [refreshBootstrap]);

  // Dynamic SEO title & meta description updates based on active settings and route
  useEffect(() => {
    if (!settings?.seo) return;
    const baseName = settings.business?.name || 'FAHMI GRAPHICS & DESIGNER';
    const routeTitles: Record<string, string> = {
      '/': settings.seo.title || baseName,
      '/about': `About Us — ${baseName}`,
      '/services': `All Designing & Printing Services — ${baseName}`,
      '/services/madrasa': `Madrasa & Islamic Institution Printing — ${baseName}`,
      '/services/islamic-calendars': `Ramadan & Islamic Calendars — ${baseName}`,
      '/services/graphic-designing': `Graphic Designing Services — ${baseName}`,
      '/services/printing': `Commercial & Bulk Printing — ${baseName}`,
      '/services/islamic-books': `Islamic Books Typing & Publishing — ${baseName}`,
      '/services/school': `School & Educational Printing — ${baseName}`,
      '/portfolio': `Our Work & Design Gallery — ${baseName}`,
      '/quote': `Request a Quote — ${baseName}`,
      '/contact': `Contact Us — ${baseName}`,
      '/privacy-policy': `Privacy Policy — ${baseName}`,
      '/terms-and-conditions': `Terms & Conditions — ${baseName}`,
      '/admin/login': `Admin Login — ${baseName}`,
      '/admin': `Admin Dashboard — ${baseName}`,
    };
    document.title = routeTitles[route] || settings.seo.title || baseName;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && settings.seo.description) {
      descMeta.setAttribute('content', settings.seo.description);
    }
  }, [route, settings]);

  const translationMap = useMemo(() => {
    const map: Record<string, TranslationRow> = {};
    for (const row of translationRows) {
      map[row.tkey] = row;
    }
    return map;
  }, [translationRows]);

  const t = useCallback(
    (key: string, fallback?: string): string => {
      const dynamic = translationMap[key];
      if (dynamic) {
        return dynamic[lang] || dynamic.en || fallback || key;
      }
      const stat = DICTIONARY[key];
      if (stat) {
        return stat[lang] || stat.en || fallback || key;
      }
      return fallback || key;
    },
    [lang, translationMap]
  );

  const getPortfolioCategoryLabel = useCallback(
    (cat: string): string => {
      const entry = PORTFOLIO_CATEGORY_LABELS[cat];
      return entry ? entry[lang] : cat;
    },
    [lang]
  );

  const pickLocalized = useCallback(
    <T extends Record<string, unknown>>(obj: T, prefix: string): string => {
      const val = obj[`${prefix}_${lang}`] ?? obj[`${prefix}_en`];
      return typeof val === 'string' ? val : '';
    },
    [lang]
  );

  const buildWhatsAppUrl = useCallback(
    (message?: string): string => {
      const rawPhone = (settings?.business?.whatsapp || '9630276721').replace(/\D/g, '');
      const phone = rawPhone.length === 10 ? `91${rawPhone}` : rawPhone;
      const defaultMsg =
        lang === 'ur'
          ? 'السلام علیکم! مجھے فہمی گرافکس اینڈ ڈیزائنر کی ڈیزائننگ اور پرنٹنگ سروسز کے بارے میں معلومات درکار ہیں۔'
          : lang === 'hi'
          ? 'अस्सलामु अलैकुम! मुझे फहमी ग्राफिक्स एंड डिज़ाइनर की डिजाइनिंग और प्रिंटिंग सेवाओं के बारे में जानकारी चाहिए।'
          : 'Assalamu Alaikum! I want information about your designing and printing services at FAHMI GRAPHICS & DESIGNER.';
      const finalMsg = encodeURIComponent(message || defaultMsg);
      return `https://wa.me/${phone}?text=${finalMsg}`;
    },
    [lang, settings]
  );

  const setAdminSession = useCallback((token: string | null, user: AdminUser | null) => {
    setAdminToken(token);
    setAdminUser(user);
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        isRtl: lang === 'ur',
        route,
        navigate,
        loading,
        settings,
        categories,
        services,
        portfolio,
        translationRows,
        refreshBootstrap,
        t,
        getPortfolioCategoryLabel,
        pickLocalized,
        buildWhatsAppUrl,
        adminToken,
        adminUser,
        setAdminSession,
        prefillQuote,
        setPrefillQuote,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
