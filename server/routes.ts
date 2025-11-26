import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import bcrypt from "bcryptjs";
import axios from "axios";
import { storage } from "./storage";
import type { User, Bot } from "@shared/schema";
import { processManager } from "./system/process_manager";
import { cloneRepository, checkAntiRename } from "./system/system_github";
import { updateConfig } from "./system/system_autobind";
import { sendTelegramMessage, notifyAdmin } from "./system/system_notifications";

// Extend session types
declare module "express-session" {
  interface SessionData {
    userId?: string;
    isAdmin?: boolean;
  }
}

// Generate 6-digit OTP
function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Auth middleware
function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (req.session.userId) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
}

// Admin middleware
function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.session.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: "Admin access required" });
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Session configuration
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "kifzldev-secret-key",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === "production" ? true : false,
        sameSite: "lax",
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      },
    })
  );


  // Initialize Passport
  app.use(passport.initialize());
  app.use(passport.session());

  // Passport serialization
  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });

  // Google OAuth Strategy
  if (process.env.GOOGLE_OAUTH_CLIENT_ID && process.env.GOOGLE_OAUTH_CLIENT_SECRET) {
    passport.use(
      new GoogleStrategy(
        {
          clientID: process.env.GOOGLE_OAUTH_CLIENT_ID,
          clientSecret: process.env.GOOGLE_OAUTH_CLIENT_SECRET,
          callbackURL: process.env.GOOGLE_OAUTH_CALLBACK || "/auth/google/callback",
        },
        async (accessToken, refreshToken, profile, done) => {
          try {
            let user = await storage.getUserByGoogleId(profile.id);
            if (!user) {
              user = await storage.createUser({
                email: profile.emails?.[0]?.value || null,
                username: profile.displayName || "Google User",
                googleId: profile.id,
                telegramId: null,
                premium: false,
              });
              // Notify admin of new user
              await notifyAdmin(`NEW_USER: ${user.username} (${user.email}) registered via Google`);
            }
            done(null, user);
          } catch (err) {
            done(err as Error);
          }
        }
      )
    );
  }

  // ============ AUTH ROUTES ============

  // Google OAuth
  app.get("/auth/google", passport.authenticate("google", { scope: ["profile", "email"] }));

  app.get(
    "/auth/google/callback",
    passport.authenticate("google", { failureRedirect: "/login" }),
    (req, res) => {
      const user = req.user as User;
      req.session.userId = user.id;
      res.redirect("/dashboard");
    }
  );

  // Email OTP Request
  app.post("/api/auth/email/request", async (req, res) => {
    try {
      const { email, telegramId } = req.body;

      if (!email || !telegramId) {
        return res.status(400).json({ message: "Email and Telegram ID are required" });
      }

      // Generate OTP
      const otp = generateOTP();
      const otpHash = await bcrypt.hash(otp, 10);
      const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

      // Store OTP token
      await storage.createOtpToken({
        email,
        telegramId,
        otpHash,
        expiresAt,
      });

      // Send OTP via Telegram
      const message = `[KIFZLDEV BOT CLOUD]\nKode Verifikasi Anda: ${otp}\nBerlaku 5 menit.`;
      const sent = await sendTelegramMessage(telegramId, message);

      if (!sent) {
        return res.status(500).json({ message: "Failed to send OTP. Check your Telegram ID." });
      }

      res.json({ message: "OTP sent to your Telegram" });
    } catch (error: any) {
      console.error("OTP request error:", error);
      res.status(500).json({ message: error.message || "Failed to send OTP" });
    }
  });

  // Email OTP Verify
  app.post("/api/auth/email/verify", async (req, res) => {
    try {
      const { email, otp } = req.body;

      if (!email || !otp) {
        return res.status(400).json({ message: "Email and OTP are required" });
      }

      const token = await storage.getOtpToken(email);
      if (!token) {
        return res.status(400).json({ message: "No OTP found. Please request a new one." });
      }

      // Check expiry
      if (new Date() > token.expiresAt) {
        await storage.deleteOtpToken(email);
        return res.status(400).json({ message: "OTP expired. Please request a new one." });
      }

      // Verify OTP
      const valid = await bcrypt.compare(otp, token.otpHash);
      if (!valid) {
        return res.status(400).json({ message: "Invalid OTP" });
      }

      // Delete used token
      await storage.deleteOtpToken(email);

      // Find or create user
      let user = await storage.getUserByEmail(email);
      if (!user) {
        user = await storage.createUser({
          email,
          username: email.split("@")[0],
          telegramId: token.telegramId,
          googleId: null,
          premium: false,
        });
        // Notify admin of new user
        await notifyAdmin(`NEW_USER: ${user.username} (${user.email}) registered via Email OTP`);
      }

      // Set session
      req.session.userId = user.id;
      res.json({ message: "Login successful", user: { id: user.id, username: user.username } });
    } catch (error: any) {
      console.error("OTP verify error:", error);
      res.status(500).json({ message: error.message || "Verification failed" });
    }
  });

  // Logout
  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out" });
    });
  });

  // ============ USER ROUTES ============

  // Get current user
  app.get("/api/user/me", requireAuth, async (req, res) => {
    try {
      const user = await storage.getUser(req.session.userId!);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get user's bots
  app.get("/api/user/bots", requireAuth, async (req, res) => {
    try {
      const bots = await storage.getBotsByUserId(req.session.userId!);
      res.json(bots);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Add new bot
  app.post("/api/user/addBot", requireAuth, async (req, res) => {
    try {
      const { botName, botToken, telegramId, version } = req.body;
      const userId = req.session.userId!;

      if (!botName || !botToken || !telegramId) {
        return res.status(400).json({ message: "Bot name, token, and Telegram ID are required" });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Check for duplicate bot token - delete old bot first
      const userBots = await storage.getBotsByUserId(userId);
      const existingBot = userBots.find(b => b.botToken === botToken);
      if (existingBot) {
        await processManager.stopBot(existingBot);
        await storage.deleteBot(existingBot.id);
        console.log(`Deleted old bot with same token: ${existingBot.id}`);
      }

      // Determine version based on premium status
      const botVersion = user.premium ? 2 : 1;

      // Create bot record
      const bot = await storage.createBot({
        userId,
        botName,
        botToken,
        telegramId,
        version: botVersion,
      });

      // Deploy bot
      try {
        const result = await processManager.deployBot(bot, user);
        await storage.updateBot(bot.id, {
          status: "running",
          folderPath: result.folderPath,
          pid: result.pid,
          lastStarted: new Date(),
        });

        // Notify admin
        await notifyAdmin(`BOT_STARTED: ${botName} (${bot.id}) by user ${user.username}`);

        res.json({ message: "Bot deployed successfully", bot: await storage.getBot(bot.id) });
      } catch (deployError: any) {
        await storage.updateBot(bot.id, { status: "error" });
        await notifyAdmin(`BOT_ERROR: ${botName} deployment failed - ${deployError.message}`);
        return res.status(500).json({ message: `Deployment failed: ${deployError.message}` });
      }
    } catch (error: any) {
      console.error("Add bot error:", error);
      res.status(500).json({ message: error.message });
    }
  });

  // Restart bot
  app.post("/api/user/bot/:id/restart", requireAuth, async (req, res) => {
    try {
      const bot = await storage.getBot(req.params.id);
      if (!bot || bot.userId !== req.session.userId) {
        return res.status(404).json({ message: "Bot not found" });
      }

      const user = await storage.getUser(req.session.userId!);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      await processManager.restartBot(bot, user);
      await storage.updateBot(bot.id, { 
        status: "running",
        lastStarted: new Date(),
        restartCount: bot.restartCount + 1
      });

      res.json({ message: "Bot restarted" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Stop bot
  app.post("/api/user/bot/:id/stop", requireAuth, async (req, res) => {
    try {
      const bot = await storage.getBot(req.params.id);
      if (!bot || bot.userId !== req.session.userId) {
        return res.status(404).json({ message: "Bot not found" });
      }

      await processManager.stopBot(bot);
      await storage.updateBot(bot.id, { status: "stopped", pid: null });

      res.json({ message: "Bot stopped" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Delete bot
  app.delete("/api/user/bot/:id", requireAuth, async (req, res) => {
    try {
      const bot = await storage.getBot(req.params.id);
      if (!bot || bot.userId !== req.session.userId) {
        return res.status(404).json({ message: "Bot not found" });
      }

      await processManager.stopBot(bot);
      await storage.deleteBot(bot.id);

      res.json({ message: "Bot deleted" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ============ UPGRADE ROUTES ============

  // Request upgrade
  app.post("/api/upgrade/request", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const user = await storage.getUser(userId);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (user.premium) {
        return res.status(400).json({ message: "Already premium" });
      }

      // Check for existing pending request
      const existing = await storage.getUpgradeRequestByUserId(userId);
      if (existing) {
        return res.status(400).json({ message: "Upgrade request already pending" });
      }

      const request = await storage.createUpgradeRequest({ userId });

      // Notify admin
      await notifyAdmin(`UPGRADE_REQUEST: User ${user.username} (${userId}) requested V2 upgrade`);

      res.json({ message: "Upgrade request submitted", request });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ============ ADMIN ROUTES ============

  // Admin login
  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    if (password === process.env.ADMIN_PASS) {
      req.session.isAdmin = true;
      res.json({ message: "Admin access granted" });
    } else {
      res.status(401).json({ message: "Invalid password" });
    }
  });

  // Get all users (admin)
  app.get("/api/admin/users", requireAdmin, async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get all bots (admin)
  app.get("/api/admin/bots", requireAdmin, async (req, res) => {
    try {
      const bots = await storage.getAllBots();
      res.json(bots);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get upgrade requests (admin)
  app.get("/api/admin/upgrade_requests", requireAdmin, async (req, res) => {
    try {
      const requests = await storage.getAllUpgradeRequests();
      res.json(requests);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Approve upgrade (admin)
  app.post("/api/admin/upgrade", requireAdmin, async (req, res) => {
    try {
      const { userId, botToken, telegramId } = req.body;

      if (!userId || !botToken || !telegramId) {
        return res.status(400).json({ message: "User ID, bot token, and Telegram ID are required" });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Stop all V1 bots
      const userBots = await storage.getBotsByUserId(userId);
      for (const bot of userBots) {
        await processManager.stopBot(bot);
        await storage.updateBot(bot.id, { status: "stopped", pid: null });
      }

      // Create V2 bot
      const v2Bot = await storage.createBot({
        userId,
        botName: `${user.username}-V2`,
        botToken,
        telegramId,
        version: 2,
      });

      // Deploy V2 bot
      const result = await processManager.deployBot(v2Bot, { ...user, premium: true });
      await storage.updateBot(v2Bot.id, {
        status: "running",
        folderPath: result.folderPath,
        pid: result.pid,
        lastStarted: new Date(),
      });

      // Update user to premium
      await storage.updateUser(userId, { premium: true });

      // Update upgrade request
      const request = await storage.getUpgradeRequestByUserId(userId);
      if (request) {
        await storage.updateUpgradeRequest(request.id, {
          status: "approved",
          processedAt: new Date(),
        });
      }

      // Notify user and admin
      if (user.telegramId) {
        await sendTelegramMessage(user.telegramId, 
          `[KIFZLDEV BOT CLOUD]\nSelamat! Akun Anda telah di-upgrade ke Premium V2.\nBot V2 Anda sudah aktif!`
        );
      }
      await notifyAdmin(`UPGRADE_SUCCESS: User ${user.username} upgraded to V2`);

      res.json({ message: "User upgraded successfully" });
    } catch (error: any) {
      console.error("Upgrade error:", error);
      res.status(500).json({ message: error.message });
    }
  });

  // Reject upgrade request
  app.post("/api/admin/upgrade_requests/:id/reject", requireAdmin, async (req, res) => {
    try {
      const request = await storage.getUpgradeRequest(req.params.id);
      if (!request) {
        return res.status(404).json({ message: "Request not found" });
      }

      await storage.updateUpgradeRequest(req.params.id, {
        status: "rejected",
        processedAt: new Date(),
      });

      res.json({ message: "Request rejected" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Admin bot controls
  app.post("/api/admin/bot/:id/start", requireAdmin, async (req, res) => {
    try {
      const bot = await storage.getBot(req.params.id);
      if (!bot) {
        return res.status(404).json({ message: "Bot not found" });
      }

      const user = await storage.getUser(bot.userId);
      if (!user) {
        return res.status(404).json({ message: "Bot owner not found" });
      }

      await processManager.restartBot(bot, user);
      await storage.updateBot(bot.id, { status: "running", lastStarted: new Date() });

      res.json({ message: "Bot started" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/admin/bot/:id/stop", requireAdmin, async (req, res) => {
    try {
      const bot = await storage.getBot(req.params.id);
      if (!bot) {
        return res.status(404).json({ message: "Bot not found" });
      }

      await processManager.stopBot(bot);
      await storage.updateBot(bot.id, { status: "stopped", pid: null });

      res.json({ message: "Bot stopped" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ============ DEBUG ============

  app.get("/api/debug/session", (req, res) => {
    res.json({
      hasSession: !!req.session,
      userId: req.session?.userId,
      isAdmin: req.session?.isAdmin,
      isAuthenticated: !!req.user,
    });
  });

  // ============ TEST ENDPOINTS (for automation testing) ============

  // Auto-deploy test bots
  app.post("/api/test/auto-deploy", async (req, res) => {
    try {
      const email = "autotest@example.com";
      const telegramId = "8317563450";

      // Create test user
      let user = await storage.getUserByEmail(email);
      if (!user) {
        user = await storage.createUser({
          email,
          username: "autotest",
          telegramId,
          googleId: null,
          premium: false,
        });
      }

      // Set session
      req.session.userId = user.id;

      // Deploy Bot V1
      const bot1: any = {
        userId: user.id,
        botName: "AutoTest-V1",
        botToken: "8429453536:AAFAobtVPrBJm5ffs1kMMwiKfUACSL6M3nk",
        telegramId,
        version: 1,
        status: "deploying",
        id: `bot1-${Date.now()}`,
        folderPath: null,
        pid: null,
        restartCount: 0,
        lastStarted: new Date(),
        createdAt: new Date(),
      };

      const createdBot1 = await storage.createBot({
        userId: user.id,
        botName: bot1.botName,
        botToken: bot1.botToken,
        telegramId,
        version: 1,
      });

      // Deploy V1
      let bot1Status = "error";
      let bot1Error = "";
      try {
        const result = await processManager.deployBot(createdBot1, user);
        await storage.updateBot(createdBot1.id, {
          status: "running",
          folderPath: result.folderPath,
          pid: result.pid,
          lastStarted: new Date(),
        });
        bot1Status = "running";
      } catch (deployError: any) {
        await storage.updateBot(createdBot1.id, { status: "error" });
        bot1Error = deployError.message;
      }

      // Deploy Bot V2
      const createdBot2 = await storage.createBot({
        userId: user.id,
        botName: "AutoTest-V2",
        botToken: "8411014638:AAFfzvaOIwWK9_6JY784IuVRqCzgXGp1fwg",
        telegramId,
        version: 2,
      });

      let bot2Status = "error";
      let bot2Error = "";
      try {
        const result = await processManager.deployBot(createdBot2, user);
        await storage.updateBot(createdBot2.id, {
          status: "running",
          folderPath: result.folderPath,
          pid: result.pid,
          lastStarted: new Date(),
        });
        bot2Status = "running";
      } catch (deployError: any) {
        await storage.updateBot(createdBot2.id, { status: "error" });
        bot2Error = deployError.message;
      }

      await notifyAdmin(`AUTO_TEST: Deployed test bots V1 (${bot1Status}) & V2 (${bot2Status})`);

      res.json({
        message: "Test deployment complete",
        user: { id: user.id, email: user.email },
        bots: [
          {
            name: "AutoTest-V1",
            version: 1,
            status: bot1Status,
            botId: createdBot1.id,
            error: bot1Error || null,
          },
          {
            name: "AutoTest-V2",
            version: 2,
            status: bot2Status,
            botId: createdBot2.id,
            error: bot2Error || null,
          },
        ],
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ============ KEEPALIVE ============

  app.get("/uptime", (req, res) => {
    res.json({ status: "alive", time: new Date().toISOString() });
  });

  // Start keepalive ping
  const APP_URL = process.env.APP_URL;
  if (APP_URL) {
    setInterval(async () => {
      try {
        await axios.get(`${APP_URL}/uptime`);
      } catch (err) {
        console.error("Keepalive ping failed:", err);
      }
    }, 4 * 60 * 1000); // Every 4 minutes
  }

  const httpServer = createServer(app);
  return httpServer;
}
