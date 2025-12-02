import { db } from "./db";
import { admins, affiliates, affiliateConfigs, visits, smtpConfigs, whatsappConfigs, iaConfigs, brokerConfigs, banners } from "@shared/schema";
import { eq, desc } from "drizzle-orm";
import type { Admin, AdminInsert, Affiliate, AffiliateInsert, AffiliateConfig, AffiliateConfigInsert, Visit, VisitInsert, SmtpConfig, SmtpConfigInsert, WhatsappConfig, WhatsappConfigInsert, IaConfig, IaConfigInsert, BrokerConfig, BrokerConfigInsert, Banner, BannerInsert } from "@shared/schema";

export interface IStorage {
  // Admin operations
  getAdminByEmail(email: string): Promise<Admin | undefined>;
  createAdmin(admin: AdminInsert): Promise<Admin>;
  
  // Affiliate operations
  listAffiliates(): Promise<Affiliate[]>;
  getAffiliateByLink(link: string): Promise<Affiliate | undefined>;
  getAffiliateById(id: string): Promise<Affiliate | undefined>;
  createAffiliate(affiliate: AffiliateInsert): Promise<Affiliate>;
  updateAffiliate(id: string, updates: Partial<AffiliateInsert>): Promise<Affiliate | undefined>;
  deleteAffiliate(id: string): Promise<boolean>;
  
  // Affiliate Config operations
  getAffiliateConfig(affiliateId: string): Promise<AffiliateConfig | undefined>;
  createAffiliateConfig(config: AffiliateConfigInsert): Promise<AffiliateConfig>;
  updateAffiliateConfig(affiliateId: string, updates: Partial<AffiliateConfigInsert>): Promise<AffiliateConfig | undefined>;
  
  // Visit tracking
  recordVisit(visit: VisitInsert): Promise<Visit>;
  getVisitsByAffiliate(affiliateLink: string): Promise<Visit[]>;
  getAllVisits(): Promise<Visit[]>;
  
  // SMTP Config
  getSMTPConfig(): Promise<SmtpConfig | undefined>;
  updateSMTPConfig(config: SmtpConfigInsert): Promise<SmtpConfig>;
  
  // WhatsApp Config
  getWhatsappConfig(): Promise<WhatsappConfig | undefined>;
  updateWhatsappConfig(config: WhatsappConfigInsert): Promise<WhatsappConfig>;
  
  // IA Config
  getIaConfig(): Promise<IaConfig | undefined>;
  updateIaConfig(config: IaConfigInsert): Promise<IaConfig>;
  
  // Broker Config
  getBrokerConfig(): Promise<BrokerConfig | undefined>;
  updateBrokerConfig(config: BrokerConfigInsert): Promise<BrokerConfig>;
  
