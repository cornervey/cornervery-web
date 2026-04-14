import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Inquiry form submissions for custom box orders
 */
export const inquiries = mysqlTable("inquiries", {
  id: int("id").autoincrement().primaryKey(),
  author: varchar("author", { length: 255 }).notNull(), // 작성자/업체명
  email: varchar("email", { length: 255 }).notNull(), // 이메일
  contact: varchar("contact", { length: 255 }).notNull(), // 연락처
  product: varchar("product", { length: 255 }).notNull(), // 내용물(상품명)
  quantity: varchar("quantity", { length: 100 }).notNull(), // 제작수량
  boxType: varchar("boxType", { length: 100 }).notNull(), // 제작형태 (패키지 전개도, 스테이플링박스)
  boxShape: varchar("boxShape", { length: 100 }).notNull(), // 박스형태 (상하박스, 규격 외)
  topHeight: varchar("topHeight", { length: 50 }), // 상단높이 (cm)
  boxSize: varchar("boxSize", { length: 100 }).notNull(), // 박스규격 (가로 x 세로 x 높이)
  paperType: varchar("paperType", { length: 255 }).notNull(), // 종이선택
  finishing: text("finishing"), // 후가공
  finishingFileUrl: text("finishingFileUrl"), // 후가공 파일 URL
  divider: text("divider"), // 식기리 및 칸막이
  address: text("address"), // 납품주소
  message: text("message"), // 문의 메시지
  language: varchar("language", { length: 10 }).default("ko").notNull(), // 제출 언어
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = typeof inquiries.$inferInsert;