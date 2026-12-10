export type LangCode = 'en' | 'ur' | 'hi';

export interface BusinessSettings {
  name: string;
  tagline_en: string;
  tagline_ur: string;
  tagline_hi: string;
  mobile: string;
  whatsapp: string;
  email: string;
  address: string;
  googleMapsUrl: string;
  logoUrl: string;
  heroBannerUrl: string;
  aboutBannerUrl: string;
  printingBannerUrl: string;
}

export interface SocialSettings {
  facebook: string;
  instagram: string;
  youtube: string;
  telegram: string;
}

export interface SeoSettings {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
}

export interface LanguageSettings {
  enabled: LangCode[];
  defaultLang: LangCode;
}

export interface ContentSettings {
  hero_heading_en: string;
  hero_heading_ur: string;
  hero_heading_hi: string;
  hero_sub_en: string;
  hero_sub_ur: string;
  hero_sub_hi: string;
  india_banner_en: string;
  india_banner_ur: string;
  india_banner_hi: string;
  about_intro_en: string;
  about_intro_ur: string;
  about_intro_hi: string;
  footer_note_en: string;
  footer_note_ur: string;
  footer_note_hi: string;
}

export interface SiteSettings {
  business: BusinessSettings;
  social: SocialSettings;
  seo: SeoSettings;
  languages: LanguageSettings;
  content: ContentSettings;
}

export interface TranslationRow {
  tkey: string;
  en: string;
  ur: string;
  hi: string;
  category: string;
}

export interface ServiceCategory {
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

export interface ServiceItem {
  id: number;
  category_id: string;
  title_en: string;
  title_ur: string;
  title_hi: string;
  description_en: string;
  description_ur: string;
  description_hi: string;
  price_label: string;
  image_url: string;
  featured: number;
  sort_order: number;
  created_at: string;
}

export interface PortfolioItem {
  id: number;
  category: string;
  title_en: string;
  title_ur: string;
  title_hi: string;
  description_en: string;
  description_ur: string;
  description_hi: string;
  image_url: string;
  featured: number;
  is_sample: number;
  display_order: number;
  created_at: string;
}

export interface InquiryItem {
  id: number;
  inquiry_number: string;
  customer_name: string;
  mobile: string;
  whatsapp: string;
  city: string;
  state: string;
  service_category: string;
  required_product: string;
  quantity: string;
  dimensions: string;
  order_type: string;
  required_language: string;
  reference_file_url: string;
  reference_file_name: string;
  instructions: string;
  status: 'New' | 'Quoted' | 'In Progress' | 'Completed' | 'Cancelled';
  quoted_amount: string;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface AdminUser {
  id: number;
  username: string;
  displayName: string;
  email: string;
  role: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  totalPortfolio: number;
  newInquiries: number;
  pendingInquiries: number;
  completedOrders: number;
}

export interface ActivityLog {
  id: number;
  action: string;
  details: string;
  actor: string;
  created_at: string;
}

export const PORTFOLIO_CATEGORIES = [
  'Flex Banners',
  'Madrasa Designs',
  'Ramadan Calendars',
  'Islamic Calendars',
  'ID Cards',
  'Wedding Cards',
  'Visiting Cards',
  'Islamic Books',
  'Book Covers',
  'Certificates',
  'Forms',
  'Posters',
  'Printing Samples',
  'Other Graphic Designs',
] as const;
