import { db, logActivity } from './db.ts';

interface SeedCategory {
  id: string;
  slug: string;
  title_en: string;
  title_ur: string;
  title_hi: string;
  description_en: string;
  description_ur: string;
  description_hi: string;
  image_url: string;
  sort_order: number;
}

interface SeedService {
  category_id: string;
  title_en: string;
  title_ur: string;
  title_hi: string;
  description_en: string;
  description_ur: string;
  description_hi: string;
  featured: number;
}

const CATEGORIES: SeedCategory[] = [
  {
    id: 'madrasa-services',
    slug: 'madrasa',
    title_en: 'Madrasa & Islamic Institution Services',
    title_ur: 'مدارس و اسلامی اداروں کی خدمات',
    title_hi: 'मदरसा एवं इस्लामी संस्थान सेवाएं',
    description_en:
      'Complete designing and printing solutions for Madrasas and Makatib including admission banners, annual jalsa posters, student ID cards, certificates, registers, and exam papers.',
    description_ur:
      'مدارس اور مکاتب کے لیے داخلہ بینرز، سالانہ جلسہ پوسٹرز، طلبہ شناختی کارڈز، اسناد، رجسٹرز اور امتحانی پرچوں کی مکمل ڈیزائننگ و پرنٹنگ۔',
    description_hi:
      'मदरसों और मकतबों के लिए प्रवेश बैनर, वार्षिक जलसा पोस्टर, छात्र आईडी कार्ड, प्रमाण पत्र, रजिस्टर और परीक्षा पत्रों की संपूर्ण डिजाइनिंग और प्रिंटिंग।',
    image_url: '/src/assets/images/id_cards_certificates_set_1796870124442.jpg',
    sort_order: 1,
  },
  {
    id: 'islamic-calendars',
    slug: 'islamic-calendars',
    title_en: 'Islamic Calendars & Ramadan Products',
    title_ur: 'اسلامی کیلنڈرز اور رمضان المبارک کی مطبوعات',
    title_hi: 'इस्लामी कैलेंडर एवं रमज़ान उत्पाद',
    description_en:
      'Custom Ramadan Jantari, Sehri & Iftar timetables, Hijri wall calendars, and institutional prayer schedules designed with precision and traditional Islamic aesthetics.',
    description_ur:
      'رمضان جنتری، سحری و افطار کے نقشہ جات، ہجری وال کیلنڈرز اور نماز کے اوقات کے چارٹ خوبصورت اسلامی ڈیزائن کے ساتھ۔',
    description_hi:
      'रमज़ान जंतरी, सहरी व इफ्तार टाइमटेबल, हिजरी वॉल कैलेंडर और नमाज़ समय सारणी आकर्षक इस्लामी डिज़ाइन के साथ।',
    image_url: '/src/assets/images/ramadan_calendar_layout_1796870125370.jpg',
    sort_order: 2,
  },
  {
    id: 'graphic-designing',
    slug: 'graphic-designing',
    title_en: 'Graphic Designing',
    title_ur: 'پروفیشنل گرافک ڈیزائننگ',
    title_hi: 'प्रोफेशनल ग्राफिक डिजाइनिंग',
    description_en:
      'Creative layout and visual branding for flex banners, Islamic event posters, wedding cards, visiting cards, book covers, logos, brochures, and social media graphics.',
    description_ur:
      'فلیکس بینرز، اشتہارات، سوشل میڈیا پوسٹرز، شادی کارڈز، وزٹنگ کارڈز، کتابوں کے سرورق اور لوگو کی تخلیقی ڈیزائننگ۔',
    description_hi:
      'फ्लैक्स बैनर, विज्ञापन, सोशल मीडिया पोस्टर, शादी कार्ड, विजिटिंग कार्ड, किताब कवर और लोगो की रचनात्मक डिजाइनिंग।',
    image_url: '/src/assets/images/hero_studio_showcase_1796870123180.jpg',
    sort_order: 3,
  },
  {
    id: 'printing-services',
    slug: 'printing',
    title_en: 'Printing Services',
    title_ur: 'معیاری پرنٹنگ سروسز',
    title_hi: 'गुणवत्तापूर्ण प्रिंटिंग सेवाएं',
    description_en:
      'High-resolution flex printing, offset colour and black & white printing, PVC ID card printing, bulk books, calendars, pamphlets, and custom invitations.',
    description_ur:
      'ہائی ریزولوشن فلیکس پرنٹنگ، آفسیٹ کلر اور بلیک اینڈ وائٹ پرنٹنگ، پی وی سی آئی ڈی کارڈ، کتب اور بلک پرنٹنگ۔',
    description_hi:
      'हाई-रिज़ॉल्यूशन फ्लैक्स प्रिंटिंग, ऑफसेट रंगीन व ब्लैक एंड व्हाइट प्रिंटिंग, पीवीसी आईडी कार्ड, किताबें और बल्क प्रिंटिंग।',
    image_url: '/src/assets/images/printing_press_production_1796870125490.jpg',
    sort_order: 4,
  },
  {
    id: 'islamic-books',
    slug: 'islamic-books',
    title_en: 'Islamic Books & Publishing',
    title_ur: 'اسلامی کتب کی کمپوزنگ اور پبلشنگ',
    title_hi: 'इस्लामी किताबें एवं प्रकाशन',
    description_en:
      'End-to-end Urdu Nastaleeq, Arabic, Hindi, and English book typing, Quranic & Hadith text typesetting, page formatting, cover design, printing, and binding from manuscripts or digital files.',
    description_ur:
      'اردو نستعلیق، عربی، ہندی اور انگریزی کتب کی ٹائپنگ، قرآنی و حدیثی متن کی کمپوزنگ، صفحہ بندی، سرورق، طباعت اور جلد بندی کی مکمل سہولت۔',
    description_hi:
      'उर्दू नस्तालीक़, अरबी, हिंदी और अंग्रेजी किताब टाइपिंग, कुरआन व हदीस टेक्स्ट कंपोज़िंग, पेज सेटिंग, कवर डिज़ाइन, प्रिंटिंग और बाइंडिंग।',
    image_url: '/src/assets/images/madrasa_publishing_craft_1796870123937.jpg',
    sort_order: 5,
  },
  {
    id: 'school-services',
    slug: 'school',
    title_en: 'School & Educational Services',
    title_ur: 'اسکول اور تعلیمی اداروں کی خدمات',
    title_hi: 'स्कूल एवं शैक्षणिक सेवाएं',
    description_en:
      'Tailored print and identity materials for schools and academies: student & teacher ID cards, admission forms, report cards, exam papers, school registers, and educational charts.',
    description_ur:
      'اسکولوں اور تعلیمی اداروں کے لیے اسٹوڈنٹ و ٹیچر آئی ڈی کارڈز، داخلہ فارم، رپورٹ کارڈز، امتحانی پرچے اور رجسٹرز۔',
    description_hi:
      'स्कूलों और शिक्षण संस्थानों के लिए छात्र व शिक्षक आईडी कार्ड, प्रवेश फॉर्म, रिपोर्ट कार्ड, परीक्षा पत्र और स्कूल रजिस्टर।',
    image_url: '/src/assets/images/id_cards_certificates_set_1796870124442.jpg',
    sort_order: 6,
  },
  {
    id: 'business-personal',
    slug: 'business-personal',
    title_en: 'Business & Personal Printing',
    title_ur: 'کاروباری اور ذاتی پرنٹنگ سروسز',
    title_hi: 'व्यावसायिक एवं व्यक्तिगत प्रिंटिंग',
    description_en:
      'Elegant wedding invitations, business & visiting cards, shop flex banners, pamphlets, brochures, letterheads, and promotional print materials.',
    description_ur:
      'شادی کے خوبصورت کارڈز، بزنس و وزٹنگ کارڈز، دکان کے فلیکس بینرز، پمفلٹ، بروشرز اور لیٹر ہیڈز۔',
    description_hi:
      'आकर्षक शादी के निमंत्रण पत्र, बिजनेस व विजिटिंग कार्ड, दुकान के बैनर, पैम्फलेट, ब्रोशर और लेटरहेड।',
    image_url: '/src/assets/images/wedding_visiting_cards_1796870124465.jpg',
    sort_order: 7,
  },
];