  // Banners
  getBanners(): Promise<Banner[]>;
  createBanner(banner: BannerInsert): Promise<Banner>;
  updateBanner(id: string, banner: Partial<BannerInsert>): Promise<Banner | undefined>;
  deleteBanner(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // Admin operations
  async getAdminByEmail(email: string): Promise<Admin | undefined> {
    const result = await db.select().from(admins).where(eq(admins.email, email));
    return result[0];
  }

  async createAdmin(admin: AdminInsert): Promise<Admin> {
    const result = await db.insert(admins).values(admin).returning();
    return result[0];
  }

  // Affiliate operations
  async listAffiliates(): Promise<Affiliate[]> {
    return db.select().from(affiliates);
  }

  async getAffiliateByLink(link: string): Promise<Affiliate | undefined> {
    const result = await db.select().from(affiliates).where(eq(affiliates.link, link));
    return result[0];
  }

  async getAffiliateById(id: string): Promise<Affiliate | undefined> {
    const result = await db.select().from(affiliates).where(eq(affiliates.id, id));
    return result[0];
  }

  async createAffiliate(affiliate: AffiliateInsert): Promise<Affiliate> {
    const result = await db.insert(affiliates).values(affiliate).returning();
    return result[0];
  }

  async updateAffiliate(id: string, updates: Partial<AffiliateInsert>): Promise<Affiliate | undefined> {
    if (Object.keys(updates).length === 0) return undefined;
    const result = await db.update(affiliates).set(updates).where(eq(affiliates.id, id)).returning();
    return result[0];
  }

  async deleteAffiliate(id: string): Promise<boolean> {
    await db.delete(affiliates).where(eq(affiliates.id, id));
    return true;
  }

  // Affiliate Config operations
  async getAffiliateConfig(affiliateId: string): Promise<AffiliateConfig | undefined> {
    const result = await db.select().from(affiliateConfigs).where(eq(affiliateConfigs.affiliateId, affiliateId));
    return result[0];
  }

  async createAffiliateConfig(config: AffiliateConfigInsert): Promise<AffiliateConfig> {
    const result = await db.insert(affiliateConfigs).values(config).returning();
    return result[0];
  }

  async updateAffiliateConfig(affiliateId: string, updates: Partial<AffiliateConfigInsert>): Promise<AffiliateConfig | undefined> {
    const result = await db.update(affiliateConfigs).set(updates).where(eq(affiliateConfigs.affiliateId, affiliateId)).returning();
    return result[0];
  }

  // Visit tracking
  async recordVisit(visit: VisitInsert): Promise<Visit> {
    const result = await db.insert(visits).values(visit).returning();
    return result[0];
  }

  async getVisitsByAffiliate(affiliateLink: string): Promise<Visit[]> {
    return db.select().from(visits).where(eq(visits.affiliateLink, affiliateLink)).orderBy(desc(visits.createdAt));
  }

  async getAllVisits(): Promise<Visit[]> {
    return db.select().from(visits).orderBy(desc(visits.createdAt));
  }

  // SMTP Config
  async getSMTPConfig(): Promise<SmtpConfig | undefined> {
    const result = await db.select().from(smtpConfigs).limit(1);
    return result[0];
  }

  async updateSMTPConfig(config: SmtpConfigInsert): Promise<SmtpConfig> {
    const existing = await this.getSMTPConfig();
    if (existing) {
      const result = await db.update(smtpConfigs).set(config).where(eq(smtpConfigs.id, existing.id)).returning();
      return result[0];
    } else {
      const result = await db.insert(smtpConfigs).values(config).returning();
      return result[0];
    }
  }

  // WhatsApp Config
  async getWhatsappConfig(): Promise<WhatsappConfig | undefined> {
    const result = await db.select().from(whatsappConfigs).limit(1);
    return result[0];
  }

  async updateWhatsappConfig(config: WhatsappConfigInsert): Promise<WhatsappConfig> {
    const existing = await this.getWhatsappConfig();
    if (existing) {
      const result = await db.update(whatsappConfigs).set(config).where(eq(whatsappConfigs.id, existing.id)).returning();
      return result[0];
    } else {
      const result = await db.insert(whatsappConfigs).values(config).returning();
      return result[0];
    }
  }

  // IA Config
  async getIaConfig(): Promise<IaConfig | undefined> {
    const result = await db.select().from(iaConfigs).limit(1);
    return result[0];
  }

  async updateIaConfig(config: IaConfigInsert): Promise<IaConfig> {
    const existing = await this.getIaConfig();
    if (existing) {
      const result = await db.update(iaConfigs).set(config).where(eq(iaConfigs.id, existing.id)).returning();
      return result[0];
    } else {
      const result = await db.insert(iaConfigs).values(config).returning();
      return result[0];
    }
  }

  // Broker Config
  async getBrokerConfig(): Promise<BrokerConfig | undefined> {
    const result = await db.select().from(brokerConfigs).limit(1);
    return result[0];
  }

  async updateBrokerConfig(config: BrokerConfigInsert): Promise<BrokerConfig> {
    const existing = await this.getBrokerConfig();
    if (existing) {
      const result = await db.update(brokerConfigs).set(config).where(eq(brokerConfigs.id, existing.id)).returning();
      return result[0];
    } else {
      const result = await db.insert(brokerConfigs).values(config).returning();
      return result[0];
    }
  }

  // Banners
  async getBanners(): Promise<Banner[]> {
    return db.select().from(banners).orderBy(banners.order);
  }

  async createBanner(banner: BannerInsert): Promise<Banner> {
    const result = await db.insert(banners).values(banner).returning();
    return result[0];
  }

  async updateBanner(id: string, banner: Partial<BannerInsert>): Promise<Banner | undefined> {
    const result = await db.update(banners).set(banner).where(eq(banners.id, id)).returning();
    return result[0];
  }

  async deleteBanner(id: string): Promise<boolean> {
    const result = await db.delete(banners).where(eq(banners.id, id));
    return true;
  }
}

export const storage = new DatabaseStorage();
