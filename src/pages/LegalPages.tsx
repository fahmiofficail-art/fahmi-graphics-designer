import { useApp } from '../context/AppContext.tsx';

export function PrivacyPolicyPage() {
  const { lang, settings, t } = useApp();
  const brand = settings?.business?.name || 'FAHMI GRAPHICS & DESIGNER';
  const email = settings?.business?.email || 'aadilfahmi003ads@gmail.com';
  const phone = settings?.business?.mobile || '9630276721';

  return (
    <div className="bg-[#FAF8F4] py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 border-b border-[#E5DFD3] pb-6">
          <p className="text-xs font-semibold text-[#047857]">{brand}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#064E3B]">
            {t('nav.privacy')}
          </h1>
        </div>

        {lang === 'ur' ? (
          <div className="space-y-5 text-base text-[#17201C] leading-loose bg-white p-8 rounded-2xl border border-[#E5DFD3]">
            <p>
              <strong>{brand}</strong> اپنے تمام گاہکوں، مدارس، اسکولوں اور پبلشرز کی رازداری اور اعتماد کا مکمل احترام کرتا ہے۔
            </p>
            <h2 className="text-lg font-bold text-[#064E3B]">1. معلومات کا حصول</h2>
            <p>
              کوٹیشن فارم یا رابطہ فارم کے ذریعے دیا گیا آپ کا نام، موبائل نمبر، واٹس ایپ نمبر، شہر، ریاست اور حوالہ جاتی فائلیں صرف آپ کے آرڈر کی تیاری، کوٹیشن فراہم کرنے اور رابطہ کرنے کے لیے استعمال کی جاتی ہیں۔
            </p>
            <h2 className="text-lg font-bold text-[#064E3B]">2. قلمی مسودات اور فائلوں کی حفاظت</h2>
            <p>
              آپ کی فراہم کردہ کتب، امتحانی پرچے، قلمی مسودات اور ڈیزائن فائلیں مکمل رازداری کے ساتھ رکھی جاتی ہیں اور کسی تیسرے فریق کے ساتھ شیئر نہیں کی جاتیں۔
            </p>
            <h2 className="text-lg font-bold text-[#064E3B]">3. رابطہ</h2>
            <p>
              رازداری سے متعلق کسی بھی سوال کے لیے ہم سے ای میل ({email}) یا فون (+91 {phone}) پر رابطہ کریں۔
            </p>
          </div>
        ) : lang === 'hi' ? (
          <div className="space-y-5 text-base text-[#17201C] leading-relaxed bg-white p-8 rounded-2xl border border-[#E5DFD3]">
            <p>
              <strong>{brand}</strong> अपने सभी ग्राहकों, मदरसों, स्कूलों और प्रकाशकों की गोपनीयता का सम्मान करता है।
            </p>
            <h2 className="text-lg font-bold text-[#064E3B]">1. जानकारी का उपयोग</h2>
            <p>
              पूछताछ या संपर्क फ़ॉर्म के माध्यम से साझा किया गया आपका नाम, मोबाइल नंबर, व्हाट्सएप नंबर, शहर, राज्य और संदर्भ फ़ाइलें केवल आपके कोटेशन तैयार करने और ऑर्डर संचार के लिए उपयोग की जाती हैं।
            </p>
            <h2 className="text-lg font-bold text-[#064E3B]">2. पांडुलिपियों और फ़ाइलों की सुरक्षा</h2>
            <p>
              ग्राहकों द्वारा साझा किए गए परीक्षा प्रश्न पत्र, हस्तलिखित पांडुलिपियां और डिज़ाइन फ़ाइलें पूरी गोपनीयता में रखी जाती हैं और किसी तीसरे पक्ष को नहीं बेची या साझा नहीं की जाती हैं।
            </p>
            <h2 className="text-lg font-bold text-[#064E3B]">3. संपर्क</h2>
            <p>
              गोपनीयता से संबंधित किसी भी प्रश्न के लिए कृपया ईमेल ({email}) या फोन (+91 {phone}) पर संपर्क करें।
            </p>
          </div>
        ) : (
          <div className="space-y-5 text-sm sm:text-base text-[#17201C] leading-relaxed bg-white p-8 rounded-2xl border border-[#E5DFD3]">
            <p>
              <strong>{brand}</strong> respects the privacy and trust of every customer, Madrasa, school, publisher, and institution we work with across India.
            </p>
            <h2 className="text-lg font-semibold text-[#064E3B]">1. Information We Collect</h2>
            <p>
              Contact details submitted through our Quote and Inquiry forms—including your name, mobile number, WhatsApp number, city, state, project specifications, and uploaded reference files—are used strictly to prepare quotations, fulfill design/printing orders, and communicate project updates.
            </p>
            <h2 className="text-lg font-semibold text-[#064E3B]">2. Confidentiality of Manuscripts &amp; Exam Papers</h2>
            <p>
              All book manuscripts, examination question papers, student ID card rosters, and reference files shared with us are treated as strictly confidential and are never sold or disclosed to unrelated third parties.
            </p>
            <h2 className="text-lg font-semibold text-[#064E3B]">3. Contact Regarding Privacy</h2>
            <p>
              If you wish to update or remove inquiry details, please contact us at {email} or +91 {phone}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function TermsPage() {
  const { lang, settings, t } = useApp();
  const brand = settings?.business?.name || 'FAHMI GRAPHICS & DESIGNER';

  return (
    <div className="bg-[#FAF8F4] py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 border-b border-[#E5DFD3] pb-6">
          <p className="text-xs font-semibold text-[#047857]">{brand}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#064E3B]">
            {t('nav.terms')}
          </h1>
        </div>

        {lang === 'ur' ? (
          <div className="space-y-5 text-base text-[#17201C] leading-loose bg-white p-8 rounded-2xl border border-[#E5DFD3]">
            <h2 className="text-lg font-bold text-[#064E3B]">1. کوٹیشن اور آرڈر کی تصدیق</h2>
            <p>
              ہر کام کا ریٹ سائز، کاغذ کے معیار، صفحات کی تعداد اور مقدار کے مطابق کوٹیشن کے بعد طے کیا جاتا ہے۔ مدارس اور مکاتب کے لیے خصوصی مناسب قیمتوں کا اہتمام کیا جاتا ہے۔
            </p>
            <h2 className="text-lg font-bold text-[#064E3B]">2. پروف کی منظوری</h2>
            <p>
              پرنٹنگ سے پہلے حتمی ڈیزائن کا پروف گاہک کو چیک کرنے کے لیے بھیجا جاتا ہے۔ حتمی منظوری کے بعد پرنٹنگ شروع کی جاتی ہے۔
            </p>
            <h2 className="text-lg font-bold text-[#064E3B]">3. تکمیل اور ترسیل</h2>
            <p>
              پروڈکشن اور پورے ہندوستان میں ترسیل کا وقت آرڈر کی مقدار، جلد بندی اور کوریئر/ٹرانسپورٹ انتظامات پر منحصر ہوتا ہے، جسے آرڈر کے وقت واضح کر دیا جاتا ہے۔
            </p>
          </div>
        ) : lang === 'hi' ? (
          <div className="space-y-5 text-base text-[#17201C] leading-relaxed bg-white p-8 rounded-2xl border border-[#E5DFD3]">
            <h2 className="text-lg font-bold text-[#064E3B]">1. कोटेशन एवं ऑर्डर पुष्टि</h2>
            <p>
              प्रत्येक डिज़ाइन और प्रिंटिंग कार्य का मूल्य आकार, कागज़ की गुणवत्ता, रंग और मात्रा के अनुसार कोटेशन में स्पष्ट किया जाता है। मदरसों और मकतबों के लिए विशेष किफायती दरें लागू होती हैं।
            </p>
            <h2 className="text-lg font-bold text-[#064E3B]">2. प्रूफ अनुमोदन</h2>
            <p>
              प्रिंटिंग से पहले अंतिम डिज़ाइन का प्रूफ ग्राहक को जांचने के लिए भेजा जाता है। अंतिम पुष्टि के बाद ही प्रिंटिंग प्रारंभ की जाती है।
            </p>
            <h2 className="text-lg font-bold text-[#064E3B]">3. समय-सीमा और डिलीवरी</h2>
            <p>
              भारत भर में डिस्पैच और डिलीवरी की व्यवस्था ऑर्डर की आवश्यकताओं, पैकिंग और परिवहन विकल्पों के अनुसार तय समय पर की जाती है।
            </p>
          </div>
        ) : (
          <div className="space-y-5 text-sm sm:text-base text-[#17201C] leading-relaxed bg-white p-8 rounded-2xl border border-[#E5DFD3]">
            <h2 className="text-lg font-semibold text-[#064E3B]">1. Quotations &amp; Pricing</h2>
            <p>
              All projects are quoted transparently based on size, paper GSM, colour requirements, binding style, and quantity. Special concessional pricing is extended to Madrasas and Makatib.
            </p>
            <h2 className="text-lg font-semibold text-[#064E3B]">2. Proof Approval Before Printing</h2>
            <p>
              Digital layout proofs are shared with the customer for text, spelling, and formatting verification prior to bulk printing. Printing begins once the customer approves the final proof.
            </p>
            <h2 className="text-lg font-semibold text-[#064E3B]">3. Timelines &amp; India-Wide Dispatch</h2>
            <p>
              Completion schedules are communicated clearly at order confirmation. Dispatch across India is arranged subject to order specifications, packaging requirements, and courier or transport availability.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
