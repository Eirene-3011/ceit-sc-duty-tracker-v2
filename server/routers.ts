import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { TRPCError } from "@trpc/server";

// Constants
const ADMIN_USERNAME = "AdminCEIT";
const ADMIN_PASSWORD = "CSCoftheYear2026";
const PASSWORD_REQUIRED_POSITIONS = ["AMBUSH", "Vice Chairperson", "Secretary General", "Assistant Secretary General"];
const DEFAULT_PASSWORD = "CSCoftheYear2026";

const COMMITTEES = [
  "Internal Affairs",
  "External Affairs",
  "Records and Documentation",
  "Finance and Budget Management",
  "Audit Planning and Risk Assessment",
  "Operations and Implementation",
  "Public Relations",
  "Business Affairs and Procurement",
  "Social and Environmental Awareness",
  "Sports, Culture, and the Arts",
  "Student Rights and Welfare",
  "Council Officer",
  "Others",
];

const POSITIONS = [
  "Adviser",
  "President",
  "Chairperson",
  "Vice Chairperson",
  "Secretary General",
  "Assistant Secretary General",
  "AMBUSH",
];

// ============= OFFICER PROCEDURES =============

const officerRouter = router({
  register: publicProcedure
    .input(z.object({
      fullName: z.string().min(1),
      studentNumber: z.string().min(1),
      committee: z.enum(COMMITTEES as [string, ...string[]]),
      position: z.string().min(1),
      courseYearSection: z.string().min(1),
      age: z.number().int().min(1),
      contactNumber: z.string().optional(),
      address: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      // Check if officer already exists
      const existing = await db.getOfficerByStudentNumber(input.studentNumber);
      if (existing) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Student number already exists",
        });
      }

      const officer = await db.createOfficer({
        studentNumber: input.studentNumber,
        fullName: input.fullName,
        committee: input.committee,
        position: input.position,
        courseYearSection: input.courseYearSection,
        age: input.age,
        contactNumber: input.contactNumber,
        address: input.address,
      });

      if (!officer) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to register officer",
        });
      }

      return { success: true, officer };
    }),

  getByStudentNumber: publicProcedure
    .input(z.object({ studentNumber: z.string() }))
    .query(async ({ input }) => {
      const officer = await db.getOfficerByStudentNumber(input.studentNumber);
      if (!officer) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Officer not found",
        });
      }
      return officer;
    }),

  getAll: publicProcedure
    .query(async () => {
      return await db.getAllOfficers();
    }),

  update: protectedProcedure
    .input(z.object({
      studentNumber: z.string(),
      data: z.object({
        fullName: z.string().optional(),
        committee: z.string().optional(),
        position: z.string().optional(),
        courseYearSection: z.string().optional(),
        age: z.number().optional(),
        contactNumber: z.string().optional(),
        address: z.string().optional(),
      }),
    }))
    .mutation(async ({ input, ctx }) => {
      // Only admins can update officers
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only admins can update officers",
        });
      }

      const officer = await db.updateOfficer(input.studentNumber, input.data);
      if (!officer) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Officer not found",
        });
      }
      return officer;
    }),

  delete: protectedProcedure
    .input(z.object({ studentNumber: z.string() }))
    .mutation(async ({ input, ctx }) => {
      // Only admins can delete officers
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only admins can delete officers",
        });
      }

      const success = await db.deleteOfficer(input.studentNumber);
      if (!success) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Officer not found",
        });
      }
      return { success: true };
    }),
});

// ============= DUTY LOG PROCEDURES =============

