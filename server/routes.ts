import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { loginSchema, affiliateInsertSchema, affiliateConfigInsertSchema, visitInsertSchema, smtpConfigInsertSchema, whatsappConfigInsertSchema } from "@shared/schema";
import { generateToken, verifyToken } from "./auth";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // ============= AUTH ROUTES =============
  app.post("/api/auth/login", async (req, res) => {
    try {
      const body = loginSchema.parse(req.body);
      const admin = await storage.getAdminByEmail(body.email);
      
      if (!admin || !await bcrypt.compare(body.password, admin.passwordHash)) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const token = generateToken(admin.id);
      res.json({ token, admin: { id: admin.id, email: admin.email } });
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  // ============= AFFILIATE ROUTES =============
  app.get("/api/affiliates", async (req, res) => {
    try {
      const affiliates = await storage.listAffiliates();
      res.json(affiliates);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch affiliates" });
    }
  });

  app.get("/api/affiliates-by-link/:link", async (req, res) => {
    try {
      const affiliate = await storage.getAffiliateByLink(req.params.link);
      if (!affiliate) {
        return res.status(404).json({ error: "Affiliate not found" });
      }
      res.json(affiliate);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch affiliate" });
    }
  });

  app.post("/api/affiliates", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const body = affiliateInsertSchema.parse(req.body);
      const affiliate = await storage.createAffiliate(body);
      
      // Create default config
      await storage.createAffiliateConfig({
        affiliateId: affiliate.id,
        primaryColor: "#001f3f",
        accentColor: "#ffd700",
        title: "Produtor de Seguros",
        description: "Especialista em soluções de proteção",
        enabledPages: ["automovel", "residencial", "vida"]
      });

      res.status(201).json(affiliate);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  app.put("/api/affiliates/:id", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const body = affiliateInsertSchema.partial().parse(req.body);
      const affiliate = await storage.updateAffiliate(req.params.id, body);
      if (!affiliate) {
        return res.status(404).json({ error: "Affiliate not found" });
      }
      res.json(affiliate);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  app.delete("/api/affiliates/:id", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      await storage.deleteAffiliate(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete affiliate" });
    }
  });

  // ============= AFFILIATE CONFIG ROUTES =============
  app.get("/api/affiliate-config/:affiliateId", async (req, res) => {
    try {
      const config = await storage.getAffiliateConfig(req.params.affiliateId);
      if (!config) {
        return res.status(404).json({ error: "Config not found" });
      }
      res.json(config);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch config" });
    }
  });

  app.patch("/api/affiliate-config/:affiliateId", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const body = affiliateConfigInsertSchema.partial().parse(req.body);
      const config = await storage.updateAffiliateConfig(req.params.affiliateId, body);
      
      if (!config) {
        return res.status(404).json({ error: "Config not found" });
      }

      res.json(config);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  // ============= VISIT TRACKING ROUTES =============
  app.post("/api/visits", async (req, res) => {
    try {
      const body = visitInsertSchema.parse(req.body);
      const visit = await storage.recordVisit(body);
      res.status(201).json(visit);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  app.get("/api/visits", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const visits = await storage.getAllVisits();
      res.json(visits);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch visits" });
    }
  });

  app.get("/api/visits/:affiliateLink", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const visits = await storage.getVisitsByAffiliate(req.params.affiliateLink);
      res.json(visits);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch visits" });
    }
  });

  app.get("/api/analytics", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const visits = await storage.getAllVisits();
      const affiliates = await storage.listAffiliates();
      const now = new Date();
      const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, 1);

      // Filtrar visitas do mês e últimos 3 meses
      const thisMonthVisits = visits.filter(v => new Date(v.createdAt) >= thisMonthStart);
      const threeMonthVisits = visits.filter(v => new Date(v.createdAt) >= threeMonthsAgo);

      // Agregar dados
      const pageStats: Record<string, number> = {};
      const deviceStats: Record<string, number> = { mobile: 0, desktop: 0, tablet: 0 };
      const affiliateStats: Record<string, number> = {};
      const locationStats: Record<string, number> = {};

      visits.forEach(visit => {
        pageStats[visit.page] = (pageStats[visit.page] || 0) + 1;
        affiliateStats[visit.affiliateLink] = (affiliateStats[visit.affiliateLink] || 0) + 1;
        locationStats[visit.location || "Brasil"] = (locationStats[visit.location || "Brasil"] || 0) + 1;
        
        const device = visit.userAgent?.includes("mobile") ? "mobile" : 
                      visit.userAgent?.includes("tablet") ? "tablet" : "desktop";
        deviceStats[device]++;
      });

      // Extrair produto da página (ex: "/produtor/produtos/automovel" → "automovel")
      const productStats: Record<string, number> = {};
      Object.entries(pageStats).forEach(([page, count]) => {
        const match = page.match(/produtos\/(\w+)/);
        const product = match ? match[1] : page;
        productStats[product] = (productStats[product] || 0) + count;
      });

      res.json({
        totalVisits: visits.length,
        monthlyVisits: thisMonthVisits.length,
        averageMonthlyVisits: Math.round(threeMonthVisits.length / 3),
        topProducts: Object.entries(productStats).sort(([, a], [, b]) => b - a).slice(0, 6),
        topPages: Object.entries(pageStats).sort(([, a], [, b]) => b - a).slice(0, 10),
        topAffiliates: Object.entries(affiliateStats)
          .map(([link, count]) => ({
            link,
            name: affiliates.find(a => a.link === link)?.name || link,
            visits: count
          }))
          .sort((a, b) => b.visits - a.visits)
          .slice(0, 10),
        topRegions: Object.entries(locationStats).sort(([, a], [, b]) => b - a).slice(0, 5),
        deviceBreakdown: deviceStats
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  // ============= SMTP CONFIG ROUTES =============
  app.get("/api/smtp-config", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const config = await storage.getSMTPConfig();
      res.json(config || {});
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch SMTP config" });
    }
  });

  app.patch("/api/smtp-config", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const body = smtpConfigInsertSchema.parse(req.body);
      const config = await storage.updateSMTPConfig(body);
      res.json(config);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  app.post("/api/test-smtp", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const config = await storage.getSMTPConfig();
      if (!config) {
        return res.status(404).json({ error: "SMTP não configurado" });
      }

      const transporter = nodemailer.createTransport({
        host: config.host,
        port: config.port,
        secure: config.port === 465,
        auth: { user: config.user, pass: config.password }
      });

      await transporter.sendMail({
        from: config.fromEmail,
        to: config.user,
        subject: "Teste de SMTP - Corretora de Seguros",
        html: "<h2>✅ Configuração SMTP funcionando!</h2><p>Este é um email de teste da sua corretora.</p>"
      });

      res.json({ success: true, message: "Email de teste enviado com sucesso!" });
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Erro ao enviar email" });
    }
  });

  // ============= WHATSAPP CONFIG ROUTES =============
  app.get("/api/whatsapp-config", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const config = await storage.getWhatsappConfig();
      res.json(config || {});
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch WhatsApp config" });
    }
  });

  app.patch("/api/whatsapp-config", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const body = whatsappConfigInsertSchema.parse(req.body);
      const config = await storage.updateWhatsappConfig(body);
      res.json(config);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  app.post("/api/test-whatsapp", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const config = await storage.getWhatsappConfig();
      if (!config) {
        return res.status(404).json({ error: "WhatsApp não configurado" });
      }

      const response = await fetch(`${config.apiUrl}/status`, {
        method: "GET",
        headers: { "Authorization": `Bearer ${config.apiKey}` }
      });

      if (!response.ok) {
        throw new Error("Falha ao conectar com API Evolution");
      }

      res.json({ success: true, message: "WhatsApp Evolution API conectada com sucesso!" });
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Erro ao conectar com WhatsApp" });
    }
  });

  return httpServer;
}
