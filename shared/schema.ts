import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ============= ADMIN TABLE =============
export const admins = pgTable("admins", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email", { length: 255 }).unique().notNull(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const adminInsertSchema = createInsertSchema(admins).omit({ id: true, createdAt: true });
export type AdminInsert = z.infer<typeof adminInsertSchema>;
export type Admin = typeof admins.$inferSelect;

// ============= AFFILIATE TABLE =============
export const affiliates = pgTable("affiliates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  link: varchar("link", { length: 255 }).unique().notNull(),
  status: varchar("status", { length: 20 }).default("active").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const affiliateInsertSchema = createInsertSchema(affiliates).omit({ id: true, createdAt: true, updatedAt: true });
export type AffiliateInsert = z.infer<typeof affiliateInsertSchema>;
export type Affiliate = typeof affiliates.$inferSelect;

// ============= AFFILIATE CONFIG TABLE =============
export const affiliateConfigs = pgTable("affiliate_configs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  affiliateId: varchar("affiliate_id", { length: 36 }).notNull(),
  primaryColor: varchar("primary_color", { length: 7 }).default("#001f3f").notNull(),
  accentColor: varchar("accent_color", { length: 7 }).default("#ffd700").notNull(),
  title: varchar("title", { length: 255 }).default("Produtor de Seguros").notNull(),
  description: text("description").default("Especialista em soluções de proteção").notNull(),
  enabledPages: jsonb("enabled_pages").default(["automovel", "residencial", "vida"]).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const affiliateConfigInsertSchema = createInsertSchema(affiliateConfigs).omit({ id: true, createdAt: true, updatedAt: true });
export type AffiliateConfigInsert = z.infer<typeof affiliateConfigInsertSchema>;
export type AffiliateConfig = typeof affiliateConfigs.$inferSelect;

// ============= VISITOR TRACKING TABLE =============
export const visits = pgTable("visits", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  affiliateLink: varchar("affiliate_link", { length: 255 }).notNull(),
  page: varchar("page", { length: 255 }).notNull(),
  userAgent: text("user_agent"),
  ipAddress: varchar("ip_address", { length: 45 }),
  state: varchar("state", { length: 2 }).default("BR").notNull(),
  city: varchar("city", { length: 255 }).default("Brasil").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const visitInsertSchema = createInsertSchema(visits).omit({ id: true, createdAt: true });
export type VisitInsert = z.infer<typeof visitInsertSchema>;
export type Visit = typeof visits.$inferSelect;

// ============= SMTP CONFIG TABLE =============
export const smtpConfigs = pgTable("smtp_configs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  host: varchar("host", { length: 255 }).notNull(),
  port: integer("port").notNull(),
  user: varchar("user", { length: 255 }).notNull(),
  password: varchar("password", { length: 255 }).notNull(),
  fromEmail: varchar("from_email", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const smtpConfigInsertSchema = createInsertSchema(smtpConfigs).omit({ id: true, createdAt: true, updatedAt: true });
export type SmtpConfigInsert = z.infer<typeof smtpConfigInsertSchema>;
export type SmtpConfig = typeof smtpConfigs.$inferSelect;

// ============= WHATSAPP EVOLUTION CONFIG TABLE =============
export const whatsappConfigs = pgTable("whatsapp_configs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  apiUrl: varchar("api_url", { length: 255 }).notNull(),
  apiKey: varchar("api_key", { length: 255 }).notNull(),
  instanceName: varchar("instance_name", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const whatsappConfigInsertSchema = createInsertSchema(whatsappConfigs).omit({ id: true, createdAt: true, updatedAt: true });
export type WhatsappConfigInsert = z.infer<typeof whatsappConfigInsertSchema>;
export type WhatsappConfig = typeof whatsappConfigs.$inferSelect;

// ============= IA CONFIG TABLE =============
export const iaConfigs = pgTable("ia_configs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  provider: varchar("provider", { length: 50 }).notNull(),
  apiKey: varchar("api_key", { length: 500 }).notNull(),
  model: varchar("model", { length: 100 }).default("").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const iaConfigInsertSchema = createInsertSchema(iaConfigs).omit({ id: true, createdAt: true, updatedAt: true });
export type IaConfigInsert = z.infer<typeof iaConfigInsertSchema>;
export type IaConfig = typeof iaConfigs.$inferSelect;

// ============= LOGIN REQUEST SCHEMA =============
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(3),
});

export type LoginRequest = z.infer<typeof loginSchema>;
