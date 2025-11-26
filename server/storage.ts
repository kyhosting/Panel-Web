import { 
  type User, type InsertUser,
  type Bot, type InsertBot,
  type OtpToken, type InsertOtpToken,
  type UpgradeRequest, type InsertUpgradeRequest
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByGoogleId(googleId: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;

  // Bots
  getBot(id: string): Promise<Bot | undefined>;
  getBotsByUserId(userId: string): Promise<Bot[]>;
  getAllBots(): Promise<Bot[]>;
  createBot(bot: InsertBot): Promise<Bot>;
  updateBot(id: string, updates: Partial<Bot>): Promise<Bot | undefined>;
  deleteBot(id: string): Promise<boolean>;

  // OTP Tokens
  getOtpToken(email: string): Promise<OtpToken | undefined>;
  createOtpToken(token: InsertOtpToken): Promise<OtpToken>;
  deleteOtpToken(email: string): Promise<boolean>;

  // Upgrade Requests
  getUpgradeRequest(id: string): Promise<UpgradeRequest | undefined>;
  getUpgradeRequestByUserId(userId: string): Promise<UpgradeRequest | undefined>;
  getAllUpgradeRequests(): Promise<UpgradeRequest[]>;
  createUpgradeRequest(request: InsertUpgradeRequest): Promise<UpgradeRequest>;
  updateUpgradeRequest(id: string, updates: Partial<UpgradeRequest>): Promise<UpgradeRequest | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private bots: Map<string, Bot>;
  private otpTokens: Map<string, OtpToken>;
  private upgradeRequests: Map<string, UpgradeRequest>;

  constructor() {
    this.users = new Map();
    this.bots = new Map();
    this.otpTokens = new Map();
    this.upgradeRequests = new Map();
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserByGoogleId(googleId: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.googleId === googleId);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      email: insertUser.email ?? null,
      telegramId: insertUser.telegramId ?? null,
      googleId: insertUser.googleId ?? null,
      premium: insertUser.premium ?? false,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...updates };
    this.users.set(id, updated);
    return updated;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Bots
  async getBot(id: string): Promise<Bot | undefined> {
    return this.bots.get(id);
  }

  async getBotsByUserId(userId: string): Promise<Bot[]> {
    return Array.from(this.bots.values()).filter(bot => bot.userId === userId);
  }

  async getAllBots(): Promise<Bot[]> {
    return Array.from(this.bots.values());
  }

  async createBot(insertBot: InsertBot): Promise<Bot> {
    const id = randomUUID();
    const bot: Bot = { 
      ...insertBot, 
      id,
      version: insertBot.version ?? 1,
      status: "stopped",
      pid: null,
      folderPath: null,
      restartCount: 0,
      lastStarted: null,
      createdAt: new Date()
    };
    this.bots.set(id, bot);
    return bot;
  }

  async updateBot(id: string, updates: Partial<Bot>): Promise<Bot | undefined> {
    const bot = this.bots.get(id);
    if (!bot) return undefined;
    const updated = { ...bot, ...updates };
    this.bots.set(id, updated);
    return updated;
  }

  async deleteBot(id: string): Promise<boolean> {
    return this.bots.delete(id);
  }

  // OTP Tokens
  async getOtpToken(email: string): Promise<OtpToken | undefined> {
    return this.otpTokens.get(email);
  }

  async createOtpToken(insertToken: InsertOtpToken): Promise<OtpToken> {
    const id = randomUUID();
    const token: OtpToken = { 
      ...insertToken, 
      id,
      createdAt: new Date()
    };
    this.otpTokens.set(insertToken.email, token);
    return token;
  }

  async deleteOtpToken(email: string): Promise<boolean> {
    return this.otpTokens.delete(email);
  }

  // Upgrade Requests
  async getUpgradeRequest(id: string): Promise<UpgradeRequest | undefined> {
    return this.upgradeRequests.get(id);
  }

  async getUpgradeRequestByUserId(userId: string): Promise<UpgradeRequest | undefined> {
    return Array.from(this.upgradeRequests.values()).find(
      req => req.userId === userId && req.status === "pending"
    );
  }

  async getAllUpgradeRequests(): Promise<UpgradeRequest[]> {
    return Array.from(this.upgradeRequests.values());
  }

  async createUpgradeRequest(insertRequest: InsertUpgradeRequest): Promise<UpgradeRequest> {
    const id = randomUUID();
    const request: UpgradeRequest = { 
      ...insertRequest, 
      id,
      status: "pending",
      processedAt: null,
      createdAt: new Date()
    };
    this.upgradeRequests.set(id, request);
    return request;
  }

  async updateUpgradeRequest(id: string, updates: Partial<UpgradeRequest>): Promise<UpgradeRequest | undefined> {
    const request = this.upgradeRequests.get(id);
    if (!request) return undefined;
    const updated = { ...request, ...updates };
    this.upgradeRequests.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