const SERVICES: SeedService[] = [
  // A. Madrasa & Islamic Institution Services (16)
  {
    category_id: 'madrasa-services',
    title_en: 'Madrasa Annual Function Banners',
    title_ur: 'مدارس کے سالانہ جلسہ کے بینرز',
    title_hi: 'मदरसा वार्षिक जलसा बैनर',
    description_en: 'Large-format decorative flex and stage backdrops for Jalsa-e-Dastarbandi and annual programs.',
    description_ur: 'جلسہ دستار بندی اور سالانہ تقاریب کے لیے خوبصورت فلیکس اور اسٹیج بینرز۔',
    description_hi: 'जलसा-ए-दस्तारबंदी और वार्षिक कार्यक्रमों के लिए आकर्षक फ्लैक्स और स्टेज बैनर।',
    featured: 1,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Madrasa Admission Banners',
    title_ur: 'مدارس کے داخلہ بینرز',
    title_hi: 'मदरसा प्रवेश (दाखिला) बैनर',
    description_en: 'Clear, informative admission campaign banners in Urdu, Hindi, and English.',
    description_ur: 'اردو، ہندی اور انگریزی میں دلکش اور واضح داخلہ مہم کے بینرز۔',
    description_hi: 'उर्दू, हिंदी और अंग्रेजी में स्पष्ट और आकर्षक दाखिला अभियान बैनर।',
    featured: 1,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Madrasa Advertisement Posters',
    title_ur: 'مدارس کے اشتہاری پوسٹرز',
    title_hi: 'मदरसा विज्ञापन पोस्टर',
    description_en: 'Wall posters and appeal flyers for Ramadan Zakat, Sadaqah, and institutional events.',
    description_ur: 'رمضان اپیل، زکوٰۃ و صدقات اور دینی پروگراموں کے اشتہاری پوسٹرز۔',
    description_hi: 'रमज़ान अपील, ज़कात व सदक़ात और धार्मिक कार्यक्रमों के प्रचार पोस्टर।',
    featured: 0,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Madrasa Prospectus',
    title_ur: 'مدارس کا پراسپیکٹس (تعارفی کتابچہ)',
    title_hi: 'मदरसा प्रॉस्पेक्टस',
    description_en: 'Multi-page institutional booklets detailing curriculum, facilities, and admission guidelines.',
    description_ur: 'نصابِ تعلیم، سہولیات اور قواعدِ داخلہ پر مشتمل معیاری تعارفی کتابچہ۔',
    description_hi: 'पाठ्यक्रम, सुविधाओं और प्रवेश नियमों पर आधारित बहु-पृष्ठीय विवरणिका।',
    featured: 0,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Madrasa Forms',
    title_ur: 'مدارس کے داخلہ و دفتری فارم',
    title_hi: 'मदरसा प्रवेश एवं कार्यालय फॉर्म',
    description_en: 'Admission forms, hostel allotment forms, fee slips, and leave application books.',
    description_ur: 'داخلہ فارم، اقامتی فارم، فیس رسیدیں اور رخصت کے فارمز۔',
    description_hi: 'प्रवेश फॉर्म, छात्रावास फॉर्म, शुल्क रसीद और अवकाश आवेदन पत्र।',
    featured: 0,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Madrasa Certificates',
    title_ur: 'مدارس کی اسناد اور سرٹیفکیٹس',
    title_hi: 'मदरसा प्रमाण पत्र (सनद)',
    description_en: 'Ornamental Islamic bordered certificates for Alimiyat, Fazilat, Qirat, and annual merit.',
    description_ur: 'عالمیت، فضیلت، قرأت اور سالانہ انعامات کی خوبصورت اسلامی حاشیہ والی اسناد۔',
    description_hi: 'आलिमियत, फज़ीलत, क़िरात और वार्षिक पुरस्कारों के लिए पारंपरिक बॉर्डर वाले प्रमाण पत्र।',
    featured: 0,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Student ID Cards',
    title_ur: 'طلبہ کے شناختی کارڈز',
    title_hi: 'छात्र पहचान पत्र (ID कार्ड)',
    description_en: 'Durable PVC student ID cards with Madrasa emblem, barcode/QR, and printed lanyards.',
    description_ur: 'مضبوط پی وی سی طلبہ کارڈز مع لوگو، بارکوڈ اور پرنٹڈ ڈوری (لین یارڈ)۔',
    description_hi: 'मदरसा लोगो, बारकोड और प्रिंटेड डोरी के साथ टिकाऊ पीवीसी छात्र आईडी कार्ड।',
    featured: 1,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Teacher ID Cards',
    title_ur: 'اساتذہ و عملہ کے شناختی کارڈز',
    title_hi: 'शिक्षक एवं स्टाफ आईडी कार्ड',
    description_en: 'Official staff and faculty PVC identity cards tailored for Madrasa administration.',
    description_ur: 'اساتذہ کرام اور دفتری عملے کے لیے باوقار شناختی کارڈز۔',
    description_hi: 'शिक्षकों और प्रबंधन स्टाफ के लिए आधिकारिक पीवीसी पहचान पत्र।',
    featured: 0,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Madrasa Registers',
    title_ur: 'مدارس کے دفتری و تعلیمی رجسٹرز',
    title_hi: 'मदरसा कार्यालय एवं प्रवेश रजिस्टर',
    description_en: 'Custom-ruled hardbound admission registers, stock books, and cash ledgers.',
    description_ur: 'مضبوط جلد بندی کے ساتھ داخلہ رجسٹر، اسٹاک بک اور حساب کتاب کے رجسٹر۔',
    description_hi: 'मजबूत बाइंडिंग के साथ कस्टम प्रवेश रजिस्टर, स्टॉक और लेखा रजिस्टर।',
    featured: 0,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Attendance Registers',
    title_ur: 'حاضری کے رجسٹرز',
    title_hi: 'उपस्थिति (हाज़िरी) रजिस्टर',
    description_en: 'Monthly student and teacher attendance registers in Urdu, English, or bilingual format.',
    description_ur: 'طلبہ اور اساتذہ کی ماہانہ حاضری کے رجسٹرز اردو یا دو لسانی فارمیٹ میں۔',
    description_hi: 'उर्दू या द्विभाषी प्रारूप में मासिक छात्र एवं शिक्षक उपस्थिति रजिस्टर।',
    featured: 0,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Examination Papers',
    title_ur: 'سالانہ و ششماہی امتحانی پرچے',
    title_hi: 'परीक्षा प्रश्न पत्र',
    description_en: 'Confidential composing and clean printing of Arabic, Urdu, Hindi, and English question papers.',
    description_ur: 'عربی، اردو، ہندی اور انگریزی امتحانی پرچوں کی رازداری کے ساتھ کمپوزنگ و طباعت۔',
    description_hi: 'अरबी, उर्दू, हिंदी और अंग्रेजी परीक्षा प्रश्न पत्रों की गोपनीय कंपोज़िंग व प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Result Sheets',
    title_ur: 'نتائج کے نقشے اور رزلٹ شیٹس',
    title_hi: 'परीक्षा परिणाम पत्रक',
    description_en: 'Structured examination mark sheets, grade cards, and consolidated class result ledgers.',
    description_ur: 'امتحانی رزلٹ کارڈز اور کلاس وار نمبرات کے مکمل چارٹس۔',
    description_hi: 'व्यवस्थित अंक तालिकाएं, प्रगति पत्र और कक्षा परिणाम रजिस्टर।',
    featured: 0,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Annual Reports',
    title_ur: 'سالانہ تعلیمی و مالی رپورٹس (روداد)',
    title_hi: 'वार्षिक प्रगति एवं लेखा रिपोर्ट',
    description_en: 'Cleanly formatted annual progress and financial audit booklets for donors and trustees.',
    description_ur: 'معاونین اور اراکینِ شوریٰ کے لیے سالانہ تعلیمی و مالی کارکردگی کی معیاری روداد۔',
    description_hi: 'सहयोगियों व ट्रस्टियों के लिए वार्षिक शैक्षणिक एवं वित्तीय विवरण पुस्तिका।',
    featured: 0,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Islamic Educational Charts',
    title_ur: 'اسلامی تعلیمی و اصلاحی چارٹس',
    title_hi: 'इस्लामी शैक्षणिक चार्ट',
    description_en: 'Classroom wall charts for Masnoon Duas, Wudu, Salah, Arabic alphabet, and Islamic manners.',
    description_ur: 'کمرہ جماعت کے لیے مسنون دعائیں، وضو، نماز، عربی حروف اور آدابِ زندگی کے چارٹس۔',
    description_hi: 'कक्षाओं के लिए मसनून दुआएं, वुज़ू, नमाज़, अरबी वर्णमाला और शिष्टाचार चार्ट।',
    featured: 0,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Hifz and Nazirah Certificates',
    title_ur: 'اسنادِ حفظِ قرآن و ناظرہ',
    title_hi: 'हिफ्ज़ एवं नाज़िरा प्रमाण पत्र',
    description_en: 'Prestigious gold-toned calligraphic Sanad certificates for Hifz-ul-Quran and Nazirah graduates.',
    description_ur: 'تکمیلِ حفظِ قرآن اور ناظرہ کے طلبہ کے لیے سنہری خطاطی سے مزین اسناد۔',
    description_hi: 'हिफ्ज़-उल-कुरआन और नाज़िरा पूर्ण करने वाले छात्रों के लिए सुनहरे बॉर्डर वाली सनद।',
    featured: 1,
  },
  {
    category_id: 'madrasa-services',
    title_en: 'Madrasa Calendars',
    title_ur: 'مدارس کے خصوصی کیلنڈرز',
    title_hi: 'मदरसा विशेष कैलेंडर',
    description_en: 'Annual Madrasa wall calendars featuring Hijri-Gregorian dates, photos, and appeal notes.',
    description_ur: 'ہجری و عیسوی تاریخوں، تصاویر اور تعارفی پیغامات پر مشتمل مدارس کے سالانہ کیلنڈرز۔',
    description_hi: 'हिजरी-ईसवी तिथियों, संस्थान की तस्वीरों और अपील संदेश वाले वार्षिक कैलेंडर।',
    featured: 0,
  },

  // B. Islamic Calendars & Ramadan Products (9)
  {
    category_id: 'islamic-calendars',
    title_en: 'Ramadan Timetables',
    title_ur: 'رمضان ٹائم ٹیبل (نقشہ اوقات)',
    title_hi: 'रमज़ान समय सारणी',
    description_en: 'Accurate city-wise Sehri & Iftar timetable charts ready for masjid and household distribution.',
    description_ur: 'شہر کے مطابق سحری و افطار کے درست اوقات پر مشتمل نقشہ، مساجد اور گھروں کے لیے۔',
    description_hi: 'शहरवार सटीक सहरी व इफ्तार समय सारणी, मस्जिदों और घरों में वितरण के लिए।',
    featured: 1,
  },
  {
    category_id: 'islamic-calendars',
    title_en: 'Ramadan Jantari',
    title_ur: 'رمضان جنتری',
    title_hi: 'रमज़ान जंतरी',
    description_en: 'Traditional and modern Ramadan Jantari layouts with duas, Taraweeh guidance, and Hijri dates.',
    description_ur: 'مسنون دعاؤں، مسائل اور ہجری تاریخوں کے ساتھ دیدہ زیب رمضان جنتری۔',
    description_hi: 'मसनून दुआओं, जरूरी मसाइल और हिजरी तिथियों के साथ आकर्षक रमज़ान जंतरी।',
    featured: 1,
  },
  {
    category_id: 'islamic-calendars',
    title_en: 'Hijri Calendars',
    title_ur: 'ہجری کیلنڈرز',
    title_hi: 'हिजरी कैलेंडर',
    description_en: 'Islamic lunar month calendars highlighting Ashura, Eidain, and blessed nights.',
    description_ur: 'قمری مہینوں، اہم اسلامی ایام اور عیدین کی نشان دہی کے ساتھ ہجری کیلنڈر۔',
    description_hi: 'चांद के महीनों, महत्वपूर्ण इस्लामी दिनों और ईद के विवरण सहित हिजरी कैलेंडर।',
    featured: 0,
  },
  {
    category_id: 'islamic-calendars',
    title_en: 'Islamic Yearly Calendars',
    title_ur: 'اسلامی سالانہ کیلنڈرز',
    title_hi: 'इस्लामी वार्षिक कैलेंडर',
    description_en: 'Single-sheet and 6/12-page Islamic yearly wall calendars with custom institution branding.',
    description_ur: 'ادارے کے نام و پیغام کے ساتھ یک ورقی اور کثیر ورقی سالانہ اسلامی کیلنڈر۔',
    description_hi: 'संस्थान के नाम व संदेश के साथ एक-पृष्ठ या बहु-पृष्ठ वार्षिक इस्लामी कैलेंडर।',
    featured: 0,
  },
  {
    category_id: 'islamic-calendars',
    title_en: 'Gregorian Calendars',
    title_ur: 'عیسوی و ہجری مشترکہ کیلنڈرز',
    title_hi: 'ग्रेगोरियन (ईसवी-हिजरी) कैलेंडर',
    description_en: 'Combined Gregorian and Hijri date wall calendars for schools, offices, and businesses.',
    description_ur: 'اسکولوں، دفاتر اور کاروباری اداروں کے لیے عیسوی و ہجری تاریخوں والا کیلنڈر۔',
    description_hi: 'स्कूलों, कार्यालयों और व्यापार के लिए ईसवी व हिजरी संयुक्त तिथि कैलेंडर।',
    featured: 0,
  },
  {
    category_id: 'islamic-calendars',
    title_en: 'Prayer Timetables',
    title_ur: 'اوقاتِ نماز کے چارٹس',
    title_hi: 'नमाज़ समय सारणी चार्ट',
    description_en: 'Permanent and seasonal Salah timetable boards for Masajid and Islamic centers.',
    description_ur: 'مساجد اور اسلامی مراکز کے لیے دائمی و موسمی اوقاتِ نماز کے چارٹس۔',
    description_hi: 'मस्जिदों और इस्लामी केंद्रों के लिए स्थायी व मौसमी नमाज़ समय बोर्ड।',
    featured: 0,
  },
  {
    category_id: 'islamic-calendars',
    title_en: 'Sehri and Iftar Timetables',
    title_ur: 'سحری اور افطار کے نقشے',
    title_hi: 'सहरी एवं इफ्तार टाइमटेबल',
    description_en: 'Pocket cards, sticker calendars, and large wall charts for Ramadan fasting hours.',
    description_ur: 'پاکٹ کارڈز، اسٹیکرز اور وال چارٹ کی شکل میں سحری و افطار کے اوقات۔',
    description_hi: 'पॉकेट कार्ड, स्टिकर और वॉल चार्ट के रूप में सहरी व इफ्तार समय।',
    featured: 0,
  },
  {
    category_id: 'islamic-calendars',
    title_en: 'Islamic Wall Calendars',
    title_ur: 'دیواری اسلامی کیلنڈرز',
    title_hi: 'इस्लामी दीवार कैलेंडर',
    description_en: 'High-GSM gloss or matte art-paper wall calendars with tin-mounting or spiral binding.',
    description_ur: 'معیاری آرٹ پیپر، ٹن پٹی یا اسپائرل بائنڈنگ کے ساتھ خوبصورت دیواری کیلنڈرز۔',
    description_hi: 'उत्कृष्ट आर्ट पेपर और टिन-पट्टी या स्पाइरल बाइंडिंग के साथ दीवार कैलेंडर।',
    featured: 0,
  },
  {
    category_id: 'islamic-calendars',
    title_en: 'Custom Madrasa Calendars',
    title_ur: 'کسٹم مدرسہ کیلنڈرز',
    title_hi: 'कस्टम मदरसा कैलेंडर',
    description_en: 'Bespoke calendars featuring Madrasa campus visuals, achievements, and donation details.',
    description_ur: 'مدرسے کی تصاویر، تعلیمی خدمات اور تعاون کی تفصیلات پر مشتمل خصوصی کیلنڈرز۔',
    description_hi: 'मदरसा परिसर के चित्रों, उपलब्धियों और सहयोग विवरण के साथ कस्टम कैलेंडर।',
    featured: 0,
  },

  // C. Graphic Designing (16)
  {
    category_id: 'graphic-designing',
    title_en: 'Flex Banner Design',
    title_ur: 'فلیکس بینر ڈیزائننگ',
    title_hi: 'फ्लैक्स बैनर डिज़ाइन',
    description_en: 'Print-ready high-DPI flex designs for events, institutions, shops, and public programs.',
    description_ur: 'تقاریب، اداروں اور دکانوں کے لیے ہائی ریزولوشن پرنٹ ریڈی فلیکس ڈیزائن۔',
    description_hi: 'कार्यक्रमों, संस्थानों और दुकानों के लिए हाई-रेज़ॉल्यूशन प्रिंट-रेडी फ्लैक्स डिज़ाइन।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Advertisement Design',
    title_ur: 'اشتہارات اور تشہیری ڈیزائن',
    title_hi: 'विज्ञापन (ऐड) डिज़ाइन',
    description_en: 'Clean commercial and institutional advertisements for print newspapers, magazines, and digital.',
    description_ur: 'اخبارات، رسائل اور تشہیری مہمات کے لیے پروفیشنل اشتہاری ڈیزائن۔',
    description_hi: 'अखबारों, पत्रिकाओं और प्रचार अभियानों के लिए आकर्षक विज्ञापन डिज़ाइन।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Social Media Posters',
    title_ur: 'سوشل میڈیا پوسٹرز',
    title_hi: 'सोशल मीडिया पोस्टर',
    description_en: 'Crisp WhatsApp, Instagram, and Facebook event announcements and greeting creatives.',
    description_ur: 'واٹس ایپ، انسٹاگرام اور فیس بک کے لیے دینی، تعلیمی اور کاروباری پوسٹرز۔',
    description_hi: 'व्हाट्सएप, इंस्टाग्राम और फेसबुक के लिए कार्यक्रम घोषणा और शुभकामना पोस्टर।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Islamic Posters',
    title_ur: 'اسلامی اور دینی پوسٹرز',
    title_hi: 'इस्लामी पोस्टर',
    description_en: 'Respectful calligraphic and geometric posters for Jalsa, Seerat conferences, and awareness.',
    description_ur: 'جلسہ، سیرت کانفرنس اور اصلاحی بیانات کے لیے باوقار خطاطی پر مبنی پوسٹرز۔',
    description_hi: 'जलसा, सीरत सम्मेलन और धार्मिक संदेशों के लिए सुरुचिपूर्ण इस्लामी पोस्टर।',
    featured: 1,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Invitation Cards',
    title_ur: 'دعوت نامے اور تقاریب کے کارڈز',
    title_hi: 'निमंत्रण पत्र (इंविटेशन कार्ड)',
    description_en: 'Formal invitation cards for inaugural ceremonies, conferences, and family gatherings.',
    description_ur: 'افتتاحی تقاریب، کانفرنسز اور خاندانی پروگراموں کے خوبصورت دعوت نامے۔',
    description_hi: 'उद्घाटन समारोह, सम्मेलनों और पारिवारिक कार्यक्रमों के लिए सुंदर निमंत्रण कार्ड।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Wedding Cards',
    title_ur: 'شادی اور ولیمہ کے کارڈز',
    title_hi: 'शादी एवं वलीमा कार्ड डिज़ाइन',
    description_en: 'Islamic Nikah and Walima invitation card layouts in Urdu, Arabic, English, and Hindi.',
    description_ur: 'نکاح اور ولیمہ کے دیدہ زیب کارڈز اردو، عربی، انگریزی اور ہندی میں۔',
    description_hi: 'उर्दू, अरबी, अंग्रेजी और हिंदी में निकाह व वलीमा के आकर्षक कार्ड डिज़ाइन।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Visiting Cards',
    title_ur: 'وزٹنگ کارڈز',
    title_hi: 'विजिटिंग कार्ड डिज़ाइन',
    description_en: 'Minimalist and executive single or double-sided visiting card designs.',
    description_ur: 'یک طرفہ اور دو طرفہ معیاری و پرکشش وزٹنگ کارڈ ڈیزائن۔',
    description_hi: 'सिंगल और डबल-साइडेड आधुनिक व प्रोफेशनल विजिटिंग कार्ड डिज़ाइन।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Business Cards',
    title_ur: 'بزنس کارڈز',
    title_hi: 'बिजनेस कार्ड डिज़ाइन',
    description_en: 'Brand-aligned corporate identity cards with QR codes and crisp typographic layout.',
    description_ur: 'کیو آر کوڈ اور برانڈ کلرز کے ساتھ کارپوریٹ بزنس کارڈ ڈیزائن۔',
    description_hi: 'क्यूआर कोड और ब्रांड पहचान के साथ कॉर्पोरेट बिजनेस कार्ड डिज़ाइन।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Letterheads',
    title_ur: 'لیٹر ہیڈز',
    title_hi: 'लेटरहेड डिज़ाइन',
    description_en: 'Official institutional and company letterheads designed for Madrasas, trusts, and businesses.',
    description_ur: 'مدارس، ٹرسٹ اور کاروباری اداروں کے لیے باوقار آفیشل لیٹر ہیڈز۔',
    description_hi: 'मदरसों, ट्रस्ट और व्यापारिक प्रतिष्ठानों के लिए आधिकारिक लेटरहेड डिज़ाइन।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Pamphlets',
    title_ur: 'پمفلٹ اور ہینڈ بل',
    title_hi: 'पैम्फलेट डिज़ाइन',
    description_en: 'High-impact single-sheet promotional and admission pamphlets in single or multi-colour.',
    description_ur: 'داخلہ مہم اور کاروباری تشہیر کے لیے دلکش پمفلٹس اور ہینڈ بلز۔',
    description_hi: 'प्रवेश अभियान और व्यवसाय प्रचार के लिए प्रभावशाली पैम्फलेट डिज़ाइन।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Brochures',
    title_ur: 'بروشرز (تعارفی فولڈرز)',
    title_hi: 'ब्रोशर डिज़ाइन',
    description_en: 'Bi-fold and tri-fold informational brochures for schools, charities, and commercial services.',
    description_ur: 'دو تہہ اور تین تہہ معلوماتی بروشرز تعلیمی و فلاحی اداروں کے لیے۔',
    description_hi: 'स्कूलों, चैरिटी और सेवाओं के लिए बाई-फोल्ड एवं ट्राई-फोल्ड ब्रोशर।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Flyers',
    title_ur: 'فلائرز',
    title_hi: 'फ्लायर्स डिज़ाइन',
    description_en: 'Clean visual flyers designed for quick readability and wide distribution.',
    description_ur: 'مختصر اور جامع پیغام رسانی کے لیے جاذبِ نظر فلائرز۔',
    description_hi: 'त्वरित पठनीयता और व्यापक वितरण के लिए आकर्षक फ्लायर्स।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Certificates',
    title_ur: 'سرٹیفکیٹس اور اعزازی اسناد',
    title_hi: 'प्रमाण पत्र डिज़ाइन',
    description_en: 'Custom merit, appreciation, competition, and course completion certificate templates.',
    description_ur: 'انعامات، مسابقوں اور کورس کی تکمیل کے لیے مخصوص سرٹیفکیٹ ڈیزائن۔',
    description_hi: 'प्रतियोगिता, सम्मान और पाठ्यक्रम पूर्णता के लिए कस्टम प्रमाण पत्र डिज़ाइन।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Logo Design',
    title_ur: 'لوگو اور مونوگرام ڈیزائن',
    title_hi: 'लोगो (मोनोग्राम) डिज़ाइन',
    description_en: 'Distinctive Islamic, educational, and commercial emblems and vector brand logos.',
    description_ur: 'مدارس، اسکولوں اور کمپنیوں کے لیے منفرد ویکٹر لوگو اور مونوگرام۔',
    description_hi: 'मदरसों, स्कूलों और कंपनियों के लिए विशिष्ट वेक्टर लोगो और प्रतीक चिन्ह।',
    featured: 0,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Book Covers',
    title_ur: 'کتابوں کے سرورق (ٹائٹل ڈیزائن)',
    title_hi: 'पुस्तक आवरण (बुक कवर) डिज़ाइन',
    description_en: 'Dignified title covers for Islamic books, academic textbooks, and literary publications.',
    description_ur: 'اسلامی کتب، درسی نصاب اور علمی تصانیف کے باوقار اور پُرکشش ٹائٹل ڈیزائن۔',
    description_hi: 'इस्लामी किताबों, पाठ्यपुस्तकों और साहित्यिक प्रकाशनों के लिए गरिमामय बुक कवर।',
    featured: 1,
  },
  {
    category_id: 'graphic-designing',
    title_en: 'Custom Graphic Designs',
    title_ur: 'کسٹم گرافک ڈیزائن',
    title_hi: 'कस्टम ग्राफिक डिज़ाइन',
    description_en: 'Tailor-made visual assets for any special institutional, publishing, or commercial project.',
    description_ur: 'آپ کی مخصوص ضرورت کے مطابق ہر طرح کا تخلیقی گرافک ڈیزائن۔',
    description_hi: 'आपकी विशेष आवश्यकता के अनुसार किसी भी प्रकार का कस्टम ग्राफिक डिज़ाइन।',
    featured: 0,
  },

  // D. Printing Services (12)
  {
    category_id: 'printing-services',
    title_en: 'Flex Printing',
    title_ur: 'فلیکس پرنٹنگ',
    title_hi: 'फ्लैक्स प्रिंटिंग',
    description_en: 'Weather-resistant normal, star, and backlit flex printing in custom dimensions.',
    description_ur: 'نارمل، اسٹار اور بیک لائٹ فلیکس کی مضبوط اور پائیدار پرنٹنگ۔',
    description_hi: 'कस्टम आकारों में टिकाऊ नॉर्मल, स्टार और बैकलिट फ्लैक्स प्रिंटिंग।',
    featured: 1,
  },
  {
    category_id: 'printing-services',
    title_en: 'Banner Printing',
    title_ur: 'بینر اور اسٹینڈی پرنٹنگ',
    title_hi: 'बैनर एवं स्टैंडी प्रिंटिंग',
    description_en: 'Roll-up standees, stage backdrops, and outdoor event banners with sharp colour fidelity.',
    description_ur: 'رول اپ اسٹینڈی، اسٹیج بیک ڈراپ اور بیرونی تقاریب کے بینرز کی پرنٹنگ۔',
    description_hi: 'रोल-अप स्टैंडी, स्टेज बैकड्रॉप और आउटडोर कार्यक्रम बैनर की प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'printing-services',
    title_en: 'Poster Printing',
    title_ur: 'پوسٹر پرنٹنگ',
    title_hi: 'पोस्टर प्रिंटिंग',
    description_en: 'Glossy and matte multi-colour offset or digital poster printing in bulk or small runs.',
    description_ur: 'آرٹ پیپر اور میٹ پیپر پر سنگل و ملٹی کلر پوسٹرز کی عمدہ پرنٹنگ۔',
    description_hi: 'आर्ट व मैट पेपर पर थोक या सीमित मात्रा में उच्च गुणवत्ता वाली पोस्टर प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'printing-services',
    title_en: 'Visiting Card Printing',
    title_ur: 'وزٹنگ کارڈ پرنٹنگ',
    title_hi: 'विजिटिंग कार्ड प्रिंटिंग',
    description_en: 'Matte, gloss, velvet laminated, and textured card stock visiting card printing.',
    description_ur: 'میٹ، گلوس اور ویلوٹ لیمینیشن کے ساتھ عمدہ وزٹنگ کارڈ پرنٹنگ۔',
    description_hi: 'मैट, ग्लॉस और वेलवेट लैमिनेशन के साथ प्रीमियम विजिटिंग कार्ड प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'printing-services',
    title_en: 'Wedding Card Printing',
    title_ur: 'شادی کارڈ پرنٹنگ',
    title_hi: 'शादी कार्ड प्रिंटिंग',
    description_en: 'Clean screen, offset, and gold-foil style printing on selected card stocks.',
    description_ur: 'منتخب کارڈز پر اسکرین، آفسیٹ اور سنہری پرنٹنگ کی معیاری سہولت۔',
    description_hi: 'चयनित कार्ड पर स्क्रीन, ऑफसेट और गोल्डन फिनिश शादी कार्ड प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'printing-services',
    title_en: 'ID Card Printing',
    title_ur: 'آئی ڈی کارڈ پرنٹنگ',
    title_hi: 'आईडी कार्ड प्रिंटिंग',
    description_en: 'Thermal & UV-printed PVC ID cards with holders and custom-printed lanyards.',
    description_ur: 'ہولڈر اور پرنٹڈ ڈوری کے ساتھ پائیدار پی وی سی آئی ڈی کارڈ پرنٹنگ۔',
    description_hi: 'होल्डर और प्रिंटेड डोरी के साथ टिकाऊ पीवीसी आईडी कार्ड प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'printing-services',
    title_en: 'Certificate Printing',
    title_ur: 'سرٹیفکیٹ پرنٹنگ',
    title_hi: 'प्रमाण पत्र प्रिंटिंग',
    description_en: 'Heavyweight ivory and textured art-card certificate printing for institutions.',
    description_ur: 'مضبوط آئیوری اور ٹیکسچرڈ کارڈ پر اسناد و سرٹیفکیٹس کی طباعت۔',
    description_hi: 'मजबूत आइवरी और टेक्सचर्ड आर्ट-कार्ड पर प्रमाण पत्रों की प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'printing-services',
    title_en: 'Book Printing',
    title_ur: 'کتب کی طباعت (بک پرنٹنگ)',
    title_hi: 'पुस्तक प्रिंटिंग',
    description_en: 'Short-run digital and high-volume offset book printing on cream, maplitho, or white paper.',
    description_ur: 'کم یا زیادہ تعداد میں آفسیٹ اور ڈیجیٹل بک پرنٹنگ معیاری کاغذ پر۔',
    description_hi: 'क्रीम, मैपलिथो या सफेद कागज़ पर डिजिटल और ऑफसेट पुस्तक प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'printing-services',
    title_en: 'Calendar Printing',
    title_ur: 'کیلنڈر پرنٹنگ',
    title_hi: 'कैलेंडर प्रिंटिंग',
    description_en: 'Full-colour wall, desk, and single-sheet calendar printing with finishing.',
    description_ur: 'دیواری، ڈیسک اور یک ورقی کیلنڈرز کی مکمل فنشنگ کے ساتھ پرنٹنگ۔',
    description_hi: 'दीवार, डेस्क और सिंगल-शीट कैलेंडरों की संपूर्ण फिनिशिंग सहित प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'printing-services',
    title_en: 'Colour Printing',
    title_ur: 'کلر پرنٹنگ',
    title_hi: 'रंगीन (कलर) प्रिंटिंग',
    description_en: 'Vibrant CMYK digital and offset colour printing for brochures, covers, and leaflets.',
    description_ur: 'بروشرز، سرورق اور تشہیری مواد کی شوخ اور معیاری ملٹی کلر پرنٹنگ۔',
    description_hi: 'ब्रोशर, बुक कवर और प्रचार सामग्री के लिए जीवंत सीएमवाईके रंगीन प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'printing-services',
    title_en: 'Black & White Printing',
    title_ur: 'بلیک اینڈ وائٹ پرنٹنگ',
    title_hi: 'ब्लैक एंड व्हाइट प्रिंटिंग',
    description_en: 'Cost-effective, crisp black-and-white printing for books, forms, notes, and exam papers.',
    description_ur: 'کتب، فارمز، نوٹس اور پرچوں کی کم خرچ اور صاف بلیک اینڈ وائٹ پرنٹنگ۔',
    description_hi: 'किताबों, फॉर्म, नोट्स और परीक्षा पत्रों के लिए किफायती ब्लैक एंड व्हाइट प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'printing-services',
    title_en: 'Bulk Printing',
    title_ur: 'بلک پرنٹنگ (بڑے پیمانے پر طباعت)',
    title_hi: 'बल्क (थोक) प्रिंटिंग',
    description_en: 'Economical wholesale pricing on large institutional, publishing, and campaign print runs.',
    description_ur: 'اداروں اور پبلشرز کے بڑے آرڈرز کے لیے نہایت مناسب ریٹ پر بلک پرنٹنگ۔',
    description_hi: 'संस्थानों और प्रकाशकों के बड़े ऑर्डर के लिए किफायती दरों पर थोक प्रिंटिंग।',
    featured: 0,
  },

  // E. Islamic Books & Publishing (13)
  {
    category_id: 'islamic-books',
    title_en: 'Urdu Book Typing',
    title_ur: 'اردو کتب کی ٹائپنگ',
    title_hi: 'उर्दू पुस्तक टाइपिंग',
    description_en: 'Accurate Urdu InPage & Unicode typing from handwritten manuscripts, scanned pages, or audio.',
    description_ur: 'قلمی مسودات، اسکین شدہ صفحات یا تحریروں سے اردو کی درست و تیز رفتار ٹائپنگ۔',
    description_hi: 'हस्तलिखित पांडुलिपियों या स्कैन किए गए पृष्ठों से सटीक उर्दू टाइपिंग।',
    featured: 1,
  },
  {
    category_id: 'islamic-books',
    title_en: 'Arabic Book Typing',
    title_ur: 'عربی کتب کی ٹائپنگ (مع اعراب)',
    title_hi: 'अरबी पुस्तक टाइपिंग (एराब सहित)',
    description_en: 'Careful Arabic typing with full diacritics (Aaraab/Tashkeel) for Dars-e-Nizami and scholarly texts.',
    description_ur: 'درسِ نظامی اور علمی کتب کے لیے مکمل اعراب و حرکات کے ساتھ عربی ٹائپنگ۔',
    description_hi: 'दरस-ए-निज़ामी और इस्लामी ग्रंथों के लिए पूर्ण एराब (ज़ेर-ज़बर) के साथ अरबी टाइपिंग।',
    featured: 0,
  },
  {
    category_id: 'islamic-books',
    title_en: 'Hindi Book Typing',
    title_ur: 'ہندی کتب کی ٹائپنگ',
    title_hi: 'हिंदी पुस्तक टाइपिंग',
    description_en: 'Clean Devanagari Unicode and Kruti Dev typing for Islamic literature and educational books.',
    description_ur: 'اسلامی لٹریچر اور تعلیمی کتب کے لیے ہندی دیوناگری کی معیاری ٹائپنگ۔',
    description_hi: 'इस्लामी साहित्य और शैक्षणिक पुस्तकों के लिए शुद्ध देवनागरी हिंदी टाइपिंग।',
    featured: 0,
  },
  {
    category_id: 'islamic-books',
    title_en: 'English Book Typing',
    title_ur: 'انگریزی کتب کی ٹائپنگ',
    title_hi: 'अंग्रेजी पुस्तक टाइपिंग',
    description_en: 'Professional English book keying, transliteration marks, and academic formatting.',
    description_ur: 'انگریزی کتب، ترجمہ اور علمی مقالات کی معیاری ٹائپنگ و فارمیٹنگ۔',
    description_hi: 'अंग्रेजी किताबों, अनुवाद और अकादमिक लेखों की प्रोफेशनल टाइपिंग।',
    featured: 0,
  },
  {
    category_id: 'islamic-books',
    title_en: 'Quranic and Islamic Text Composition',
    title_ur: 'قرآنی آیات و احادیث کی کمپوزنگ',
    title_hi: 'कुरआन व हदीस टेक्स्ट कंपोज़िंग',
    description_en: 'Verified Quranic verse placement, brackets, footnotes (Hashiya), and Hadith referencing layout.',
    description_ur: 'قرآنی آیات، حواشی، تخریج اور احادیثِ مبارکہ کی نہایت احتیاط کے ساتھ کمپوزنگ۔',
    description_hi: 'कुरआन आयतों, हदीस और फुटनोट (हाशिया) की अत्यंत सावधानीपूर्वक कंपोज़िंग।',
    featured: 1,
  },
  {
    category_id: 'islamic-books',
    title_en: 'Arabic Typesetting',
    title_ur: 'عربی ٹائپ سیٹنگ',
    title_hi: 'अरबी टाइपसेटिंग',
    description_en: 'Balanced Naskh and traditional Arabic book typography for commentaries and bilingual texts.',
    description_ur: 'شروحات اور دو لسانی کتب کے لیے متوازن خطِ نسخ اور عربی ٹائپ سیٹنگ۔',
    description_hi: 'भाष्य और द्विभाषी पुस्तकों के लिए संतुलित अरबी नस्ख टाइपसेटिंग।',
    featured: 0,
  },
  {
    category_id: 'islamic-books',
    title_en: 'Urdu Nastaleeq Typesetting',
    title_ur: 'اردو نستعلیق ٹائپ سیٹنگ',
    title_hi: 'उर्दू नस्तालीक़ टाइपसेटिंग',
    description_en: 'Crisp Noori Nastaleeq typesetting with proper kerning, poetry alignment, and classic margins.',
    description_ur: 'نوری نستعلیق میں اشعار، عناوین اور حواشی کی خوبصورت و معیاری صفحہ آرائی۔',
    description_hi: 'उचित मार्जिन, शीर्षक और शायरी संरेखण के साथ नूरी नस्तालीक़ टाइपसेटिंग।',
    featured: 0,
  },
  {
    category_id: 'islamic-books',
    title_en: 'Book Formatting',
    title_ur: 'کتاب کی فارمیٹنگ اور سائز سیٹنگ',
    title_hi: 'पुस्तक फॉर्मेटिंग',
    description_en: 'Custom page sizing (Crown, Demy, 20x30/16, 20x30/8, A4, A5) with running headers and index.',
    description_ur: 'مطلوبہ سائز (کراؤن، ڈیمی، اے4، اے5) میں فہرست اور ہیڈر کے ساتھ مکمل فارمیٹنگ۔',
    description_hi: 'आवश्यक आकार (क्राउन, डेमी, A4, A5) में अनुक्रमणिका व हेडर सहित फॉर्मेटिंग।',
    featured: 0,
  },
  {
    category_id: 'islamic-books',
    title_en: 'Book Cover Designing',
    title_ur: 'کتاب کے ٹائٹل اور سرِ ورق کی ڈیزائننگ',
    title_hi: 'बुक कवर डिज़ाइनिंग',
    description_en: 'Spine-calculated front, back, and dust-jacket covers tailored to the book subject.',
    description_ur: 'کتاب کے موضوع اور موٹائی (اسپائن) کے مطابق دلکش ٹائٹل اور بیک کور ڈیزائن۔',
    description_hi: 'पुस्तक के विषय और मोटाई (स्पाइन) के अनुसार आकर्षक फ्रंट व बैक कवर डिज़ाइन।',
    featured: 0,
  },
  {
    category_id: 'islamic-books',
    title_en: 'Book Editing and Page Setting',
    title_ur: 'پروف ریڈنگ، ایڈیٹنگ اور صفحہ بندی',
    title_hi: 'प्रूफरीडिंग एवं पेज सेटिंग',
    description_en: 'Clean layout correction, numbering verification, and press-ready PDF generation.',
    description_ur: 'تحریری اغلاط کی اصلاح، ترتیب و تنظیم اور پریس کے لیے حتمی پی ڈی ایف کی تیاری۔',
    description_hi: 'लेआउट सुधार, पृष्ठ क्रमांकन जांच और प्रिंट-रेडी पीडीएफ तैयारी।',
    featured: 0,
  },
  {
    category_id: 'islamic-books',
    title_en: 'Book Printing',
    title_ur: 'اسلامی کتب کی طباعت',
    title_hi: 'इस्लामी पुस्तक प्रिंटिंग',
    description_en: 'Sharp ink density and durable paper options for Madrasa syllabus books and general titles.',
    description_ur: 'درسی کتب اور تصانیف کی معیاری سیاہی اور عمدہ کاغذ پر طباعت۔',
    description_hi: 'मदरसा पाठ्यक्रम और अन्य किताबों की उत्तम कागज़ व स्पष्ट स्याही में प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'islamic-books',
    title_en: 'Book Binding',
    title_ur: 'مضبوط جلد بندی (پختہ و سادہ بائنڈنگ)',
    title_hi: 'पुस्तक बाइंडिंग (हार्डबाउंड व पेपरबैक)',
    description_en: 'Section-sewn hardcover (Rexine/cloth with gold stamping), perfect binding, and center-pinning.',
    description_ur: 'سلائی والی مضبوط پختہ جلد (ریگزین و سنہری چھپائی)، پرفیکٹ بائنڈنگ اور سینٹر پن۔',
    description_hi: 'सिलाई वाली मजबूत हार्डकवर बाइंडिंग, परफेक्ट बाइंडिंग और सेंटर-पिनिंग।',
    featured: 0,
  },
  {
    category_id: 'islamic-books',
    title_en: 'Complete Book Publishing Support',
    title_ur: 'مکمل کتاب پبلشنگ سپورٹ',
    title_hi: 'संपूर्ण पुस्तक प्रकाशन सहायता',
    description_en: 'From handwritten manuscript or digital notes to finished bound copies delivered across India.',
    description_ur: 'قلمی مسودے سے لے کر مکمل چھپی ہوئی جلد شدہ کتاب کی ترسیل تک تمام مراحل کی سہولت۔',
    description_hi: 'हस्तलिखित पांडुलिपि से लेकर तैयार बाउंड किताबों की भारत भर में डिलीवरी तक संपूर्ण सेवा।',
    featured: 0,
  },

  // F. School & Educational Services (11)
  {
    category_id: 'school-services',
    title_en: 'School Student ID Cards',
    title_ur: 'اسکول اسٹوڈنٹ آئی ڈی کارڈز',
    title_hi: 'स्कूल छात्र आईडी कार्ड',
    description_en: 'Photo-verified PVC school ID cards with emergency contact details and custom lanyards.',
    description_ur: 'طلبہ کی تصویر، کلاس اور ہنگامی رابطہ نمبر کے ساتھ مضبوط اسکول آئی ڈی کارڈز۔',
    description_hi: 'फोटो, कक्षा और आपातकालीन संपर्क विवरण के साथ टिकाऊ पीवीसी स्कूल आईडी कार्ड।',
    featured: 1,
  },
  {
    category_id: 'school-services',
    title_en: 'Teacher ID Cards',
    title_ur: 'اساتذہ کے آئی ڈی کارڈز',
    title_hi: 'शिक्षक पहचान पत्र',
    description_en: 'Professional faculty and administrative staff ID badges.',
    description_ur: 'اسکول اساتذہ اور اسٹاف کے لیے باوقار شناختی کارڈز۔',
    description_hi: 'स्कूल के शिक्षकों और स्टाफ के लिए प्रोफेशनल आईडी कार्ड।',
    featured: 0,
  },
  {
    category_id: 'school-services',
    title_en: 'School Admission Forms',
    title_ur: 'اسکول داخلہ فارم',
    title_hi: 'स्कूल प्रवेश फॉर्म',
    description_en: 'Structured school admission forms, prospectus folders, and fee books.',
    description_ur: 'اسکول کے داخلہ فارمز، پراسپیکٹس اور فیس کارڈز۔',
    description_hi: 'स्कूल के प्रवेश फॉर्म, प्रॉस्पेक्टस और शुल्क रसीद पुस्तकें।',
    featured: 0,
  },
  {
    category_id: 'school-services',
    title_en: 'School Certificates',
    title_ur: 'اسکول سرٹیفکیٹس',
    title_hi: 'स्कूल प्रमाण पत्र',
    description_en: 'Transfer certificates (TC), character certificates, and sports/academic award certificates.',
    description_ur: 'ٹی سی، کریکٹر سرٹیفکیٹ اور تعلیمی و غیر نصابی انعامات کی اسناد۔',
    description_hi: 'टीसी, चरित्र प्रमाण पत्र और शैक्षणिक एवं खेल पुरस्कार प्रमाण पत्र।',
    featured: 0,
  },
  {
    category_id: 'school-services',
    title_en: 'Report Cards',
    title_ur: 'اسکول رپورٹ کارڈز',
    title_hi: 'प्रगति पत्र (रिपोर्ट कार्ड)',
    description_en: 'Term-wise progressive mark sheets and laminated student report cards.',
    description_ur: 'ماہانہ، ششماہی اور سالانہ امتحانات کے معیاری رپورٹ کارڈز۔',
    description_hi: 'छमाही व वार्षिक परीक्षाओं के लिए व्यवस्थित छात्र रिपोर्ट कार्ड।',
    featured: 0,
  },
  {
    category_id: 'school-services',
    title_en: 'School Calendars',
    title_ur: 'اسکول کیلنڈرز',
    title_hi: 'स्कूल कैलेंडर',
    description_en: 'Academic year wall calendars marking holidays, exams, and school activities.',
    description_ur: 'تعلیمی سال کی تعطیلات، امتحانات اور تقاریب کی تفصیلات والے اسکول کیلنڈرز۔',
    description_hi: 'शैक्षणिक वर्ष की छुट्टियों, परीक्षाओं और गतिविधियों वाले स्कूल कैलेंडर।',
    featured: 0,
  },
  {
    category_id: 'school-services',
    title_en: 'Examination Papers',
    title_ur: 'اسکول امتحانی پرچے',
    title_hi: 'स्कूल परीक्षा प्रश्न पत्र',
    description_en: 'Accurate bilingual typing and confidential printing of school unit and final exam papers.',
    description_ur: 'اسکول کے یونٹ ٹیسٹ اور سالانہ امتحانات کے پرچوں کی درست ٹائپنگ و پرنٹنگ۔',
    description_hi: 'स्कूल की इकाई और वार्षिक परीक्षाओं के प्रश्न पत्रों की सटीक टाइपिंग व प्रिंटिंग।',
    featured: 0,
  },
  {
    category_id: 'school-services',
    title_en: 'School Banners',
    title_ur: 'اسکول بینرز',
    title_hi: 'स्कूल बैनर',
    description_en: 'Admission open hoardings, annual day backdrops, and topper felicitation banners.',
    description_ur: 'داخلہ جاری ہے، سالانہ جلسہ اور نمایاں طلبہ کی مبارکبادی کے فلیکس بینرز۔',
    description_hi: 'एडमिशन ओपन होर्डिंग, वार्षिक उत्सव और मेधावी छात्र सम्मान बैनर।',
    featured: 0,
  },
  {
    category_id: 'school-services',
    title_en: 'Educational Posters',
    title_ur: 'تعلیمی پوسٹرز',
    title_hi: 'शैक्षणिक पोस्टर',
    description_en: 'Subject diagrams, moral values, and classroom learning posters.',
    description_ur: 'مختلف مضامین، اخلاقی تعلیم اور کلاس روم ڈسپلے کے پوسٹرز۔',
    description_hi: 'विभिन्न विषयों, नैतिक शिक्षा और कक्षा प्रदर्शन के लिए शैक्षणिक पोस्टर।',
    featured: 0,
  },
  {
    category_id: 'school-services',
    title_en: 'School Registers',
    title_ur: 'اسکول رجسٹرز',
    title_hi: 'स्कूल रजिस्टर',
    description_en: 'Scholar registers, teacher logbooks, attendance, and library issue registers.',
    description_ur: 'اسکالر رجسٹر، حاضری رجسٹر اور لائبریری و دفتری رجسٹرز۔',
    description_hi: 'स्कॉलर रजिस्टर, उपस्थिति रजिस्टर और पुस्तकालय रजिस्टर।',
    featured: 0,
  },
  {
    category_id: 'school-services',
    title_en: 'Custom School Stationery',
    title_ur: 'کسٹم اسکول اسٹیشنری',
    title_hi: 'कस्टम स्कूल स्टेशनरी',
    description_en: 'Branded school diaries, notebooks, envelopes, and examination answer booklets.',
    description_ur: 'اسکول کے نام و لوگو والی ڈائریاں، کاپیاں، لفافے اور جوابی کاپیاں۔',
    description_hi: 'स्कूल के नाम और लोगो वाली डायरी, कॉपियां, लिफाफे और उत्तर पुस्तिकाएं।',
    featured: 0,
  },

  // G. Business & Personal Printing (10)
  {
    category_id: 'business-personal',
    title_en: 'Wedding Invitations',
    title_ur: 'شادی کے دعوت نامے',
    title_hi: 'शादी के निमंत्रण पत्र',
    description_en: 'Custom designed and printed Nikah & wedding invitation cards.',
    description_ur: 'نکاح اور شادی کی تقاریب کے لیے خوبصورت دعوت ناموں کی ڈیزائننگ و پرنٹنگ۔',
    description_hi: 'निकाह और विवाह समारोहों के लिए आकर्षक निमंत्रण पत्रों की डिज़ाइनिंग व प्रिंटिंग।',
    featured: 1,
  },
  {
    category_id: 'business-personal',
    title_en: 'Visiting Cards',
    title_ur: 'وزٹنگ کارڈز',
    title_hi: 'विजिटिंग कार्ड',
    description_en: 'Crisp personal and professional visiting cards with premium lamination.',
    description_ur: 'ذاتی اور پروفیشنل استعمال کے لیے معیاری وزٹنگ کارڈز۔',
    description_hi: 'व्यक्तिगत और पेशेवर उपयोग के लिए उच्च गुणवत्ता वाले विजिटिंग कार्ड।',
    featured: 0,
  },
  {
    category_id: 'business-personal',
    title_en: 'Business Cards',
    title_ur: 'بزنس کارڈز',
    title_hi: 'बिजनेस कार्ड',
    description_en: 'Distinctive corporate identity cards tailored to your trade.',
    description_ur: 'آپ کے کاروبار کی شناخت کے مطابق دیدہ زیب بزنس کارڈز۔',
    description_hi: 'आपके व्यवसाय की पहचान के अनुरूप विशिष्ट बिजनेस कार्ड।',
    featured: 0,
  },
  {
    category_id: 'business-personal',
    title_en: 'Shop Banners',
    title_ur: 'دکان اور شوروم کے بینرز',
    title_hi: 'दुकान के बैनर एवं बोर्ड',
    description_en: 'Eye-catching shopfront flex signs and backlit boards.',
    description_ur: 'دکانوں، کلینکس اور شورومز کے لیے جاذبِ نظر سائن بورڈ اور فلیکس۔',
    description_hi: 'दुकानों, क्लीनिकों और शोरूम के लिए आकर्षक साइन बोर्ड और फ्लैक्स।',
    featured: 0,
  },
  {
    category_id: 'business-personal',
    title_en: 'Advertisement Posters',
    title_ur: 'تجارتی اشتہاری پوسٹرز',
    title_hi: 'व्यावसायिक विज्ञापन पोस्टर',
    description_en: 'Seasonal offers, grand opening, and brand launch posters.',
    description_ur: 'کاروباری افتتاح، خصوصی پیشکشوں اور تشہیر کے لیے پوسٹرز۔',
    description_hi: 'व्यवसाय उद्घाटन, विशेष ऑफ़र और प्रचार के लिए पोस्टर।',
    featured: 0,
  },
  {
    category_id: 'business-personal',
    title_en: 'Pamphlets',
    title_ur: 'تجارتی پمفلٹ',
    title_hi: 'व्यावसायिक पैम्फलेट',
    description_en: 'Affordable leaflet inserts and door-to-door marketing pamphlets.',
    description_ur: 'اخباری تشہیر اور عوامی تقسیم کے لیے کم خرچ پمفلٹس۔',
    description_hi: 'समाचार पत्र वितरण और स्थानीय विपणन के लिए किफायती पैम्फलेट।',
    featured: 0,
  },
  {
    category_id: 'business-personal',
    title_en: 'Brochures',
    title_ur: 'کاروباری بروشرز',
    title_hi: 'व्यावसायिक ब्रोशर',
    description_en: 'Multi-fold product catalogs and service presentation brochures.',
    description_ur: 'مصنوعات اور خدمات کی تفصیلات پر مشتمل معیاری بروشرز۔',
    description_hi: 'उत्पादों और सेवाओं के विवरण के लिए बहु-पृष्ठ ब्रोशर।',
    featured: 0,
  },
  {
    category_id: 'business-personal',
    title_en: 'Letterheads',
    title_ur: 'دفتری لیٹر ہیڈز',
    title_hi: 'कार्यालय लेटरहेड',
    description_en: 'Official correspondence pads and bill books for enterprises.',
    description_ur: 'تجارتی اداروں کے لیے لیٹر ہیڈ پیڈز اور بل بکس۔',
    description_hi: 'व्यावसायिक प्रतिष्ठानों के लिए आधिकारिक लेटरहेड और बिल बुक।',
    featured: 0,
  },
  {
    category_id: 'business-personal',
    title_en: 'Custom Invitations',
    title_ur: 'خصوصی دعوت نامے',
    title_hi: 'विशेष निमंत्रण पत्र',
    description_en: 'Personalized invitation cards for Aqiqah, Walima, housewarming, and events.',
    description_ur: 'عقیقہ، ولیمہ اور نجی تقاریب کے لیے حسبِ منشا دعوت نامے۔',
    description_hi: 'अक़ीक़ा, वलीमा और अन्य निजी आयोजनों के लिए व्यक्तिगत निमंत्रण कार्ड।',
    featured: 0,
  },
  {
    category_id: 'business-personal',
    title_en: 'Promotional Materials',
    title_ur: 'تشہیری و پروموشنل مواد',
    title_hi: 'प्रचार एवं प्रमोशनल सामग्री',
    description_en: 'Stickers, product labels, menu cards, and custom packaging prints.',
    description_ur: 'اسٹیکرز، لیبلز، مینیو کارڈز اور دیگر تشہیری مطبوعات۔',
    description_hi: 'स्टिकर, उत्पाद लेबल, मेनू कार्ड और अन्य प्रचार मुद्रण सामग्री।',
    featured: 0,
  },
];

