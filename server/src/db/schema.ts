import { mysqlTable, varchar, text, timestamp, mysqlEnum, boolean, decimal, json, int } from 'drizzle-orm/mysql-core';
import { nanoid } from 'nanoid';

// Users table
export const users = mysqlTable('users', {
  id: varchar('id', { length: 21 }).$defaultFn(() => nanoid()).primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  loginMethod: varchar('login_method', { length: 50 }).notNull(),
  role: mysqlEnum('role', ['user', 'admin']).default('user').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  lastSignedIn: timestamp('last_signed_in'),
});

// Cookie Consents table
export const cookieConsents = mysqlTable('cookie_consents', {
  id: varchar('id', { length: 21 }).$defaultFn(() => nanoid()).primaryKey(),
  sessionId: varchar('session_id', { length: 255 }).notNull(),
  essentialCookies: mysqlEnum('essential_cookies', ['accepted', 'rejected']).default('accepted').notNull(),
  analyticsCookies: mysqlEnum('analytics_cookies', ['accepted', 'rejected']).default('rejected').notNull(),
  marketingCookies: mysqlEnum('marketing_cookies', ['accepted', 'rejected']).default('rejected').notNull(),
  privacyPolicyAccepted: mysqlEnum('privacy_policy_accepted', ['accepted', 'rejected']).default('rejected').notNull(),
  consentDate: timestamp('consent_date').defaultNow().notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  userAgent: varchar('user_agent', { length: 500 }),
});

// Contact Submissions table
export const contactSubmissions = mysqlTable('contact_submissions', {
  id: varchar('id', { length: 21 }).$defaultFn(() => nanoid()).primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 50 }),
  company: varchar('company', { length: 255 }),
  subject: varchar('subject', { length: 100 }).notNull(),
  message: text('message').notNull(),
  submittedAt: timestamp('submitted_at').defaultNow().notNull(),
  readStatus: mysqlEnum('read_status', ['unread', 'read']).default('unread').notNull(),
});

// Blog Posts table
export const blogPosts = mysqlTable('blog_posts', {
  id: varchar('id', { length: 21 }).$defaultFn(() => nanoid()).primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  content: text('content').notNull(),
  excerpt: varchar('excerpt', { length: 500 }).notNull(),
  author: varchar('author', { length: 255 }).notNull(),
  category: varchar('category', { length: 100 }).notNull(),
  image: varchar('image', { length: 500 }),
  published: boolean('published').default(false).notNull(),
  publishedAt: timestamp('published_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
});

// Team Members table
export const teamMembers = mysqlTable('team_members', {
  id: varchar('id', { length: 21 }).$defaultFn(() => nanoid()).primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  position: varchar('position', { length: 255 }).notNull(),
  bio: text('bio').notNull(),
  image: varchar('image', { length: 500 }),
  category: varchar('category', { length: 100 }).notNull(),
  socialLinks: json('social_links').$type<{
    linkedin?: string;
    github?: string;
    twitter?: string;
  }>(),
  displayOrder: int('display_order').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Services table
export const services = mysqlTable('services', {
  id: varchar('id', { length: 21 }).$defaultFn(() => nanoid()).primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description').notNull(),
  icon: varchar('icon', { length: 100 }),
  features: json('features').$type<string[]>(),
  image: varchar('image', { length: 500 }),
  displayOrder: int('display_order').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Products table
export const products = mysqlTable('products', {
  id: varchar('id', { length: 21 }).$defaultFn(() => nanoid()).primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description').notNull(),
  image: varchar('image', { length: 500 }),
  features: json('features').$type<string[]>(),
  price: decimal('price', { precision: 10, scale: 2 }),
  priceType: varchar('price_type', { length: 50 }).default('monthly'),
  displayOrder: int('display_order').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Types
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type CookieConsent = typeof cookieConsents.$inferSelect;
export type NewCookieConsent = typeof cookieConsents.$inferInsert;

export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type NewContactSubmission = typeof contactSubmissions.$inferInsert;

export type BlogPost = typeof blogPosts.$inferSelect;
export type NewBlogPost = typeof blogPosts.$inferInsert;

export type TeamMember = typeof teamMembers.$inferSelect;
export type NewTeamMember = typeof teamMembers.$inferInsert;

export type Service = typeof services.$inferSelect;
export type NewService = typeof services.$inferInsert;

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
