import { eq, and, gte, lte, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, Officer, InsertOfficer, officers, DutyLog, InsertDutyLog, dutyLogs } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============= OFFICER FUNCTIONS =============

export async function createOfficer(officer: InsertOfficer): Promise<Officer | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    const result = await db.insert(officers).values(officer);
    const newOfficer = await db.select().from(officers).where(eq(officers.id, result[0].insertId)).limit(1);
    return newOfficer[0] || null;
  } catch (error) {
    console.error("[Database] Failed to create officer:", error);
    throw error;
  }
}

export async function getOfficerByStudentNumber(studentNumber: string): Promise<Officer | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(officers).where(eq(officers.studentNumber, studentNumber)).limit(1);
  return result[0] || null;
}

export async function getAllOfficers(): Promise<Officer[]> {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(officers);
}

export async function updateOfficer(studentNumber: string, data: Partial<InsertOfficer>): Promise<Officer | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    await db.update(officers).set(data).where(eq(officers.studentNumber, studentNumber));
    return getOfficerByStudentNumber(studentNumber);
  } catch (error) {
    console.error("[Database] Failed to update officer:", error);
    throw error;
  }
}

export async function deleteOfficer(studentNumber: string): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.delete(officers).where(eq(officers.studentNumber, studentNumber));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete officer:", error);
    throw error;
  }
}

// ============= DUTY LOG FUNCTIONS =============

export async function createDutyLog(dutyLog: InsertDutyLog): Promise<DutyLog | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    const result = await db.insert(dutyLogs).values(dutyLog);
    const newLog = await db.select().from(dutyLogs).where(eq(dutyLogs.id, result[0].insertId)).limit(1);
    return newLog[0] || null;
  } catch (error) {
    console.error("[Database] Failed to create duty log:", error);
    throw error;
  }
}

export async function getDutyLogById(id: number): Promise<DutyLog | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(dutyLogs).where(eq(dutyLogs.id, id)).limit(1);
  return result[0] || null;
}

export async function getTodaysDutyLogs(): Promise<DutyLog[]> {
  const db = await getDb();
  if (!db) return [];

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = today.toISOString().split('T')[0];

  return await db.select().from(dutyLogs)
    .where(sql`CAST(${dutyLogs.dutyDate} AS DATE) = CAST(${todayStr} AS DATE)`)
    .orderBy(sql`${dutyLogs.timeIn} DESC`);
}

export async function getActiveDutyForOfficer(studentNumber: string, date: string): Promise<DutyLog | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(dutyLogs)
    .where(and(
      eq(dutyLogs.studentNumber, studentNumber),
      sql`CAST(${dutyLogs.dutyDate} AS DATE) = CAST(${date} AS DATE)`,
      eq(dutyLogs.status, "Ongoing")
    ))
    .limit(1);

  return result[0] || null;
}

export async function updateDutyLog(id: number, data: Partial<InsertDutyLog>): Promise<DutyLog | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    await db.update(dutyLogs).set(data).where(eq(dutyLogs.id, id));
    return getDutyLogById(id);
  } catch (error) {
    console.error("[Database] Failed to update duty log:", error);
    throw error;
  }
}

export async function getAllDutyLogs(filters?: {
  committee?: string;
  date?: string;
  month?: string;
  week?: string;
}): Promise<DutyLog[]> {
  const db = await getDb();
  if (!db) return [];

  const whereConditions: any[] = [];

  if (filters?.committee) {
    whereConditions.push(eq(dutyLogs.committee, filters.committee));
  }

  if (filters?.date) {
    whereConditions.push(sql`CAST(${dutyLogs.dutyDate} AS DATE) = CAST(${filters.date} AS DATE)`);
  }

  if (whereConditions.length === 0) {
    return await db.select().from(dutyLogs);
  }

  return await db.select().from(dutyLogs).where(and(...whereConditions));
}

export async function getCommitteeStats(): Promise<Array<{ committee: string; count: number }>> {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select({
    committee: officers.committee,
    count: sql<number>`COUNT(*)`,
  }).from(officers).groupBy(officers.committee);

  return result;
}

export async function getOfficerStats(): Promise<{ totalOfficers: number; activeDuties: number }> {
  const db = await getDb();
  if (!db) return { totalOfficers: 0, activeDuties: 0 };

  const totalOfficers = await db.select({ count: sql<number>`COUNT(*)` }).from(officers);
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = today.toISOString().split('T')[0];

  const activeDuties = await db.select({ count: sql<number>`COUNT(*)` }).from(dutyLogs)
    .where(and(
      eq(dutyLogs.status, "Ongoing"),
      sql`CAST(${dutyLogs.dutyDate} AS DATE) = CAST(${todayStr} AS DATE)`
    ));

  return {
    totalOfficers: totalOfficers[0]?.count || 0,
    activeDuties: activeDuties[0]?.count || 0,
  };
}

export async function getCommitteeHours(committee: string, filterType: 'all' | 'daily' | 'weekly' | 'monthly' = 'all', filterValue?: string): Promise<number> {
  const db = await getDb();
  if (!db) return 0;

  const whereConditions: any[] = [
    eq(dutyLogs.committee, committee),
    eq(dutyLogs.status, "Completed")
  ];

  if (filterType === 'daily' && filterValue) {
    whereConditions.push(sql`CAST(${dutyLogs.dutyDate} AS DATE) = CAST(${filterValue} AS DATE)`);
  }

  const result = await db.select({ total: sql<number>`SUM(${dutyLogs.totalHours})` }).from(dutyLogs)
    .where(and(...whereConditions));

  return result[0]?.total || 0;
}
