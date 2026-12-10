import type { LangCode } from '../types.ts';

export type DictEntry = Record<LangCode, string>;

export const DICTIONARY: Record<string, DictEntry> = {
  'nav.home': { en: 'Home', ur: 'صفحہ اول', hi: 'होम' },
  'nav.about': { en: 'About Us', ur: 'ہمارا تعارف', hi: 'हमारे बारे में' },
  'nav.services': { en: 'Services', ur: 'خدمات', hi: 'सेवाएं' },
  'nav.all_services': { en: 'All Services', ur: 'تمام خدمات', hi: 'सभी सेवाएं' },
  'nav.portfolio': { en: 'Our Work', ur: 'ہمارا کام', hi: 'हमारा काम' },
  'nav.contact': { en: 'Contact', ur: 'رابطہ', hi: 'संपर्क' },
  'nav.quote': { en: 'Request a Quote', ur: 'کوٹیشن طلب کریں', hi: 'कोटेशन प्राप्त करें' },
  'nav.privacy': { en: 'Privacy Policy', ur: 'پرائیویسی پالیسی', hi: 'गोपनीयता नीति' },
  'nav.terms': { en: 'Terms & Conditions', ur: 'شرائط و ضوابط', hi: 'नियम एवं शर्तें' },
  'nav.admin': { en: 'Admin Portal', ur: 'ایڈمن پورٹل', hi: 'एडमिन पोर्टल' },

  'cta.explore': { en: 'Explore Our Services', ur: 'ہماری خدمات دیکھیں', hi: 'हमारी सेवाएं देखें' },
  'cta.work': { en: 'View Our Work', ur: 'ہمارے نمونے دیکھیں', hi: 'हमारा काम देखें' },
  'cta.whatsapp': { en: 'Contact on WhatsApp', ur: 'واٹس ایپ پر رابطہ کریں', hi: 'व्हाट्सएप पर संपर्क करें' },
  'cta.quote': { en: 'Get a Quote', ur: 'کوٹیشن حاصل کریں', hi: 'कोटेशन प्राप्त करें' },
  'cta.request_quote': { en: 'Request a Quote', ur: 'کوٹیشن حاصل کریں', hi: 'कोटेशन मांगें' },
  'cta.call': { en: 'Call Now', ur: 'ابھی کال کریں', hi: 'अभी कॉल करें' },
  'cta.email': { en: 'Send Email', ur: 'ای میل بھیجیں', hi: 'ईमेल भेजें' },

  'home.kicker': {
    en: 'Serving Institutions & Publishers Across India',
    ur: 'پورے ہندوستان کے تعلیمی و دینی اداروں کی خدمت میں',
    hi: 'पूरे भारत के संस्थानों और प्रकाशकों की सेवा में',
  },
  'home.services_heading': {
    en: 'Specialized Designing, Composition & Printing Categories',
    ur: 'ڈیزائننگ، کمپوزنگ اور پرنٹنگ کے تمام شعبہ جات',
    hi: 'डिजाइनिंग, कंपोज़िंग और प्रिंटिंग की प्रमुख श्रेणियां',
  },
  'home.services_sub': {
    en: 'Choose a category to inspect every service item, language options, and request a tailored quotation.',
    ur: 'تفصیلات دیکھنے اور اپنی ضرورت کے مطابق کوٹیشن حاصل کرنے کے لیے کسی بھی شعبے کا انتخاب کریں۔',
    hi: 'विस्तृत जानकारी और अपनी आवश्यकता के अनुसार कोटेशन प्राप्त करने के लिए किसी श्रेणी को चुनें।',
  },
  'home.featured_services': {
    en: 'Popular Institutional & Publishing Solutions',
    ur: 'اداروں اور پبلشرز کی مقبول ترین خدمات',
    hi: 'संस्थानों एवं प्रकाशकों के लिए लोकप्रिय सेवाएं',
  },
  'home.portfolio_heading': {
    en: 'Design & Print Showcase',
    ur: 'ڈیزائن اور پرنٹنگ کی جھلکیاں',
    hi: 'डिज़ाइन एवं प्रिंटिंग गैलरी',
  },
  'home.portfolio_sub': {
    en: 'Browse layout demonstrations and published work uploaded by our studio. Every sample layout is transparently labeled.',
    ur: 'ہمارے اسٹوڈیو کے تیار کردہ نمونہ لے آؤٹ اور اصل کام کی تصاویر ملاحظہ کریں۔',
    hi: 'हमारे स्टूडियो द्वारा तैयार नमूना लेआउट और अपलोड किए गए वास्तविक कार्य देखें।',
  },
  'home.manuscript_title': {
    en: 'Manuscript to Bound Book — Complete Islamic Publishing Support',
    ur: 'قلمی مسودے سے مکمل کتاب تک — اسلامی پبلشنگ کی ہمہ جہت سہولت',
    hi: 'पांडुलिपि से तैयार पुस्तक तक — संपूर्ण इस्लामी प्रकाशन सहायता',
  },
  'home.manuscript_body': {
    en: 'Customers can provide handwritten manuscripts, scanned notebooks, or digital files in Urdu, Arabic, Hindi, or English. We carefully compose, format, proof-set, design the cover, print, and bind books strictly according to your required page size, layout, and paper specifications.',
    ur: 'مصنفین اور ادارے اپنے قلمی مسودات، اسکین شدہ صفحات یا ڈیجیٹل فائلیں اردو، عربی، ہندی یا انگریزی میں فراہم کر سکتے ہیں۔ ہم آپ کی مطلوبہ کتاب کے سائز، لے آؤٹ اور پرنٹنگ معیار کے مطابق کمپوزنگ، صفحہ بندی، سرورق، طباعت اور پختہ جلد بندی کی مکمل خدمت فراہم کرتے ہیں۔',
    hi: 'ग्राहक हस्तलिखित पांडुलिपियां, स्कैन की गई सामग्री या डिजिटल फाइलें दे सकते हैं। हम आपकी आवश्यक पुस्तक के आकार, लेआउट और प्रिंटिंग विनिर्देशों के अनुसार टाइपिंग, पेज सेटिंग, कवर डिज़ाइन, प्रिंटिंग और बाइंडिंग करते हैं।',
  },

  'about.title': {
    en: 'Honest Craftsmanship for Madrasas, Schools & Publishers',
    ur: 'مدارس، اسکولوں اور پبلشرز کے لیے دیانتداری اور معیار پر مبنی خدمات',
    hi: 'मदरसों, स्कूलों और प्रकाशकों के लिए ईमानदारी और गुणवत्तापूर्ण सेवा',
  },
  'about.who_we_serve': {
    en: 'Institutions & Customers We Proudly Serve',
    ur: 'جن اداروں اور حضرات کی ہم خدمت کرتے ہیں',
    hi: 'जिन संस्थानों एवं ग्राहकों की हम सेवा करते हैं',
  },
  'about.audience.madrasas': { en: 'Madrasas & Darul Ulooms', ur: 'مدارسِ اسلامیہ و دارالعلوم', hi: 'मदरसे एवं दारुल उलूम' },
  'about.audience.makatib': { en: 'Makatib & Quran Centers', ur: 'مکاتب و تحفیظ القرآن مراکز', hi: 'मकतब एवं कुरआन केंद्र' },
  'about.audience.islamic_orgs': { en: 'Islamic Institutions & Masajid', ur: 'اسلامی ادارے اور مساجد', hi: 'इस्लामी संस्थान एवं मस्जिदें' },
  'about.audience.schools': { en: 'Schools & Coaching Academies', ur: 'اسکول اور تعلیمی اکیڈمیاں', hi: 'स्कूल एवं शिक्षण संस्थान' },
  'about.audience.ed_orgs': { en: 'Educational Organizations & Trusts', ur: 'تعلیمی و فلاحی ٹرسٹ', hi: 'शैक्षणिक संगठन एवं ट्रस्ट' },
  'about.audience.publishers': { en: 'Publishers, Ulama & Authors', ur: 'پبلشرز، علماء کرام اور مصنفین', hi: 'प्रकाशक, विद्वान एवं लेखक' },
  'about.audience.individuals': { en: 'Individual & Business Customers', ur: 'انفرادی اور کاروباری گاہک', hi: 'व्यक्तिगत एवं व्यावसायिक ग्राहक' },

  'about.pillars_title': {
    en: 'Our Guiding Principles',
    ur: 'ہمارے بنیادی اصول اور پالیسی',
    hi: 'हमारे कार्य सिद्धांत और नीति',
  },
  'about.pillar.1.title': { en: 'Reasonable & Transparent Pricing', ur: 'مناسب اور شفاف قیمتیں', hi: 'उचित और पारदर्शी मूल्य' },
  'about.pillar.1.desc': {
    en: 'Clear quotations before printing begins, with special concessional pricing dedicated to Madrasas and Makatib.',
    ur: 'پرنٹنگ شروع ہونے سے پہلے واضح کوٹیشن، اور مدارس و مکاتب کے لیے خصوصی رعایتی ریٹ۔',
    hi: 'प्रिंटिंग शुरू होने से पहले स्पष्ट कोटेशन, और मदरसों व मकतबों के लिए विशेष किफायती दरें।',
  },
  'about.pillar.2.title': { en: 'Editorial & Print Quality', ur: 'تحریری و طباعتی معیار', hi: 'संपादकीय और मुद्रण गुणवत्ता' },
  'about.pillar.2.desc': {
    en: 'Respectful handling of Quranic and Hadith text, crisp Nastaleeq typography, and calibrated print colour accuracy.',
    ur: 'قرآنی آیات و احادیث کا احترام، خوبصورت نستعلیق خطاطی اور معیاری رنگوں کی درست پرنٹنگ۔',
    hi: 'कुरआन व हदीस पाठ का सम्मानजनक संयोजन, स्पष्ट नस्तालीक़ टाइपोग्राफी और सटीक रंग मुद्रण।',
  },
  'about.pillar.3.title': { en: 'Honest Business & Timely Delivery', ur: 'دیانتداری اور بروقت ترسیل', hi: 'ईमानदार व्यवहार और समय पर डिलीवरी' },
  'about.pillar.3.desc': {
    en: 'Realistic schedules, clear communication at every proof stage, and reliable dispatch across India.',
    ur: 'پروف چیکنگ کے ہر مرحلے پر واضح رابطہ اور طے شدہ وقت کے مطابق پورے ہندوستان میں ترسیل۔',
    hi: 'प्रूफ अनुमोदन के हर चरण में स्पष्ट संवाद और तय समय के अनुसार भारत भर में डिलीवरी।',
  },
  'about.india_dispatch': {
    en: 'Dispatch and delivery services are available across all states of India, arranged according to your order size, packaging, and transport preferences.',
    ur: 'آرڈر کی نوعیت اور مقدار کے مطابق پورے ہندوستان میں پارسل اور ٹرانسپورٹ کے ذریعے ڈیزائن و پرنٹنگ کی ترسیل کا انتظام دستیاب ہے۔',
    hi: 'ऑर्डर की आवश्यकता और डिलीवरी व्यवस्था के अनुसार भारत के सभी हिस्सों में पार्सल व ट्रांसपोर्ट द्वारा डिस्पैच उपलब्ध है।',
  },

  'policy.madrasa_note': {
    en: 'Special affordable pricing for Madrasas, Makatib, and Islamic institutions.',
    ur: 'مدارسِ اسلامیہ اور مکاتب کے لیے خصوصی مناسب اور رعایتی قیمتیں۔',
    hi: 'मदरसों, मकतबों और इस्लामी संस्थानों के लिए विशेष किफायती मूल्य।',
  },

  'services.all_categories': { en: 'All Categories', ur: 'تمام زمرے', hi: 'सभी श्रेणियां' },
  'services.search_placeholder': {
    en: 'Search services (e.g., Ramadan Jantari, ID Card, Urdu Book)...',
    ur: 'خدمات تلاش کریں (مثلاً رمضان جنتری، آئی ڈی کارڈ، اردو کتاب)...',
    hi: 'सेवाएं खोजें (जैसे रमज़ान जंतरी, आईडी कार्ड, उर्दू किताब)...',
  },
  'services.count_items': { en: 'Services Included', ur: 'شامل خدمات', hi: 'शामिल सेवाएं' },
  'services.price_contact': { en: 'Contact for Price', ur: 'قیمت کے لیے رابطہ کریں', hi: 'मूल्य के लिए संपर्क करें' },

  'portfolio.title': { en: 'Portfolio & Design Showcase', ur: 'پورٹ فولیو اور ہمارے کام کے نمونے', hi: 'पोर्टफोलियो एवं हमारे कार्य' },
  'portfolio.subtitle': {
    en: 'Explore completed prints uploaded by our studio alongside clearly labeled sample layout demonstrations.',
    ur: 'اسٹوڈیو کے اصل پرنٹ شدہ کام اور واضح طور پر نشان زدہ نمونہ لے آؤٹس دیکھیں۔',
    hi: 'हमारे स्टूडियो द्वारा अपलोड किए गए वास्तविक कार्य और स्पष्ट रूप से चिह्नित नमूना लेआउट देखें।',
  },
  'portfolio.search': {
    en: 'Search gallery by title or category...',
    ur: 'عنوان یا زمرے کے لحاظ سے تلاش کریں...',
    hi: 'शीर्षक या श्रेणी से खोजें...',
  },
  'portfolio.grid': { en: 'Grid View', ur: 'گرڈ ویو', hi: 'ग्रिड व्यू' },
  'portfolio.masonry': { en: 'Masonry View', ur: 'میسنری ویو', hi: 'मेसनरी व्यू' },
  'portfolio.sample_label': {
    en: 'Sample Layout Demonstration',
    ur: 'نمونہ لے آؤٹ (ڈیمو)',
    hi: 'नमूना लेआउट (डेमो)',
  },
  'portfolio.genuine_label': {
    en: 'Studio Portfolio Work',
    ur: 'اسٹوڈیو کا اصل کام',
    hi: 'स्टूडियो पोर्टफोलियो कार्य',
  },
  'portfolio.empty': {
    en: 'No portfolio items matched your selected filter.',
    ur: 'آپ کے منتخب کردہ فلٹر کے مطابق کوئی تصویر نہیں ملی۔',
    hi: 'चयनित फ़िल्टर से मेल खाने वाला कोई कार्य नहीं मिला।',
  },
  'portfolio.zoom_hint': {
    en: 'Click image to open full-screen preview & zoom',
    ur: 'بڑی تصویر اور زوم کے لیے کلک کریں',
    hi: 'पूर्ण-स्क्रीन पूर्वावलोकन और ज़ूम के लिए क्लिक करें',
  },

  'quote.title': {
    en: 'Request a Quotation & Submit Order Inquiry',
    ur: 'کوٹیشن حاصل کریں اور آرڈر کی تفصیلات بھیجیں',
    hi: 'कोटेशन मांगें और ऑर्डर पूछताछ भेजें',
  },
  'quote.subtitle': {
    en: 'Share your printing, designing, or book publishing requirements. You will receive a unique Inquiry Reference Number and can also forward your summary directly on WhatsApp.',
    ur: 'اپنی ڈیزائننگ، پرنٹنگ یا کتاب پبلشنگ کی تفصیلات درج کریں۔ فارم جمع کرنے پر آپ کو ایک منفرد انکوائری نمبر ملے گا جسے آپ براہِ راست واٹس ایپ پر بھی بھیج سکتے ہیں۔',
    hi: 'अपनी डिजाइनिंग, प्रिंटिंग या पुस्तक प्रकाशन आवश्यकताओं को साझा करें। सबमिट करने पर आपको एक यूनिक पूछताछ नंबर मिलेगा जिसे आप सीधे व्हाट्सएप पर भेज सकते हैं।',
  },
  'form.customer_name': { en: 'Customer / Institution Name', ur: 'گاہک یا ادارے کا نام', hi: 'ग्राहक या संस्थान का नाम' },
  'form.mobile': { en: 'Mobile Number', ur: 'موبائل نمبر', hi: 'मोबाइल नंबर' },
  'form.whatsapp': { en: 'WhatsApp Number', ur: 'واٹس ایپ نمبر', hi: 'व्हाट्सएप नंबर' },
  'form.city': { en: 'City / Town', ur: 'شہر / قصبہ', hi: 'शहर / कस्बा' },
  'form.state': { en: 'State', ur: 'ریاست (اسٹیٹ)', hi: 'राज्य' },
  'form.category': { en: 'Service Category', ur: 'سروس کا زمرہ', hi: 'सेवा श्रेणी' },
  'form.product': { en: 'Required Product / Service', ur: 'مطلوبہ پروڈکٹ یا سروس', hi: 'आवश्यक उत्पाद या सेवा' },
  'form.quantity': { en: 'Quantity', ur: 'تعداد', hi: 'मात्रा' },
  'form.dimensions': { en: 'Size / Dimensions', ur: 'سائز / پیمائش', hi: 'आकार / माप' },
  'form.order_type': { en: 'Service Scope', ur: 'کام کی نوعیت', hi: 'सेवा का प्रकार' },
  'form.design_only': { en: 'Design Only', ur: 'صرف ڈیزائننگ', hi: 'केवल डिज़ाइन' },
  'form.design_printing': { en: 'Design + Printing', ur: 'ڈیزائن + پرنٹنگ دونوں', hi: 'डिज़ाइन + प्रिंटिंग दोनों' },
  'form.required_language': { en: 'Required Language(s)', ur: 'مطلوبہ زبان', hi: 'आवश्यक भाषा' },
  'form.reference_file': {
    en: 'Upload Reference Image or PDF (Optional)',
    ur: 'حوالہ جاتی تصویر یا پی ڈی ایف اپ لوڈ کریں (اختیاری)',
    hi: 'संदर्भ चित्र या पीडीएफ अपलोड करें (वैकल्पिक)',
  },
  'form.instructions': { en: 'Additional Instructions', ur: 'مزید ہدایات و تفصیلات', hi: 'अतिरिक्त निर्देश' },
  'form.submit': { en: 'Submit Inquiry', ur: 'انکوائری جمع کریں', hi: 'पूछताछ सबमिट करें' },
  'form.send_whatsapp': { en: 'Send on WhatsApp', ur: 'واٹس ایپ پر بھیجیں', hi: 'व्हाट्सएप पर भेजें' },
  'form.success_title': {
    en: 'Inquiry Recorded Successfully',
    ur: 'آپ کی انکوائری کامیابی سے محفوظ ہو گئی ہے',
    hi: 'आपकी पूछताछ सफलतापूर्वक दर्ज हो गई है',
  },
  'form.inquiry_ref': { en: 'Inquiry Reference Number', ur: 'انکوائری نمبر', hi: 'पूछताछ संदर्भ संख्या' },
  'form.whatsapp_note': {
    en: 'Click below to open WhatsApp with your inquiry details pre-filled for immediate discussion.',
    ur: 'فوری گفتگو کے لیے نیچے دیے گئے بٹن سے اپنی تفصیلات کے ساتھ واٹس ایپ چیٹ کھولیں۔',
    hi: 'तुरंत बातचीत के लिए नीचे दिए गए बटन पर क्लिक करके अपनी जानकारी के साथ व्हाट्सएप खोलें।',
  },

  'contact.title': { en: 'Contact FAHMI GRAPHICS & DESIGNER', ur: 'فہمی گرافکس اینڈ ڈیزائنر سے رابطہ کریں', hi: 'फहमी ग्राफिक्स एंड डिज़ाइनर से संपर्क करें' },
  'contact.subtitle': {
    en: 'Reach out by phone, WhatsApp, email, or submit your message below for quotes and consultations.',
    ur: 'کوٹیشن اور مشورے کے لیے فون، واٹس ایپ، ای میل یا نیچے دیے گئے فارم کے ذریعے رابطہ کریں۔',
    hi: 'कोटेशन और परामर्श के लिए फोन, व्हाट्सएप, ईमेल या नीचे दिए गए फॉर्म के माध्यम से संपर्क करें।',
  },
  'contact.direct_channels': { en: 'Direct Contact Channels', ur: 'براہِ راست رابطہ ذرائع', hi: 'सीधे संपर्क माध्यम' },
  'contact.phone_whatsapp': { en: 'Mobile & WhatsApp', ur: 'موبائل اور واٹس ایپ', hi: 'मोबाइल और व्हाट्सएप' },
  'contact.email_label': { en: 'Email Address', ur: 'ای میل ایڈریس', hi: 'ईमेल पता' },
  'contact.service_area': { en: 'Service Coverage', ur: 'خدمت کا دائرہ کار', hi: 'सेवा क्षेत्र' },
  'contact.map_label': { en: 'Location Map', ur: 'لوکیشن میپ', hi: 'लोकेशन मैप' },
  'contact.send_message': { en: 'Send a Message / Quick Inquiry', ur: 'پیغام یا مختصر انکوائری بھیجیں', hi: 'संदेश या त्वरित पूछताछ भेजें' },

  'footer.quick_links': { en: 'Quick Links', ur: 'اہم روابط', hi: 'त्वरित लिंक' },
  'footer.service_links': { en: 'Core Services', ur: 'اہم خدمات', hi: 'प्रमुख सेवाएं' },
  'footer.legal': { en: 'Legal & Admin', ur: 'قانونی و انتظامی', hi: 'नीतियां एवं एडमिन' },
  'footer.rights': {
    en: 'All rights reserved.',
    ur: 'جملہ حقوق محفوظ ہیں۔',
    hi: 'सर्वाधिकार सुरक्षित।',
  },
};

