import { 
  type User, type InsertUser,
  type Bot, type InsertBot,
  type OtpToken, type InsertOtpToken,
  type UpgradeRequest, type InsertUpgradeRequest,
  users, bots, otpTokens, upgradeRequests
} from "@shared/schema";
import { sql, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";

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

// Initialize Drizzle with PostgreSQL
const db = drizzle(process.env.DATABASE_URL!);

export class PostgresStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
    return result[0];
  }

  async getUserByGoogleId(googleId: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.googleId, googleId)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const result = await db.update(users).set(updates).where(eq(users.id, id)).returning();
    return result[0];
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  // Bots
  async getBot(id: string): Promise<Bot | undefined> {
    const result = await db.select().from(bots).where(eq(bots.id, id)).limit(1);
    return result[0];
  }

  async getBotsByUserId(userId: string): Promise<Bot[]> {
    return await db.select().from(bots).where(eq(bots.userId, userId));
  }

  async getAllBots(): Promise<Bot[]> {
    return await db.select().from(bots);
  }

  async createBot(insertBot: InsertBot): Promise<Bot> {
    const result = await db.insert(bots).values(insertBot).returning();
    return result[0];
  }

  async updateBot(id: string, updates: Partial<Bot>): Promise<Bot | undefined> {
    const result = await db.update(bots).set(updates).where(eq(bots.id, id)).returning();
    return result[0];
  }

  async deleteBot(id: string): Promise<boolean> {
    const result = await db.delete(bots).where(eq(bots.id, id)).returning();
    return result.length > 0;
  }

  // OTP Tokens
  async getOtpToken(email: string): Promise<OtpToken | undefined> {
    const result = await db.select().from(otpTokens).where(eq(otpTokens.email, email)).limit(1);
    return result[0];
  }

  async createOtpToken(insertToken: InsertOtpToken): Promise<OtpToken> {
    const result = await db.insert(otpTokens).values(insertToken).returning();
    return result[0];
  }

  async deleteOtpToken(email: string): Promise<boolean> {
    const result = await db.delete(otpTokens).where(eq(otpTokens.email, email)).returning();
    return result.length > 0;
  }

  // Upgrade Requests
  async getUpgradeRequest(id: string): Promise<UpgradeRequest | undefined> {
    const result = await db.select().from(upgradeRequests).where(eq(upgradeRequests.id, id)).limit(1);
    return result[0];
  }

  async getUpgradeRequestByUserId(userId: string): Promise<UpgradeRequest | undefined> {
    const result = await db.select().from(upgradeRequests).where(eq(upgradeRequests.userId, userId)).limit(1);
    return result[0];
  }

  async getAllUpgradeRequests(): Promise<UpgradeRequest[]> {
    return await db.select().from(upgradeRequests);
  }

  async createUpgradeRequest(insertRequest: InsertUpgradeRequest): Promise<UpgradeRequest> {
    const result = await db.insert(upgradeRequests).values(insertRequest).returning();
    return result[0];
  }

  async updateUpgradeRequest(id: string, updates: Partial<UpgradeRequest>): Promise<UpgradeRequest | undefined> {
    const result = await db.update(upgradeRequests).set(updates).where(eq(upgradeRequests.id, id)).returning();
    return result[0];
  }
}

// Export storage instance
export const storage: IStorage = new PostgresStorage();
