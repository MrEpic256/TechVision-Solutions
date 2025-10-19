// Shared types between client and server

export type Language = 'de' | 'en' | 'uk';

export interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}

export interface SEOMeta {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  privacyPolicyAccepted: boolean;
}

export interface CookiePreferences {
  essentialCookies: boolean;
  analyticsCookies: boolean;
  marketingCookies: boolean;
  privacyPolicyAccepted: boolean;
}

export interface BlogPostPreview {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  category: string;
  image?: string;
  publishedAt: Date;
}

export interface TeamMemberPreview {
  id: string;
  name: string;
  position: string;
  bio: string;
  image?: string;
  category: string;
  socialLinks?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
}

export interface ServicePreview {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon?: string;
  features?: string[];
  image?: string;
}

export interface ProductPreview {
  id: string;
  title: string;
  slug: string;
  description: string;
  image?: string;
  features?: string[];
  price?: number;
  priceType?: string;
}
