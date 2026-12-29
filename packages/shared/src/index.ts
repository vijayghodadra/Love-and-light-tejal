import { z } from 'zod';

// User schemas
export const userSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  isEmailVerified: z.boolean(),
  role: z.enum(['customer', 'vip', 'cohost', 'admin']),
  stripeCustomerId: z.string().optional(),
  avatar: z.string().optional(),
  bio: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(100),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const updateUserSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  bio: z.string().optional(),
  avatar: z.string().optional(),
});

// Program schemas
export const programSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  longDescription: z.string().optional(),
  image: z.string().optional(),
  isActive: z.boolean(),
  displayOrder: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const programTierSchema = z.object({
  id: z.string().uuid(),
  programId: z.string().uuid(),
  name: z.string(),
  description: z.string().optional(),
  duration: z.number(),
  sessions: z.number(),
  price: z.string(),
  stripePriceId: z.string().optional(),
  isPopular: z.boolean(),
  features: z.array(z.string()).optional(),
  displayOrder: z.number(),
});

export const cohortSchema = z.object({
  id: z.string().uuid(),
  programId: z.string().uuid(),
  tierId: z.string().uuid(),
  name: z.string(),
  startDate: z.date(),
  endDate: z.date(),
  capacity: z.number(),
  enrolledCount: z.number(),
  isActive: z.boolean(),
});

// Enrollment schemas
export const enrollmentSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  cohortId: z.string().uuid(),
  programId: z.string().uuid(),
  tierId: z.string().uuid(),
  status: z.enum(['active', 'completed', 'cancelled', 'refunded']),
  stripePaymentIntentId: z.string().optional(),
  amountPaid: z.string().optional(),
  enrolledAt: z.date(),
});

// Session schemas
export const sessionSchema = z.object({
  id: z.string().uuid(),
  cohortId: z.string().uuid(),
  programId: z.string().uuid(),
  title: z.string(),
  description: z.string().optional(),
  scheduledAt: z.date(),
  duration: z.number(),
  zoomMeetingId: z.string().optional(),
  zoomJoinUrl: z.string().optional(),
  zoomStartUrl: z.string().optional(),
  zoomPassword: z.string().optional(),
  isCompleted: z.boolean(),
});

export const recordingSchema = z.object({
  id: z.string().uuid(),
  sessionId: z.string().uuid(),
  title: z.string(),
  description: z.string().optional(),
  recordingUrl: z.string().optional(),
  duration: z.number().optional(),
  isPublished: z.boolean(),
  publishedAt: z.date().optional(),
});

// Product schemas
export const productSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  type: z.enum(['book', 'course', 'live-program']),
  description: z.string().optional(),
  longDescription: z.string().optional(),
  image: z.string().optional(),
  price: z.string(),
  stripePriceId: z.string().optional(),
  stripeProductId: z.string().optional(),
  isActive: z.boolean(),
  isFeatured: z.boolean(),
  cohortStartDate: z.date().optional(),
  cohortCapacity: z.number().optional(),
  spotsRemaining: z.number().optional(),
});

// Order schemas
export const orderSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  stripeSessionId: z.string().optional(),
  stripePaymentIntentId: z.string().optional(),
  status: z.enum(['pending', 'completed', 'failed', 'refunded']),
  total: z.string(),
  currency: z.string(),
  customerEmail: z.string().optional(),
  completedAt: z.date().optional(),
});

// VIP Application schemas
export const vipApplicationSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  goals: z.string(),
  situation: z.string(),
  budget: z.string().optional(),
  status: z.enum(['pending', 'approved', 'denied']),
  adminNotes: z.string().optional(),
  appliedAt: z.date(),
  reviewedAt: z.date().optional(),
});

// Community schemas
export const communityPostSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  cohortId: z.string().uuid().optional(),
  title: z.string(),
  content: z.string(),
  isPinned: z.boolean(),
  isLocked: z.boolean(),
  viewCount: z.number(),
  likeCount: z.number(),
  commentCount: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const communityCommentSchema = z.object({
  id: z.string().uuid(),
  postId: z.string().uuid(),
  userId: z.string().uuid(),
  content: z.string(),
  parentId: z.string().uuid().optional(),
  likeCount: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Notification schema
export const notificationSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  type: z.string(),
  title: z.string(),
  message: z.string().optional(),
  link: z.string().optional(),
  isRead: z.boolean(),
  createdAt: z.date(),
});

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// JWT Payload
export interface JwtPayload {
  userId: string;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
}

// Email types
export type EmailType = 
  | 'welcome'
  | 'verification'
  | 'password_reset'
  | 'payment_confirmation'
  | 'vip_application_received'
  | 'vip_accepted'
  | 'session_reminder'
  | 'recording_available'
  | 'missed_session'
  | 'enrollment_confirmation'
  | 'program_completed';

// Stripe types
export interface StripeCheckoutItem {
  name: string;
  description?: string;
  price: string;
  quantity: number;
  images?: string[];
}

// Zoom types
export interface ZoomMeeting {
  id: string;
  topic: string;
  start_time: string;
  duration: number;
  join_url: string;
  start_url: string;
  password: string;
}

// Role types
export type UserRole = 'customer' | 'vip' | 'cohost' | 'admin';

// Type exports
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type Program = z.infer<typeof programSchema>;
export type ProgramTier = z.infer<typeof programTierSchema>;
export type Cohort = z.infer<typeof cohortSchema>;
export type Enrollment = z.infer<typeof enrollmentSchema>;
export type Session = z.infer<typeof sessionSchema>;
export type Recording = z.infer<typeof recordingSchema>;
export type Product = z.infer<typeof productSchema>;
export type Order = z.infer<typeof orderSchema>;
export type VipApplication = z.infer<typeof vipApplicationSchema>;
export type CommunityPost = z.infer<typeof communityPostSchema>;
export type CommunityComment = z.infer<typeof communityCommentSchema>;
export type Notification = z.infer<typeof notificationSchema>;
