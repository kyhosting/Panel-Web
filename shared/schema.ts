import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").unique(),
  username: text("username").notNull(),
  telegramId: text("telegram_id"),
  googleId: text("google_id").unique(),
  premium: boolean("premium").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Bots table
export const bots = pgTable("bots", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  botName: text("bot_name").notNull(),
  botToken: text("bot_token").notNull(),
  telegramId: text("telegram_id").notNull(),
  version: integer("version").notNull().default(1), // 1 = NodeJS, 2 = Python
  status: text("status").notNull().default("stopped"), // running, stopped, error, awaiting_setup
  pid: integer("pid"),
  folderPath: text("folder_path"),
  restartCount: integer("restart_count").notNull().default(0),
  lastStarted: timestamp("last_started"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// OTP tokens table (temporary storage for email verification)
export const otpTokens = pgTable("otp_tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  telegramId: text("telegram_id").notNull(),
  otpHash: text("otp_hash").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Upgrade requests table
export const upgradeRequests = pgTable("upgrade_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  status: text("status").notNull().default("pending"), // pending, approved, rejected
  createdAt: timestamp("created_at").notNull().defaultNow(),
  processedAt: timestamp("processed_at"),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertBotSchema = createInsertSchema(bots).omit({
  id: true,
  createdAt: true,
  status: true,
  pid: true,
  folderPath: true,
  restartCount: true,
  lastStarted: true,
});

export const insertOtpTokenSchema = createInsertSchema(otpTokens).omit({
  id: true,
  createdAt: true,
});

export const insertUpgradeRequestSchema = createInsertSchema(upgradeRequests).omit({
  id: true,
  createdAt: true,
  status: true,
  processedAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertBot = z.infer<typeof insertBotSchema>;
export type Bot = typeof bots.$inferSelect;

export type InsertOtpToken = z.infer<typeof insertOtpTokenSchema>;
export type OtpToken = typeof otpTokens.$inferSelect;

export type InsertUpgradeRequest = z.infer<typeof insertUpgradeRequestSchema>;
export type UpgradeRequest = typeof upgradeRequests.$inferSelect;
