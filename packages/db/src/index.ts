import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema';

const { Pool } = pg;

export * from './schema';

// Create PostgreSQL pool
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/premium_coaching',
});

// Create drizzle instance
export const db = drizzle(pool, { schema });

// Type exports
export type User = typeof schema.users.$inferSelect;
export type NewUser = typeof schema.users.$inferInsert;
export type Program = typeof schema.programs.$inferSelect;
export type NewProgram = typeof schema.programs.$inferInsert;
export type ProgramTier = typeof schema.programTiers.$inferSelect;
export type NewProgramTier = typeof schema.programTiers.$inferInsert;
export type Cohort = typeof schema.cohorts.$inferSelect;
export type NewCohort = typeof schema.cohorts.$inferInsert;
export type Enrollment = typeof schema.enrollments.$inferSelect;
export type NewEnrollment = typeof schema.enrollments.$inferInsert;
export type Session = typeof schema.sessions.$inferSelect;
export type NewSession = typeof schema.sessions.$inferInsert;
export type Product = typeof schema.products.$inferSelect;
export type NewProduct = typeof schema.products.$inferInsert;
export type Order = typeof schema.orders.$inferSelect;
export type NewOrder = typeof schema.orders.$inferInsert;
export type VipApplication = typeof schema.vipApplications.$inferSelect;
export type NewVipApplication = typeof schema.vipApplications.$inferInsert;
export type CommunityPost = typeof schema.communityPosts.$inferSelect;
export type NewCommunityPost = typeof schema.communityPosts.$inferInsert;
export type CommunityComment = typeof schema.communityComments.$inferSelect;
export type NewCommunityComment = typeof schema.communityComments.$inferInsert;
export type Notification = typeof schema.notifications.$inferSelect;
export type Recording = typeof schema.recordings.$inferSelect;
export type Attendance = typeof schema.attendance.$inferSelect;
