import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, date, time } from "drizzle-orm/mysql-core";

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

// CEIT-SC Duty Tracker Tables
export const officers = mysqlTable("officers", {
  id: int("id").autoincrement().primaryKey(),
  studentNumber: varchar("student_number", { length: 20 }).notNull().unique(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  committee: varchar("committee", { length: 100 }).notNull(),
  position: varchar("position", { length: 100 }).notNull(),
  courseYearSection: varchar("course_year_section", { length: 100 }).notNull(),
  age: int("age").notNull(),
  contactNumber: varchar("contact_number", { length: 20 }),
  address: text("address"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type Officer = typeof officers.$inferSelect;
export type InsertOfficer = typeof officers.$inferInsert;

export const dutyLogs = mysqlTable("duty_logs", {
  id: int("id").autoincrement().primaryKey(),
  studentNumber: varchar("student_number", { length: 20 }).notNull(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  committee: varchar("committee", { length: 100 }).notNull(),
  position: varchar("position", { length: 100 }).notNull(),
  dutyDate: date("duty_date").notNull(),
  timeIn: time("time_in").notNull(),
  timeOut: time("time_out"),
  totalHours: decimal("total_hours", { precision: 5, scale: 2 }).default("0.00"),
  status: mysqlEnum("status", ["Ongoing", "Completed"]).default("Ongoing").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type DutyLog = typeof dutyLogs.$inferSelect;
export type InsertDutyLog = typeof dutyLogs.$inferInsert;