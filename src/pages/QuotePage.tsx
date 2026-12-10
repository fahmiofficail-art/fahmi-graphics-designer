import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, FileUp, MessageCircle, Send } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { compressImageFile } from '../lib/imageUtils.ts';

export function QuotePage() {
  const {
    categories,
    services,
    t,
    pickLocalized,
    buildWhatsAppUrl,
    prefillQuote,
    setPrefillQuote,
  } = useApp();

  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [serviceCategory, setServiceCategory] = useState('');
  const [requiredProduct, setRequiredProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [orderType, setOrderType] = useState<'Design Only' | 'Design + Printing'>('Design + Printing');
  const [requiredLanguage, setRequiredLanguage] = useState('Urdu / English');
  const [instructions, setInstructions] = useState('');
  const [referenceFile, setReferenceFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefillQuote) {
      if (prefillQuote.category) setServiceCategory(prefillQuote.category);
      if (prefillQuote.product) setRequiredProduct(prefillQuote.product);
      setPrefillQuote(null);
    } else if (!serviceCategory && categories.length > 0) {
      setServiceCategory(categories[0].title_en);
    }
  }, [prefillQuote, setPrefillQuote, categories, serviceCategory]);

  const productSuggestions = useMemo(() => {
    const matchedCat = categories.find(
      (c) => c.title_en === serviceCategory || c.id === serviceCategory
    );
    if (!matchedCat) return services.slice(0, 20);
    return services.filter((s) => s.category_id === matchedCat.id);
  }, [categories, services, serviceCategory]);

  const buildSummaryWhatsApp = (refNumber?: string | null) => {
    const lines = [
      'Assalamu Alaikum! I would like a quotation from FAHMI GRAPHICS & DESIGNER.',
      refNumber ? `Inquiry No: ${refNumber}` : null,
      customerName ? `Name: ${customerName}` : null,
      mobile ? `Mobile: ${mobile}` : null,
      city || stateName ? `Location: ${[city, stateName].filter(Boolean).join(', ')}` : null,
      serviceCategory ? `Category: ${serviceCategory}` : null,
      requiredProduct ? `Product: ${requiredProduct}` : null,
      `Scope: ${orderType}`,
      quantity ? `Quantity: ${quantity}` : null,
      dimensions ? `Size: ${dimensions}` : null,
      requiredLanguage ? `Language: ${requiredLanguage}` : null,
      instructions ? `Notes: ${instructions}` : null,
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join('\n'));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!customerName.trim() || !mobile.trim() || !serviceCategory.trim() || !requiredProduct.trim()) {
      setErrorMsg('Please fill in Name, Mobile Number, Service Category, and Required Product.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('customerName', customerName.trim());
      formData.append('mobile', mobile.trim());
      formData.append('whatsapp', (whatsapp || mobile).trim());
      formData.append('city', city.trim());
      formData.append('state', stateName.trim());
      formData.append('serviceCategory', serviceCategory.trim());
      formData.append('requiredProduct', requiredProduct.trim());
      formData.append('quantity', quantity.trim());
      formData.append('dimensions', dimensions.trim());
      formData.append('orderType', orderType);
      formData.append('requiredLanguage', requiredLanguage.trim());
      formData.append('instructions', instructions.trim());

      if (referenceFile) {
        const processed = referenceFile.type.startsWith('image/')
          ? await compressImageFile(referenceFile, 1800, 0.84)
          : referenceFile;
        formData.append('referenceFile', processed);
      }

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit inquiry. Please verify your inputs.');
        return;
      }

      setSubmittedRef(data.inquiryNumber);
    } catch {
      setErrorMsg('Network error while submitting inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setCustomerName('');
    setMobile('');
    setWhatsapp('');
    setCity('');
    setStateName('');
    setRequiredProduct('');
    setQuantity('');
    setDimensions('');
    setInstructions('');
    setReferenceFile(null);
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      {/* Header */}
      <section className="bg-[#043927] text-white py-12 sm:py-16 border-b border-[#C99A3E]/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#E2C07D]">
            {t('nav.quote')} · FAHMI GRAPHICS &amp; DESIGNER
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold [text-wrap:balance]">
            {t('quote.title')}
          </h1>
          <p className="text-base text-[#FAF8F4]/85 max-w-3xl leading-relaxed">
            {t('quote.subtitle')}
          </p>
          <p className="text-xs sm:text-sm text-[#E2C07D]">{t('policy.madrasa_note')}</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {submittedRef ? (
            <div className="rounded-2xl bg-white border border-[#047857]/40 p-8 sm:p-10 space-y-6 shadow-sm">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-8 h-8 text-[#047857] shrink-0" />
                <div className="space-y-1">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#064E3B]">
                    {t('form.success_title')}
                  </h2>
                  <p className="text-sm text-[#4B5563]">
                    {t('form.inquiry_ref')}:{' '}
                    <span className="font-mono-tabular font-bold text-[#064E3B] text-base">
                      {submittedRef}
                    </span>
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] text-sm text-[#374151] space-y-1">
                <p>
                  <strong>{t('form.customer_name')}:</strong> {customerName}
                </p>
                <p>
                  <strong>{t('form.product')}:</strong> {requiredProduct} ({serviceCategory})
                </p>
                <p>
                  <strong>{t('form.order_type')}:</strong> {orderType} · {requiredLanguage}
                </p>
              </div>

              <p className="text-sm text-[#4B5563]">{t('form.whatsapp_note')}</p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={buildSummaryWhatsApp(submittedRef)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#047857] hover:bg-[#064E3B] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t('form.send_whatsapp')}</span>
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-3 rounded-lg border border-[#E5DFD3] hover:border-[#064E3B] text-[#064E3B] text-sm font-medium transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white border border-[#E5DFD3] p-6 sm:p-10 space-y-6 shadow-xs"
            >
              {errorMsg && (
                <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    {t('form.customer_name')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Madrasa Darul Uloom / Ahmad Khan"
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
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm font-mono-tabular focus:outline-none focus:border-[#047857]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    {t('form.whatsapp')}
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Same as mobile if blank"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm font-mono-tabular focus:outline-none focus:border-[#047857]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                      {t('form.city')}
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                      {t('form.state')}
                    </label>
                    <input
                      type="text"
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      placeholder="State"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    {t('form.category')} *
                  </label>
                  <select
                    required
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.title_en}>
                        {pickLocalized(cat as unknown as Record<string, unknown>, 'title')}
                      </option>
                    ))}
                    <option value="Other / Custom Project">Other / Custom Project</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    {t('form.product')} *
                  </label>
                  <input
                    type="text"
                    required
                    list="product-suggestions"
                    value={requiredProduct}
                    onChange={(e) => setRequiredProduct(e.target.value)}
                    placeholder="e.g., Ramadan Jantari, Student ID Card, Book Typing"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
                  />
                  <datalist id="product-suggestions">
                    {productSuggestions.map((s) => (
                      <option key={s.id} value={s.title_en}>
                        {pickLocalized(s as unknown as Record<string, unknown>, 'title')}
                      </option>
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    {t('form.quantity')}
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g., 500 copies / 200 cards / 1 banner"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    {t('form.dimensions')}
                  </label>
                  <input
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="e.g., 6x4 ft / A4 / Crown Size / 18x23 inch"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    {t('form.order_type')} *
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['Design Only', 'Design + Printing'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setOrderType(opt)}
                        className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition-colors ${
                          orderType === opt
                            ? 'bg-[#064E3B] border-[#064E3B] text-white'
                            : 'bg-[#FAF8F4] border-[#E5DFD3] text-[#374151]'
                        }`}
                      >
                        {opt === 'Design Only' ? t('form.design_only') : t('form.design_printing')}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    {t('form.required_language')}
                  </label>
                  <select
                    value={requiredLanguage}
                    onChange={(e) => setRequiredLanguage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
                  >
                    <option value="Urdu">Urdu (اردو)</option>
                    <option value="Arabic + Urdu">Arabic + Urdu (عربی و اردو)</option>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi (हिन्दी)</option>
                    <option value="Urdu + Hindi + English">Multilingual (Urdu / Hindi / English)</option>
                  </select>
                </div>
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                  {t('form.reference_file')}
                </label>
                <label className="flex items-center justify-between gap-4 px-4 py-3 rounded-lg border border-dashed border-[#C99A3E] bg-[#FAF8F4] cursor-pointer hover:bg-[#F3EFE6] transition-colors">
                  <div className="flex items-center gap-3 text-sm text-[#374151] min-w-0">
                    <FileUp className="w-5 h-5 text-[#047857] shrink-0" />
                    <span className="truncate">
                      {referenceFile
                        ? `${referenceFile.name} (${Math.round(referenceFile.size / 1024)} KB)`
                        : 'Select PNG, JPG, WebP, or PDF (max 10MB)'}
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,application/pdf"
                    onChange={(e) => setReferenceFile(e.target.files?.[0] || null)}
                    className="sr-only"
                  />
                </label>
              </div>

              {/* Additional Instructions */}
              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                  {t('form.instructions')}
                </label>
                <textarea
                  rows={4}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Share text details, paper GSM preferences, binding requirements, or manuscript page count..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
                />
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#064E3B] hover:bg-[#047857] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : t('form.submit')}</span>
                </button>

                <a
                  href={buildSummaryWhatsApp(null)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#047857] text-[#064E3B] hover:bg-[#047857] hover:text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t('form.send_whatsapp')}</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
