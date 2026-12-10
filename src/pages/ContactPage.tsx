import React, { useState } from 'react';
import { CheckCircle2, Globe2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export function ContactPage() {
  const { settings, t, pickLocalized, buildWhatsAppUrl } = useApp();

  const business = settings?.business;
  const content = settings?.content;

  const brandName = business?.name || 'FAHMI GRAPHICS & DESIGNER';
  const mobile = business?.mobile || '9630276721';
  const email = business?.email || 'aadilfahmi003ads@gmail.com';
  const address = business?.address || '';
  const googleMapsUrl = business?.googleMapsUrl || '';
  const indiaBanner = content
    ? pickLocalized(content as unknown as Record<string, unknown>, 'india_banner')
    : 'We accept design, typing and printing orders from all parts of India.';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sentRef, setSentRef] = useState<string | null>(null);
  const [errMsg, setErrMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg('');
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setErrMsg('Please fill in your name, phone number, and message.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name.trim(),
          mobile: phone.trim(),
          whatsapp: phone.trim(),
          city: city.trim() || 'Not specified',
          state: 'India',
          serviceCategory: 'General Contact Inquiry',
          requiredProduct: 'Contact Message',
          quantity: 'N/A',
          dimensions: 'N/A',
          orderType: 'Design + Printing',
          requiredLanguage: 'Multilingual',
          instructions: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrMsg(data.error || 'Could not send message.');
        return;
      }
      setSentRef(data.inquiryNumber);
      setMessage('');
    } catch {
      setErrMsg('Network error. Please try WhatsApp or phone call.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      {/* Header */}
      <section className="bg-[#043927] text-white py-12 sm:py-16 border-b border-[#C99A3E]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#E2C07D]">{brandName}</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold [text-wrap:balance]">
            {t('contact.title')}
          </h1>
          <p className="text-base text-[#FAF8F4]/85 max-w-2xl leading-relaxed">
            {t('contact.subtitle')}
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-white border border-[#E5DFD3] p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-2xl font-bold text-[#064E3B]">
                {t('contact.direct_channels')}
              </h2>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] space-y-2">
                  <p className="text-xs font-semibold text-[#6B7280]">
                    {t('contact.phone_whatsapp')}
                  </p>
                  <p className="font-mono-tabular text-lg font-bold text-[#064E3B]" dir="ltr">
                    +91 {mobile}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={`tel:+91${mobile.replace(/\D/g, '')}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#064E3B] hover:bg-[#047857] text-white text-xs font-semibold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{t('cta.call')}</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#059669] text-white text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{t('cta.whatsapp')}</span>
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] space-y-2">
                  <p className="text-xs font-semibold text-[#6B7280]">{t('contact.email_label')}</p>
                  <p className="text-sm font-medium text-[#17201C] break-all" dir="ltr">
                    {email}
                  </p>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#064E3B] text-[#064E3B] hover:bg-[#064E3B] hover:text-white text-xs font-semibold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{t('cta.email')}</span>
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-[#064E3B] text-white space-y-2">
                  <div className="flex items-center gap-2 text-[#E2C07D] text-xs font-semibold">
                    <Globe2 className="w-4 h-4" />
                    <span>{t('contact.service_area')}</span>
                  </div>
                  <p className="text-sm leading-relaxed">{indiaBanner}</p>
                </div>

                {(address || googleMapsUrl) && (
                  <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7280]">
                      <MapPin className="w-4 h-4 text-[#047857]" />
                      <span>{t('contact.map_label')}</span>
                    </div>
                    {address && <p className="text-sm text-[#17201C]">{address}</p>}
                    {googleMapsUrl && (
                      <a
                        href={googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-xs font-semibold text-[#047857] underline underline-offset-4"
                      >
                        Open Location in Google Maps
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#E5DFD3] p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-2xl font-bold text-[#064E3B]">
                {t('contact.send_message')}
              </h2>

              {sentRef ? (
                <div className="p-6 rounded-xl bg-[#FAF8F4] border border-[#047857]/40 space-y-3">
                  <div className="flex items-center gap-2.5 text-[#047857] font-semibold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>{t('form.success_title')}</span>
                  </div>
                  <p className="text-sm text-[#374151]">
                    {t('form.inquiry_ref')}:{' '}
                    <span className="font-mono-tabular font-bold text-[#064E3B]">{sentRef}</span>
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(
                        `Assalamu Alaikum! My contact reference is ${sentRef}. Name: ${name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#047857] text-white text-xs font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t('form.send_whatsapp')}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSentRef(null)}
                      className="px-4 py-2 rounded-lg border border-[#E5DFD3] text-xs font-medium text-[#374151]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errMsg && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                      {errMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                        {t('form.customer_name')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                        {t('form.mobile')} *
                      </label>
                      <input
                        type="tel"
                        required
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm font-mono-tabular focus:outline-none focus:border-[#047857]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                      {t('form.city')}
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                      {t('form.instructions')} *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#064E3B] hover:bg-[#047857] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>{sending ? 'Sending...' : t('form.submit')}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