export const PORTFOLIO_CATEGORY_LABELS: Record<string, DictEntry> = {
  'Flex Banners': { en: 'Flex Banners', ur: 'فلیکس بینرز', hi: 'फ्लैक्स बैनर' },
  'Madrasa Designs': { en: 'Madrasa Designs', ur: 'مدارس ڈیزائن', hi: 'मदरसा डिज़ाइन' },
  'Ramadan Calendars': { en: 'Ramadan Calendars', ur: 'رمضان کیلنڈرز', hi: 'रमज़ान कैलेंडर' },
  'Islamic Calendars': { en: 'Islamic Calendars', ur: 'اسلامی کیلنڈرز', hi: 'इस्लामी कैलेंडर' },
  'ID Cards': { en: 'ID Cards', ur: 'آئی ڈی کارڈز', hi: 'आईडी कार्ड' },
  'Wedding Cards': { en: 'Wedding Cards', ur: 'شادی کارڈز', hi: 'शादी कार्ड' },
  'Visiting Cards': { en: 'Visiting Cards', ur: 'وزٹنگ کارڈز', hi: 'विजिटिंग कार्ड' },
  'Islamic Books': { en: 'Islamic Books', ur: 'اسلامی کتب', hi: 'इस्लामी किताबें' },
  'Book Covers': { en: 'Book Covers', ur: 'کتابوں کے سرورق', hi: 'बुक कवर' },
  Certificates: { en: 'Certificates', ur: 'سرٹیفکیٹس و اسناد', hi: 'प्रमाण पत्र' },
  Forms: { en: 'Forms', ur: 'فارمز', hi: 'फॉर्म' },
  Posters: { en: 'Posters', ur: 'پوسٹرز', hi: 'पोस्टर' },
  'Printing Samples': { en: 'Printing Samples', ur: 'پرنٹنگ کے نمونے', hi: 'प्रिंटिंग सैंपल' },
  'Other Graphic Designs': { en: 'Other Graphic Designs', ur: 'دیگر گرافک ڈیزائن', hi: 'अन्य ग्राफिक डिज़ाइन' },
};
