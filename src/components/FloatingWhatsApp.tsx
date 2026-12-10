import { MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export function FloatingWhatsApp() {
  const { route, buildWhatsAppUrl, t } = useApp();

  if (route.startsWith('/admin')) return null;

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('cta.whatsapp')}
      className="fixed bottom-4 end-4 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#064E3B] hover:bg-[#047857] text-white shadow-lg border border-[#C99A3E]/60 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#C99A3E]"
    >
      <MessageCircle className="w-5 h-5 text-[#E2C07D] shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
        {t('cta.whatsapp')}
      </span>
    </a>
  );
}
