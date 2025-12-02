import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { loginSchema, affiliateInsertSchema, affiliateConfigInsertSchema, visitInsertSchema, smtpConfigInsertSchema, whatsappConfigInsertSchema, iaConfigInsertSchema, brokerConfigInsertSchema, bannerInsertSchema } from "@shared/schema";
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
      try {
        await storage.createAffiliateConfig({
          affiliateId: affiliate.id,
          primaryColor: "#001f3f",
          accentColor: "#ffd700",
          title: "Produtor de Seguros",
          description: "Especialista em soluções de proteção",
          enabledPages: ["automovel", "residencial", "vida"],
          homeTemplate: "default"
        });
      } catch (configError) {
        console.error("Config creation error:", configError);
      }

      res.status(201).json(affiliate);
    } catch (error: any) {
      console.error("Affiliate creation error:", error);
      res.status(400).json({ error: "Invalid request", details: error.message });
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
    } catch (error: any) {
      console.error("Visits error:", error);
      res.status(500).json({ error: "Failed to fetch visits", details: error.message });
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

      const { period = "30", affiliateFilter = "" } = req.query;
      const periodDays = parseInt(period as string) || 30;
      const affiliateFilterStr = (affiliateFilter as string) || "";

      const visits = await storage.getAllVisits();
      const affiliates = await storage.listAffiliates();
      const now = new Date();
      const periodStart = new Date(now.getTime() - periodDays * 24 * 60 * 60 * 1000);

      // Filtrar por período e afiliado
      let filteredVisits = visits.filter(v => new Date(v.createdAt) >= periodStart);
      if (affiliateFilterStr) {
        filteredVisits = filteredVisits.filter(v => v.affiliateLink === affiliateFilterStr);
      }

      // Agregar dados
      const pageStats: Record<string, number> = {};
      const deviceStats: Record<string, number> = { mobile: 0, desktop: 0, tablet: 0 };
      const affiliateStats: Record<string, number> = {};
      const stateStats: Record<string, number> = {};

      filteredVisits.forEach((visit: any) => {
        pageStats[visit.page] = (pageStats[visit.page] || 0) + 1;
        affiliateStats[visit.affiliateLink] = (affiliateStats[visit.affiliateLink] || 0) + 1;
        stateStats[visit.state || "BR"] = (stateStats[visit.state || "BR"] || 0) + 1;
        
        const device = visit.userAgent?.includes("mobile") ? "mobile" : 
                      visit.userAgent?.includes("tablet") ? "tablet" : "desktop";
        deviceStats[device]++;
      });

      // Extrair e traduzir nomes de produtos
      const productNames: Record<string, string> = {
        automovel: "Seguro Automóvel",
        residencial: "Seguro Residencial",
        vida: "Seguro de Vida",
        imobiliario: "Seguro Imobiliário",
        "rc-profissional": "RC Profissional",
        "rcprofissional": "RC Profissional",
        consorcio: "Consórcios",
      };

      const productStats: Record<string, number> = {};
      Object.entries(pageStats).forEach(([page, count]) => {
        const match = page.match(/produtos\/([^\/]+)/);
        let product = match ? match[1] : page;
        const productName = productNames[product] || product;
        productStats[productName] = (productStats[productName] || 0) + count;
      });

      // Mapa de estados brasileiros
      const stateNames: Record<string, string> = {
        "AC": "Acre", "AL": "Alagoas", "AP": "Amapá", "AM": "Amazonas",
        "BA": "Bahia", "CE": "Ceará", "DF": "Distrito Federal", "ES": "Espírito Santo",
        "GO": "Goiás", "MA": "Maranhão", "MT": "Mato Grosso", "MS": "Mato Grosso do Sul",
        "MG": "Minas Gerais", "PA": "Pará", "PB": "Paraíba", "PR": "Paraná",
        "PE": "Pernambuco", "PI": "Piauí", "RJ": "Rio de Janeiro", "RN": "Rio Grande do Norte",
        "RS": "Rio Grande do Sul", "RO": "Rondônia", "RR": "Roraima", "SC": "Santa Catarina",
        "SP": "São Paulo", "SE": "Sergipe", "TO": "Tocantins", "BR": "Brasil"
      };

      const topStates = Object.entries(stateStats)
        .map(([code, count]) => [stateNames[code] || code, count] as [string, number])
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

      res.json({
        totalVisits: filteredVisits.length,
        topProducts: Object.entries(productStats).sort(([, a], [, b]) => b - a).slice(0, 6),
        topAffiliates: Object.entries(affiliateStats)
          .map(([link, count]) => ({
            link,
            name: affiliates.find((a: any) => a.link === link)?.name || link,
            visits: count
          }))
          .sort((a, b) => b.visits - a.visits)
          .slice(0, 10),
        topStates: topStates,
        deviceBreakdown: deviceStats
      });
    } catch (error: any) {
      console.error("Analytics error:", error);
      res.status(500).json({ error: "Failed to fetch analytics", details: error.message });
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

  // ============= IA CONFIG ROUTES =============
  app.get("/api/ia-config", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const config = await storage.getIaConfig();
      res.json(config || {});
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch IA config" });
    }
  });

  app.patch("/api/ia-config", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const body = iaConfigInsertSchema.parse(req.body);
      const config = await storage.updateIaConfig(body);
      res.json(config);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  app.post("/api/test-ia", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const config = await storage.getIaConfig();
      if (!config) {
        return res.status(404).json({ error: "IA não configurada" });
      }

      let testUrl = "";
      let headers: any = { "Content-Type": "application/json" };

      if (config.provider === "openai") {
        testUrl = "https://api.openai.com/v1/models";
        headers["Authorization"] = `Bearer ${config.apiKey}`;
      } else if (config.provider === "gemini") {
        testUrl = `https://generativelanguage.googleapis.com/v1/models?key=${config.apiKey}`;
      } else if (config.provider === "openrouter") {
        testUrl = "https://openrouter.ai/api/v1/models";
        headers["Authorization"] = `Bearer ${config.apiKey}`;
      } else if (config.provider === "grok") {
        testUrl = "https://api.x.ai/v1/models";
        headers["Authorization"] = `Bearer ${config.apiKey}`;
      }

      const response = await fetch(testUrl, { method: "GET", headers });

      if (!response.ok) {
        throw new Error(`Falha ao conectar com ${config.provider}`);
      }

      res.json({ success: true, message: `${config.provider.toUpperCase()} conectada com sucesso!` });
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Erro ao conectar com IA" });
    }
  });

  // ============= BROKER CONFIG ROUTES =============
  app.get("/api/broker-config", async (req, res) => {
    try {
      const config = await storage.getBrokerConfig();
      res.json(config || {});
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch broker config" });
    }
  });

  app.patch("/api/broker-config", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const body = brokerConfigInsertSchema.parse(req.body);
      const config = await storage.updateBrokerConfig(body);
      res.json(config);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  // ============= BANNER ROUTES =============
  app.get("/api/banners", async (req, res) => {
    try {
      const bannersList = await storage.getBanners();
      res.json(bannersList);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch banners" });
    }
  });

  app.post("/api/banners", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const body = bannerInsertSchema.parse(req.body);
      const banner = await storage.createBanner(body);
      res.status(201).json(banner);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  app.patch("/api/banners/:id", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const body = bannerInsertSchema.partial().parse(req.body);
      const banner = await storage.updateBanner(req.params.id, body);
      if (!banner) {
        return res.status(404).json({ error: "Banner not found" });
      }
      res.json(banner);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  app.delete("/api/banners/:id", async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      await storage.deleteBanner(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete banner" });
    }
  });

  return httpServer;
}