const SAMPLE_PORTFOLIO = [
  {
    category: 'Ramadan Calendars',
    title_en: 'Sample Layout Demonstration: Ramadan Jantari & Hijri Calendar',
    title_ur: 'نمونہ لے آؤٹ: رمضان جنتری اور ہجری کیلنڈر',
    title_hi: 'नमूना लेआउट: रमज़ान जंतरी एवं हिजरी कैलेंडर',
    description_en:
      'Sample layout demonstration showing emerald and gold geometric border styling for Sehri & Iftar timetables. Admin can replace this with genuine completed client photos.',
    description_ur:
      'سحری و افطار کے نقشے اور ہجری کیلنڈر کا نمونہ لے آؤٹ۔ ایڈمن پینل سے اسے اصل کام کی تصاویر سے تبدیل کیا جا سکتا ہے۔',
    description_hi:
      'सहरी व इफ्तार समय सारणी और हिजरी कैलेंडर का नमूना लेआउट। एडमिन इसे वास्तविक पूर्ण कार्यों की तस्वीरों से बदल सकते हैं।',
    image_url: '/src/assets/images/ramadan_calendar_layout_1796870125370.jpg',
    featured: 1,
    is_sample: 1,
    display_order: 1,
  },
  {
    category: 'ID Cards',
    title_en: 'Sample Layout Demonstration: Madrasa & School ID Cards, Certificates & Prospectus',
    title_ur: 'نمونہ لے آؤٹ: مدرسہ و اسکول آئی ڈی کارڈز، اسناد اور پراسپیکٹس',
    title_hi: 'नमूना लेआउट: मदरसा व स्कूल आईडी कार्ड, प्रमाण पत्र एवं प्रॉस्पेक्टस',
    description_en:
      'Sample layout demonstration of institutional PVC student ID cards, Hifz Sanad certificate layout, and prospectus cover formatting.',
    description_ur:
      'طلبہ کے پی وی سی شناختی کارڈز، سندِ حفظ اور پراسپیکٹس کا نمونہ لے آؤٹ۔',
    description_hi:
      'छात्र पीवीसी आईडी कार्ड, हिफ्ज़ प्रमाण पत्र और प्रॉस्पेक्टस का नमूना लेआउट।',
    image_url: '/src/assets/images/id_cards_certificates_set_1796870124442.jpg',
    featured: 1,
    is_sample: 1,
    display_order: 2,
  },
  {
    category: 'Wedding Cards',
    title_en: 'Sample Layout Demonstration: Nikah Invitation, Visiting Cards & Letterhead',
    title_ur: 'نمونہ لے آؤٹ: نکاح دعوت نامہ، وزٹنگ کارڈ اور لیٹر ہیڈ',
    title_hi: 'नमूना लेआउट: निकाह निमंत्रण पत्र, विजिटिंग कार्ड एवं लेटरहेड',
    description_en:
      'Sample layout demonstration pairing emerald-and-gold Islamic calligraphy invitation cards with matte textured business stationery.',
    description_ur:
      'اسلامی خطاطی والے دعوت نامے، وزٹنگ کارڈ اور لیٹر ہیڈ کا نمونہ لے آؤٹ۔',
    description_hi:
      'इस्लामी सुलेख निमंत्रण कार्ड, विजिटिंग कार्ड और लेटरहेड का नमूना लेआउट।',
    image_url: '/src/assets/images/wedding_visiting_cards_1796870124465.jpg',
    featured: 1,
    is_sample: 1,
    display_order: 3,
  },
  {
    category: 'Islamic Books',
    title_en: 'Sample Layout Demonstration: Urdu Nastaleeq & Arabic Book Composition',
    title_ur: 'نمونہ لے آؤٹ: اردو نستعلیق و عربی کتاب کی کمپوزنگ و جلد بندی',
    title_hi: 'नमूना लेआउट: उर्दू नस्तालीक़ एवं अरबी पुस्तक कंपोज़िंग व बाइंडिंग',
    description_en:
      'Sample layout demonstration of bilingual Arabic-Urdu book typesetting, marginalia formatting, and hardcover gold-embossed binding.',
    description_ur:
      'عربی و اردو کتب کی کمپوزنگ، حاشیہ سیٹنگ اور پختہ جلد بندی کا نمونہ لے آؤٹ۔',
    description_hi:
      'अरबी-उर्दू पुस्तक टाइपसेटिंग, हाशिया फॉर्मेटिंग और हार्डकवर बाइंडिंग का नमूना लेआउट।',
    image_url: '/src/assets/images/madrasa_publishing_craft_1796870123937.jpg',
    featured: 1,
    is_sample: 1,
    display_order: 4,
  },
  {
    category: 'Flex Banners',
    title_en: 'Sample Layout Demonstration: Conference Flex Banner & Timetable Offset Print',
    title_ur: 'نمونہ لے آؤٹ: جلسہ فلیکس بینر اور آفسیٹ کلر پرنٹنگ',
    title_hi: 'नमूना लेआउट: सम्मेलन फ्लैक्स बैनर एवं ऑफसेट कलर प्रिंटिंग',
    description_en:
      'Sample layout demonstration showing large-format institutional banner production and bulk Ramadan timetable sheets.',
    description_ur:
      'بڑے سائز کے تعلیمی و دینی فلیکس بینر اور کلر شیٹس کی پرنٹنگ کا نمونہ لے آؤٹ۔',
    description_hi:
      'बड़े आकार के शैक्षणिक फ्लैक्स बैनर और रंगीन समय सारणी प्रिंटिंग का नमूना लेआउट।',
    image_url: '/src/assets/images/printing_press_production_1796870125490.jpg',
    featured: 0,
    is_sample: 1,
    display_order: 5,
  },
  {
    category: 'Book Covers',
    title_en: 'Sample Layout Demonstration: Islamic Geometric Hardcover Book Design',
    title_ur: 'نمونہ لے آؤٹ: اسلامی جیومیٹرک کتاب سرورق ڈیزائن',
    title_hi: 'नमूना लेआउट: इस्लामी ज्यामितीय पुस्तक आवरण डिज़ाइन',
    description_en:
      'Sample layout demonstration highlighting custom emerald-and-gold Islamic geometric cover typography for scholarly books.',
    description_ur:
      'علمی و اسلامی کتابوں کے لیے سنہری جیومیٹرک سرورق کا نمونہ لے آؤٹ۔',
    description_hi:
      'इस्लामी पुस्तकों के लिए सुनहरे ज्यामितीय आवरण डिज़ाइन का नमूना लेआउट।',
    image_url: '/src/assets/images/hero_studio_showcase_1796870123180.jpg',
    featured: 0,
    is_sample: 1,
    display_order: 6,
  },
];

