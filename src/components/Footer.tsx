import { Mail, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export function Footer() {
  const { lang, navigate, settings, categories, t, pickLocalized, buildWhatsAppUrl } = useApp();

  const business = settings?.business;
  const social = settings?.social;
  const content = settings?.content;

  const brandName = business?.name || 'FAHMI GRAPHICS & DESIGNER';
  const mobile = business?.mobile || '9630276721';
  const email = business?.email || 'aadilfahmi003ads@gmail.com';
  const footerNote = content
    ? pickLocalized(content as unknown as Record<string, unknown>, 'footer_note')
    : '';
  const tagline = business
    ? pickLocalized(business as unknown as Record<string, unknown>, 'tagline')
    : '';

  const socialItems = [
    { label: 'Facebook', url: social?.facebook },
    { label: 'Instagram', url: social?.instagram },
    { label: 'YouTube', url: social?.youtube },
    { label: 'Telegram', url: social?.telegram },
  ].filter((s) => Boolean(s.url));

  return (
    <footer className="bg-[#043927] text-[#FAF8F4] border-t border-[#C99A3E]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {business?.logoUrl ? (
                <img
                  src={business.logoUrl}
                  alt={brandName}
                  referrerPolicy="no-referrer"
                  className="h-10 w-auto bg-white/95 p-1 rounded"
                />
              ) : (
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#064E3B] border border-[#C99A3E]/60 font-display font-bold text-base">
                  FG
                </span>
              )}
              <span className="font-display text-xl font-bold tracking-tight">{brandName}</span>
            </div>
            <p className="text-xs text-[#E2C07D] leading-relaxed">{tagline}</p>
            <p className="text-sm text-[#FAF8F4]/80 leading-relaxed">{footerNote}</p>
            {socialItems.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-1">
                {socialItems.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#E2C07D] hover:text-white underline underline-offset-4"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#E2C07D] mb-4">{t('footer.quick_links')}</h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F4]/85">
              <li>
                <button type="button" onClick={() => navigate('/')} className="hover:text-white transition-colors">
                  {t('nav.home')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/about')} className="hover:text-white transition-colors">
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/services')} className="hover:text-white transition-colors">
                  {t('nav.all_services')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/portfolio')} className="hover:text-white transition-colors">
                  {t('nav.portfolio')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/quote')} className="hover:text-white transition-colors">
                  {t('nav.quote')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/contact')} className="hover:text-white transition-colors">
                  {t('nav.contact')}
                </button>
              </li>
            </ul>
          </div>

          {/* Service Categories */}
          <div>
            <h3 className="text-sm font-semibold text-[#E2C07D] mb-4">{t('footer.service_links')}</h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F4]/85">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${cat.slug}`)}
                    className="text-start hover:text-white transition-colors"
                  >
                    {pickLocalized(cat as unknown as Record<string, unknown>, 'title')}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Legal */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-[#E2C07D]">{t('contact.direct_channels')}</h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={`tel:+91${mobile.replace(/\D/g, '')}`}
                className="flex items-center gap-2.5 text-[#FAF8F4]/90 hover:text-white"
              >
                <Phone className="w-4 h-4 text-[#C99A3E] shrink-0" />
                <span className="font-mono-tabular" dir="ltr">
                  +91 {mobile}
                </span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#FAF8F4]/90 hover:text-white"
              >
                <MessageCircle className="w-4 h-4 text-[#C99A3E] shrink-0" />
                <span>{t('cta.whatsapp')}</span>
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2.5 text-[#FAF8F4]/90 hover:text-white break-all"
              >
                <Mail className="w-4 h-4 text-[#C99A3E] shrink-0" />
                <span dir="ltr">{email}</span>
              </a>
              {business?.address && (
                <p className="text-xs text-[#FAF8F4]/75 pt-1">{business.address}</p>
              )}
            </div>

            <div className="pt-3 border-t border-white/10 space-y-2 text-xs text-[#FAF8F4]/75">
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <button
                  type="button"
                  onClick={() => navigate('/privacy-policy')}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {t('nav.privacy')}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/terms-and-conditions')}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {t('nav.terms')}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/admin/login')}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {t('nav.admin')}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF8F4]/70">
          <p>
            © {new Date().getFullYear()} {brandName}. {t('footer.rights')}
          </p>
          <p>
            {lang === 'ur'
              ? 'پورے ہندوستان میں آرڈرز کی سہولت'
              : lang === 'hi'
              ? 'पूरे भारत में डिज़ाइन एवं प्रिंटिंग सेवाएं'
              : 'Serving All Parts of India'}
          </p>
        </div>
      </div>
    </footer>
  );
}
