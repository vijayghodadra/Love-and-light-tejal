import { pgTable, text, timestamp, boolean, integer, decimal, varchar, uuid, jsonb } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Users table
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  firstName: varchar('first_name', { length: 100 }),
  lastName: varchar('last_name', { length: 100 }),
  isEmailVerified: boolean('is_email_verified').default(false),
  role: varchar('role', { length: 20 }).default('customer'),
  stripeCustomerId: varchar('stripe_customer_id', { length: 255 }),
  avatar: text('avatar'),
  bio: text('bio'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Roles table
export const roles = pgTable('roles', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 50 }).notNull().unique(),
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow(),
});

// User roles junction table
export const userRoles = pgTable('user_roles', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  roleId: uuid('role_id').references(() => roles.id).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Email verification tokens
export const emailVerificationTokens = pgTable('email_verification_tokens', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  token: varchar('token', { length: 255 }).notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Password reset tokens
export const passwordResetTokens = pgTable('password_reset_tokens', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  token: varchar('token', { length: 255 }).notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Refresh tokens
export const refreshTokens = pgTable('refresh_tokens', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  token: varchar('token', { length: 255 }).notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Programs table
export const programs = pgTable('programs', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description'),
  longDescription: text('long_description'),
  image: text('image'),
  isActive: boolean('is_active').default(true),
  displayOrder: integer('display_order').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Program tiers
export const programTiers = pgTable('program_tiers', {
  id: uuid('id').primaryKey().defaultRandom(),
  programId: uuid('program_id').references(() => programs.id).notNull(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  duration: integer('duration').notNull(), // in months
  sessions: integer('sessions').notNull(),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  stripePriceId: varchar('stripe_price_id', { length: 255 }),
  isPopular: boolean('is_popular').default(false),
  features: jsonb('features'), // array of features
  displayOrder: integer('display_order').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

// Cohorts
export const cohorts = pgTable('cohorts', {
  id: uuid('id').primaryKey().defaultRandom(),
  programId: uuid('program_id').references(() => programs.id).notNull(),
  tierId: uuid('tier_id').references(() => programTiers.id).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  startDate: timestamp('start_date').notNull(),
  endDate: timestamp('end_date').notNull(),
  capacity: integer('capacity').notNull(),
  enrolledCount: integer('enrolled_count').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Enrollments
export const enrollments = pgTable('enrollments', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  cohortId: uuid('cohort_id').references(() => cohorts.id).notNull(),
  programId: uuid('program_id').references(() => programs.id).notNull(),
  tierId: uuid('tier_id').references(() => programTiers.id).notNull(),
  status: varchar('status', { length: 50 }).default('active'), // active, completed, cancelled, refunded
  stripePaymentIntentId: varchar('stripe_payment_intent_id', { length: 255 }),
  amountPaid: decimal('amount_paid', { precision: 10, scale: 2 }),
  enrolledAt: timestamp('enrolled_at').defaultNow(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Sessions
export const sessions = pgTable('sessions', {
  id: uuid('id').primaryKey().defaultRandom(),
  cohortId: uuid('cohort_id').references(() => cohorts.id).notNull(),
  programId: uuid('program_id').references(() => programs.id).notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  scheduledAt: timestamp('scheduled_at').notNull(),
  duration: integer('duration').default(60), // in minutes
  zoomMeetingId: varchar('zoom_meeting_id', { length: 255 }),
  zoomJoinUrl: text('zoom_join_url'),
  zoomStartUrl: text('zoom_start_url'),
  zoomPassword: varchar('zoom_password', { length: 100 }),
  isCompleted: boolean('is_completed').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Attendance
export const attendance = pgTable('attendance', {
  id: uuid('id').primaryKey().defaultRandom(),
  sessionId: uuid('session_id').references(() => sessions.id).notNull(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  status: varchar('status', { length: 50 }).default('registered'), // registered, attended, missed
  joinedAt: timestamp('joined_at'),
  leftAt: timestamp('left_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Recordings
export const recordings = pgTable('recordings', {
  id: uuid('id').primaryKey().defaultRandom(),
  sessionId: uuid('session_id').references(() => sessions.id).notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  recordingUrl: text('recording_url'),
  duration: integer('duration'), // in seconds
  isPublished: boolean('is_published').default(false),
  publishedAt: timestamp('published_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Products
export const products = pgTable('products', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  type: varchar('type', { length: 50 }).notNull(), // book, course, live-program
  description: text('description'),
  longDescription: text('long_description'),
  image: text('image'),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  stripePriceId: varchar('stripe_price_id', { length: 255 }),
  stripeProductId: varchar('stripe_product_id', { length: 255 }),
  isActive: boolean('is_active').default(true),
  isFeatured: boolean('is_featured').default(false),
  content: jsonb('content'), // for courses and live programs
  cohortStartDate: timestamp('cohort_start_date'),
  cohortCapacity: integer('cohort_capacity'),
  spotsRemaining: integer('spots_remaining'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Orders
export const orders = pgTable('orders', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  stripeSessionId: varchar('stripe_session_id', { length: 255 }).unique(),
  stripePaymentIntentId: varchar('stripe_payment_intent_id', { length: 255 }),
  status: varchar('status', { length: 50 }).default('pending'), // pending, completed, failed, refunded
  total: decimal('total', { precision: 10, scale: 2 }).notNull(),
  currency: varchar('currency', { length: 3 }).default('gbp'),
  customerEmail: varchar('customer_email', { length: 255 }),
  metadata: jsonb('metadata'),
  completedAt: timestamp('completed_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Order items
export const orderItems = pgTable('order_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  orderId: uuid('order_id').references(() => orders.id).notNull(),
  productId: uuid('product_id').references(() => products.id),
  enrollmentId: uuid('enrollment_id').references(() => enrollments.id),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  quantity: integer('quantity').default(1),
  createdAt: timestamp('created_at').defaultNow(),
});

// VIP Applications
export const vipApplications = pgTable('vip_applications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  goals: text('goals').notNull(),
  situation: text('situation').notNull(),
  budget: varchar('budget', { length: 100 }),
  status: varchar('status', { length: 50 }).default('pending'), // pending, approved, denied
  adminNotes: text('admin_notes'),
  appliedAt: timestamp('applied_at').defaultNow(),
  reviewedAt: timestamp('reviewed_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Community posts
export const communityPosts = pgTable('community_posts', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  cohortId: uuid('cohort_id').references(() => cohorts.id),
  title: varchar('title', { length: 255 }).notNull(),
  content: text('content').notNull(),
  isPinned: boolean('is_pinned').default(false),
  isLocked: boolean('is_locked').default(false),
  viewCount: integer('view_count').default(0),
  likeCount: integer('like_count').default(0),
  commentCount: integer('comment_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Community comments
export const communityComments = pgTable('community_comments', {
  id: uuid('id').primaryKey().defaultRandom(),
  postId: uuid('post_id').references(() => communityPosts.id).notNull(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  content: text('content').notNull(),
  parentId: uuid('parent_id').references(() => communityComments.id),
  likeCount: integer('like_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Post likes
export const postLikes = pgTable('post_likes', {
  id: uuid('id').primaryKey().defaultRandom(),
  postId: uuid('post_id').references(() => communityPosts.id).notNull(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Comment likes
export const commentLikes = pgTable('comment_likes', {
  id: uuid('id').primaryKey().defaultRandom(),
  commentId: uuid('comment_id').references(() => communityComments.id).notNull(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Notifications
export const notifications = pgTable('notifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  type: varchar('type', { length: 100 }).notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  message: text('message'),
  link: text('link'),
  isRead: boolean('is_read').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// Email logs
export const emailLogs = pgTable('email_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id),
  type: varchar('type', { length: 100 }).notNull(),
  subject: varchar('subject', { length: 255 }).notNull(),
  to: varchar('to', { length: 255 }).notNull(),
  status: varchar('status', { length: 50 }).default('sent'), // sent, failed
  error: text('error'),
  sentAt: timestamp('sent_at').defaultNow(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  enrollments: many(enrollments),
  sessions: many(attendance),
  communityPosts: many(communityPosts),
  communityComments: many(communityComments),
  notifications: many(notifications),
  vipApplications: many(vipApplications),
  orders: many(orders),
}));

export const programsRelations = relations(programs, ({ many }) => ({
  tiers: many(programTiers),
  cohorts: many(cohorts),
  sessions: many(sessions),
  enrollments: many(enrollments),
}));

export const programTiersRelations = relations(programTiers, ({ one, many }) => ({
  program: one(programs, {
    fields: [programTiers.programId],
    references: [programs.id],
  }),
  cohorts: many(cohorts),
  enrollments: many(enrollments),
}));

export const cohortsRelations = relations(cohorts, ({ one, many }) => ({
  program: one(programs, {
    fields: [cohorts.programId],
    references: [programs.id],
  }),
  tier: one(programTiers, {
    fields: [cohorts.tierId],
    references: [programTiers.id],
  }),
  enrollments: many(enrollments),
  sessions: many(sessions),
  communityPosts: many(communityPosts),
}));

export const enrollmentsRelations = relations(enrollments, ({ one }) => ({
  user: one(users, {
    fields: [enrollments.userId],
    references: [users.id],
  }),
  cohort: one(cohorts, {
    fields: [enrollments.cohortId],
    references: [cohorts.id],
  }),
  program: one(programs, {
    fields: [enrollments.programId],
    references: [programs.id],
  }),
  tier: one(programTiers, {
    fields: [enrollments.tierId],
    references: [programTiers.id],
  }),
}));

export const sessionsRelations = relations(sessions, ({ one, many }) => ({
  cohort: one(cohorts, {
    fields: [sessions.cohortId],
    references: [cohorts.id],
  }),
  program: one(programs, {
    fields: [sessions.programId],
    references: [programs.id],
  }),
  attendance: many(attendance),
  recordings: many(recordings),
}));

export const attendanceRelations = relations(attendance, ({ one }) => ({
  session: one(sessions, {
    fields: [attendance.sessionId],
    references: [sessions.id],
  }),
  user: one(users, {
    fields: [attendance.userId],
    references: [users.id],
  }),
}));

export const recordingsRelations = relations(recordings, ({ one }) => ({
  session: one(sessions, {
    fields: [recordings.sessionId],
    references: [sessions.id],
  }),
}));

export const productsRelations = relations(products, ({ many }) => ({
  orderItems: many(orderItems),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  user: one(users, {
    fields: [orders.userId],
    references: [users.id],
  }),
  items: many(orderItems),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
  product: one(products, {
    fields: [orderItems.productId],
    references: [products.id],
  }),
  enrollment: one(enrollments, {
    fields: [orderItems.enrollmentId],
    references: [enrollments.id],
  }),
}));

export const communityPostsRelations = relations(communityPosts, ({ one, many }) => ({
  user: one(users, {
    fields: [communityPosts.userId],
    references: [users.id],
  }),
  cohort: one(cohorts, {
    fields: [communityPosts.cohortId],
    references: [cohorts.id],
  }),
  comments: many(communityComments),
  likes: many(postLikes),
}));

export const communityCommentsRelations = relations(communityComments, ({ one, many }) => ({
  post: one(communityPosts, {
    fields: [communityComments.postId],
    references: [communityPosts.id],
  }),
  user: one(users, {
    fields: [communityComments.userId],
    references: [users.id],
  }),
  parent: one(communityComments, {
    fields: [communityComments.parentId],
    references: [communityComments.id],
  }),
  replies: many(communityComments),
  likes: many(commentLikes),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
  }),
}));