const DEFAULT_SETTINGS: Record<string, unknown> = {
  business: {
    name: 'FAHMI GRAPHICS & DESIGNER',
    tagline_en: 'Professional Designing | Quality Printing | Islamic Publishing | Reasonable Prices',
    tagline_ur: 'پروفیشنل ڈیزائننگ | معیاری پرنٹنگ | اسلامی پبلشنگ | مناسب قیمتیں',
    tagline_hi: 'प्रोफेशनल डिजाइनिंग | गुणवत्तापूर्ण प्रिंटिंग | इस्लामी प्रकाशन | उचित मूल्य',
    mobile: '9630276721',
    whatsapp: '9630276721',
    email: 'aadilfahmi003ads@gmail.com',
    address: '',
    googleMapsUrl: '',
    logoUrl: '',
    heroBannerUrl: '/src/assets/images/hero_studio_showcase_1796870123180.jpg',
    aboutBannerUrl: '/src/assets/images/madrasa_publishing_craft_1796870123937.jpg',
    printingBannerUrl: '/src/assets/images/printing_press_production_1796870125490.jpg',
  },
  social: {
    facebook: '',
    instagram: '',
    youtube: '',
    telegram: '',
  },
  seo: {
    title: 'FAHMI GRAPHICS & DESIGNER — Designing, Printing & Islamic Publishing',
    description:
      'Professional graphic designing, flex & offset printing, Urdu & Arabic Islamic book composition, Ramadan calendars, and Madrasa & school printing across India.',
    keywords:
      'Madrasa Printing Services India, Ramadan Calendar Printing, Islamic Calendar Design, Madrasa Banner Design, Madrasa ID Card Printing, Islamic Book Typing, Urdu Arabic Book Composition, Flex Banner Printing, Graphic Designer India, School ID Card Printing',
    ogImage: '/src/assets/images/hero_studio_showcase_1796870123180.jpg',
  },
  languages: {
    enabled: ['en', 'ur', 'hi'],
    defaultLang: 'en',
  },
  content: {
    hero_heading_en: 'Your Trusted Partner for Professional Designing, Printing & Islamic Publishing',
    hero_heading_ur: 'آپ کے تمام ڈیزائننگ، پرنٹنگ اور اسلامی کتابوں کی تیاری کے لیے ایک قابلِ اعتماد ادارہ',
    hero_heading_hi: 'प्रोफेशनल डिजाइनिंग, प्रिंटिंग और इस्लामी किताबों के लिए आपका भरोसेमंद संस्थान',
    hero_sub_en:
      'Dedicated design, Urdu & Arabic book composition, Ramadan calendars, Madrasa & school printing, and flex banners — serving institutions, publishers, and customers across all parts of India.',
    hero_sub_ur:
      'مدارس، مکاتب، اسکولوں، مصنفین اور پبلشرز کے لیے معیاری گرافک ڈیزائننگ، اردو و عربی کتابوں کی کمپوزنگ، رمضان جنتری اور پرنٹنگ کی مکمل خدمات — پورے ہندوستان میں۔',
    hero_sub_hi:
      'मदरसों, मकतबों, स्कूलों, लेखकों और प्रकाशकों के लिए ग्राफिक डिजाइनिंग, उर्दू व अरबी किताब कंपोज़िंग, रमज़ान कैलेंडर और प्रिंटिंग सेवाएं — पूरे भारत में उपलब्ध।',
    india_banner_en: 'We accept design, typing and printing orders from all parts of India.',
    india_banner_ur: 'الحمدللہ! ہندوستان کے ہر علاقے سے ڈیزائننگ، ٹائپنگ اور پرنٹنگ کے آرڈر قبول کیے جاتے ہیں۔',
    india_banner_hi: 'हम भारत के सभी क्षेत्रों से डिजाइनिंग, टाइपिंग और प्रिंटिंग के ऑर्डर स्वीकार करते हैं।',
    about_intro_en:
      'FAHMI GRAPHICS & DESIGNER provides professional graphic design, multilingual typing, book composition, printing, binding, and educational printing services at reasonable prices. Built on honesty, clear communication, and consistent craftsmanship, we proudly serve Madrasas, Makatib, Islamic institutions, schools, educational organizations, publishers, authors, and individual customers across India.',
    about_intro_ur:
      'فہمی گرافکس اینڈ ڈیزائنر مناسب قیمتوں پر پروفیشنل گرافک ڈیزائننگ، اردو، عربی، ہندی و انگریزی ٹائپنگ، کتابوں کی کمپوزنگ، پرنٹنگ، جلد بندی اور تعلیمی اداروں کی مکمل پرنٹنگ سروسز فراہم کرتا ہے۔ دیانتداری، معیار اور بروقت تکمیل ہماری پہچان ہے۔ ہم پورے ہندوستان کے مدارس، مکاتب، اسکولوں، اسلامی اداروں، مصنفین اور پبلشرز کی خدمت کے لیے کوشاں ہیں۔',
    about_intro_hi:
      'फहमी ग्राफिक्स एंड डिज़ाइनर उचित मूल्य पर प्रोफेशनल ग्राफिक डिजाइनिंग, टाइपिंग, पुस्तक कंपोज़िंग, प्रिंटिंग, बाइंडिंग और शैक्षणिक प्रिंटिंग सेवाएं प्रदान करता है। ईमानदारी, गुणवत्ता और समयबद्ध कार्य हमारा सिद्धांत है। हम पूरे भारत में मदरसों, मकतबों, इस्लामी संस्थानों, स्कूलों, लेखकों, प्रकाशकों और व्यक्तिगत ग्राहकों को सेवाएं देते हैं।',
    footer_note_en:
      'Serving Madrasas, Makatib, Schools, Publishers & Businesses across India with honesty, quality, and reasonable pricing.',
    footer_note_ur:
      'پورے ہندوستان میں مدارس، مکاتب، اسکولوں، پبلشرز اور کاروباری حضرات کی دیانتداری اور معیار کے ساتھ خدمت۔',
    footer_note_hi:
      'पूरे भारत में मदरसों, मकतबों, स्कूलों, प्रकाशकों और ग्राहकों की ईमानदारी और गुणवत्ता के साथ सेवा।',
  },
};