const dutyRouter = router({
  loginForDuty: publicProcedure
    .input(z.object({
      studentNumber: z.string(),
      password: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      // Get officer
      const officer = await db.getOfficerByStudentNumber(input.studentNumber);
      if (!officer) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Officer not found",
        });
      }

      // Check password if required for position
      if (PASSWORD_REQUIRED_POSITIONS.includes(officer.position)) {
        if (!input.password || input.password !== DEFAULT_PASSWORD) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Password required for this position or incorrect password",
          });
        }
      }

      // Check for existing active duty today
      const today = new Date().toISOString().split("T")[0];
      const existingDuty = await db.getActiveDutyForOfficer(input.studentNumber, today);
      if (existingDuty) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "You already have an active duty today",
        });
      }

      // Create duty log
      const now = new Date();
      const timeInStr = now.toTimeString().split(" ")[0]; // HH:MM:SS

      const dutyLog = await db.createDutyLog({
        studentNumber: input.studentNumber,
        fullName: officer.fullName,
        committee: officer.committee,
        position: officer.position,
        dutyDate: new Date(today),
        timeIn: timeInStr as any,
        status: "Ongoing",
      });

      if (!dutyLog) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to log in for duty",
        });
      }

      return {
        success: true,
        message: "Successfully logged in for duty",
        logId: dutyLog.id,
      };
    }),

  logoutFromDuty: publicProcedure
    .input(z.object({ logId: z.number() }))
    .mutation(async ({ input }) => {
      // Get duty log
      const dutyLog = await db.getDutyLogById(input.logId);
      if (!dutyLog || dutyLog.status !== "Ongoing") {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Duty log not found or already completed",
        });
      }

      // Calculate total hours
      const timeInParts = dutyLog.timeIn.split(":");
      const timeInDate = new Date(dutyLog.dutyDate);
      timeInDate.setHours(parseInt(timeInParts[0]), parseInt(timeInParts[1]), parseInt(timeInParts[2]));

      const now = new Date();
      const diffMs = now.getTime() - timeInDate.getTime();
      const totalHours = Math.max(0, diffMs / (1000 * 60 * 60));

      const timeOutStr = now.toTimeString().split(" ")[0]; // HH:MM:SS

      // Update duty log
      const updated = await db.updateDutyLog(input.logId, {
        timeOut: timeOutStr as any,
        totalHours: parseFloat(totalHours.toFixed(2)) as any,
        status: "Completed",
      });

      if (!updated) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to log out from duty",
        });
      }

      return {
        success: true,
        message: "Successfully logged out from duty",
        totalHours: updated.totalHours,
        logId: updated.id,
      };
    }),

  getTodaysDutyLogs: publicProcedure
    .query(async () => {
      const logs = await db.getTodaysDutyLogs();
      
      // Calculate real-time hours for ongoing duties
      return logs.map((log) => {
        if (log.status === "Ongoing") {
          const timeInParts = log.timeIn.split(":");
          const timeInDate = new Date(log.dutyDate);
          timeInDate.setHours(parseInt(timeInParts[0]), parseInt(timeInParts[1]), parseInt(timeInParts[2]));
          
          const now = new Date();
          const diffMs = now.getTime() - timeInDate.getTime();
          const totalHours = Math.max(0, diffMs / (1000 * 60 * 60));
          
          return { ...log, totalHours: parseFloat(totalHours.toFixed(2)) };
        }
        return log;
      });
    }),

  getById: publicProcedure
    .input(z.object({ logId: z.number() }))
    .query(async ({ input }) => {
      const log = await db.getDutyLogById(input.logId);
      if (!log) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Duty log not found",
        });
      }
      return log;
    }),

  getAll: protectedProcedure
    .input(z.object({
      committee: z.string().optional(),
      date: z.string().optional(),
      month: z.string().optional(),
      week: z.string().optional(),
    }))
    .query(async ({ input, ctx }) => {
      // Only admins can view all duty logs
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only admins can view all duty logs",
        });
      }

      return await db.getAllDutyLogs({
        committee: input.committee,
        date: input.date,
        month: input.month,
        week: input.week,
      });
    }),
});

// ============= STATISTICS PROCEDURES =============

const statsRouter = router({
  getOfficerStats: publicProcedure
    .query(async () => {
      return await db.getOfficerStats();
    }),

  getCommitteeStats: publicProcedure
    .query(async () => {
      return await db.getCommitteeStats();
    }),

  getCommitteeHours: protectedProcedure
    .input(z.object({
      committee: z.string(),
      filterType: z.enum(["all", "daily", "weekly", "monthly"]).optional(),
      filterValue: z.string().optional(),
    }))
    .query(async ({ input, ctx }) => {
      // Only admins can view committee hours
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only admins can view committee hours",
        });
      }

      return await db.getCommitteeHours(
        input.committee,
        input.filterType || "all",
        input.filterValue
      );
    }),
});

// ============= ADMIN PROCEDURES =============

const adminRouter = router({
  login: publicProcedure
    .input(z.object({
      username: z.string(),
      password: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      if (input.username === ADMIN_USERNAME && input.password === ADMIN_PASSWORD) {
        // In a real app, you'd set a session/cookie here
        // For now, we'll rely on the OAuth user role
        return { success: true, message: "Admin login successful" };
      }

      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "Invalid username or password",
      });
    }),
});

// ============= MAIN ROUTER =============

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  officer: officerRouter,
  duty: dutyRouter,
  stats: statsRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;