const DEFAULT_TRANSLATIONS: Array<{ tkey: string; en: string; ur: string; hi: string; category: string }> = [
  {
    tkey: 'nav.home',
    en: 'Home',
    ur: 'صفحہ اول',
    hi: 'होम',
    category: 'navigation',
  },
  {
    tkey: 'nav.about',
    en: 'About Us',
    ur: 'ہمارا تعارف',
    hi: 'हमारे बारे में',
    category: 'navigation',
  },
  {
    tkey: 'nav.services',
    en: 'Services',
    ur: 'خدمات',
    hi: 'सेवाएं',
    category: 'navigation',
  },
  {
    tkey: 'nav.portfolio',
    en: 'Our Work',
    ur: 'ہمارا کام',
    hi: 'हमारा काम',
    category: 'navigation',
  },
  {
    tkey: 'nav.contact',
    en: 'Contact',
    ur: 'رابطہ',
    hi: 'संपर्क',
    category: 'navigation',
  },
  {
    tkey: 'cta.quote',
    en: 'Get a Quote',
    ur: 'کوٹیشن حاصل کریں',
    hi: 'कोटेशन प्राप्त करें',
    category: 'cta',
  },
  {
    tkey: 'cta.explore',
    en: 'Explore Our Services',
    ur: 'ہماری خدمات دیکھیں',
    hi: 'हमारी सेवाएं देखें',
    category: 'cta',
  },
  {
    tkey: 'cta.work',
    en: 'View Our Work',
    ur: 'ہمارے نمونے دیکھیں',
    hi: 'हमारा काम देखें',
    category: 'cta',
  },
  {
    tkey: 'cta.whatsapp',
    en: 'Contact on WhatsApp',
    ur: 'واٹس ایپ پر رابطہ کریں',
    hi: 'व्हाट्सएप पर संपर्क करें',
    category: 'cta',
  },
  {
    tkey: 'policy.madrasa_note',
    en: 'Special affordable pricing for Madrasas, Makatib, and non-profit Islamic institutions.',
    ur: 'مدارسِ اسلامیہ، مکاتب اور دینی تعلیمی اداروں کے لیے خصوصی رعایت اور مناسب ریٹ۔',
    hi: 'मदरसों, मकतबों और इस्लामी शिक्षण संस्थानों के लिए विशेष किफायती दरें।',
    category: 'policy',
  },
];

export function seedDatabaseIfEmpty(): void {
  const now = new Date().toISOString();

  // Seed settings if missing
  const upsertSetting = db.prepare(
    'INSERT OR IGNORE INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)'
  );
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) {
    upsertSetting.run(k, JSON.stringify(v), now);
  }

  // Seed translations if missing
  const upsertTranslation = db.prepare(
    'INSERT OR IGNORE INTO translations (tkey, en, ur, hi, category, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
  );
  for (const t of DEFAULT_TRANSLATIONS) {
    upsertTranslation.run(t.tkey, t.en, t.ur, t.hi, t.category, now);
  }

  // Seed categories if empty
  const catCount = (db.prepare('SELECT COUNT(*) as c FROM service_categories').get() as { c: number }).c;
  if (catCount === 0) {
    const insertCat = db.prepare(`
      INSERT INTO service_categories (
        id, slug, title_en, title_ur, title_hi,
        description_en, description_ur, description_hi,
        image_url, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const c of CATEGORIES) {
      insertCat.run(
        c.id,
        c.slug,
        c.title_en,
        c.title_ur,
        c.title_hi,
        c.description_en,
        c.description_ur,
        c.description_hi,
        c.image_url,
        c.sort_order
      );
    }
  }

  // Seed services if empty
  const svcCount = (db.prepare('SELECT COUNT(*) as c FROM services').get() as { c: number }).c;
  if (svcCount === 0) {
    const insertSvc = db.prepare(`
      INSERT INTO services (
        category_id, title_en, title_ur, title_hi,
        description_en, description_ur, description_hi,
        price_label, image_url, featured, sort_order, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    SERVICES.forEach((s, idx) => {
      insertSvc.run(
        s.category_id,
        s.title_en,
        s.title_ur,
        s.title_hi,
        s.description_en,
        s.description_ur,
        s.description_hi,
        'Contact for Price',
        '',
        s.featured,
        idx + 1,
        now
      );
    });
  }

  // Seed sample portfolio layouts if empty
  const portCount = (db.prepare('SELECT COUNT(*) as c FROM portfolio_items').get() as { c: number }).c;
  if (portCount === 0) {
    const insertPort = db.prepare(`
      INSERT INTO portfolio_items (
        category, title_en, title_ur, title_hi,
        description_en, description_ur, description_hi,
        image_url, featured, is_sample, display_order, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of SAMPLE_PORTFOLIO) {
      insertPort.run(
        p.category,
        p.title_en,
        p.title_ur,
        p.title_hi,
        p.description_en,
        p.description_ur,
        p.description_hi,
        p.image_url,
        p.featured,
        p.is_sample,
        p.display_order,
        now
      );
    }
    logActivity('Seed', 'Initialized sample layout portfolio and complete service catalog', 'System');
  }
}
