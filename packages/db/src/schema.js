"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationsRelations = exports.communityCommentsRelations = exports.communityPostsRelations = exports.orderItemsRelations = exports.ordersRelations = exports.productsRelations = exports.recordingsRelations = exports.attendanceRelations = exports.sessionsRelations = exports.enrollmentsRelations = exports.cohortsRelations = exports.programTiersRelations = exports.programsRelations = exports.usersRelations = exports.emailLogs = exports.notifications = exports.commentLikes = exports.postLikes = exports.communityComments = exports.communityPosts = exports.vipApplications = exports.orderItems = exports.orders = exports.products = exports.recordings = exports.attendance = exports.sessions = exports.enrollments = exports.cohorts = exports.programTiers = exports.programs = exports.refreshTokens = exports.passwordResetTokens = exports.emailVerificationTokens = exports.userRoles = exports.roles = exports.users = void 0;
const pg_core_1 = require("drizzle-orm/pg-core");
const drizzle_orm_1 = require("drizzle-orm");
// Users table
exports.users = (0, pg_core_1.pgTable)('users', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    email: (0, pg_core_1.varchar)('email', { length: 255 }).notNull().unique(),
    password: (0, pg_core_1.varchar)('password', { length: 255 }).notNull(),
    firstName: (0, pg_core_1.varchar)('first_name', { length: 100 }),
    lastName: (0, pg_core_1.varchar)('last_name', { length: 100 }),
    isEmailVerified: (0, pg_core_1.boolean)('is_email_verified').default(false),
    role: (0, pg_core_1.varchar)('role', { length: 20 }).default('customer'),
    stripeCustomerId: (0, pg_core_1.varchar)('stripe_customer_id', { length: 255 }),
    avatar: (0, pg_core_1.text)('avatar'),
    bio: (0, pg_core_1.text)('bio'),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
// Roles table
exports.roles = (0, pg_core_1.pgTable)('roles', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    name: (0, pg_core_1.varchar)('name', { length: 50 }).notNull().unique(),
    description: (0, pg_core_1.text)('description'),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// User roles junction table
exports.userRoles = (0, pg_core_1.pgTable)('user_roles', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    roleId: (0, pg_core_1.uuid)('role_id').references(() => exports.roles.id).notNull(),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// Email verification tokens
exports.emailVerificationTokens = (0, pg_core_1.pgTable)('email_verification_tokens', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    token: (0, pg_core_1.varchar)('token', { length: 255 }).notNull().unique(),
    expiresAt: (0, pg_core_1.timestamp)('expires_at').notNull(),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// Password reset tokens
exports.passwordResetTokens = (0, pg_core_1.pgTable)('password_reset_tokens', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    token: (0, pg_core_1.varchar)('token', { length: 255 }).notNull().unique(),
    expiresAt: (0, pg_core_1.timestamp)('expires_at').notNull(),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// Refresh tokens
exports.refreshTokens = (0, pg_core_1.pgTable)('refresh_tokens', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    token: (0, pg_core_1.varchar)('token', { length: 255 }).notNull().unique(),
    expiresAt: (0, pg_core_1.timestamp)('expires_at').notNull(),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// Programs table
exports.programs = (0, pg_core_1.pgTable)('programs', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    name: (0, pg_core_1.varchar)('name', { length: 255 }).notNull(),
    slug: (0, pg_core_1.varchar)('slug', { length: 255 }).notNull().unique(),
    description: (0, pg_core_1.text)('description'),
    longDescription: (0, pg_core_1.text)('long_description'),
    image: (0, pg_core_1.text)('image'),
    isActive: (0, pg_core_1.boolean)('is_active').default(true),
    displayOrder: (0, pg_core_1.integer)('display_order').default(0),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
// Program tiers
exports.programTiers = (0, pg_core_1.pgTable)('program_tiers', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    programId: (0, pg_core_1.uuid)('program_id').references(() => exports.programs.id).notNull(),
    name: (0, pg_core_1.varchar)('name', { length: 100 }).notNull(),
    description: (0, pg_core_1.text)('description'),
    duration: (0, pg_core_1.integer)('duration').notNull(), // in months
    sessions: (0, pg_core_1.integer)('sessions').notNull(),
    price: (0, pg_core_1.decimal)('price', { precision: 10, scale: 2 }).notNull(),
    stripePriceId: (0, pg_core_1.varchar)('stripe_price_id', { length: 255 }),
    isPopular: (0, pg_core_1.boolean)('is_popular').default(false),
    features: (0, pg_core_1.jsonb)('features'), // array of features
    displayOrder: (0, pg_core_1.integer)('display_order').default(0),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// Cohorts
exports.cohorts = (0, pg_core_1.pgTable)('cohorts', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    programId: (0, pg_core_1.uuid)('program_id').references(() => exports.programs.id).notNull(),
    tierId: (0, pg_core_1.uuid)('tier_id').references(() => exports.programTiers.id).notNull(),
    name: (0, pg_core_1.varchar)('name', { length: 255 }).notNull(),
    startDate: (0, pg_core_1.timestamp)('start_date').notNull(),
    endDate: (0, pg_core_1.timestamp)('end_date').notNull(),
    capacity: (0, pg_core_1.integer)('capacity').notNull(),
    enrolledCount: (0, pg_core_1.integer)('enrolled_count').default(0),
    isActive: (0, pg_core_1.boolean)('is_active').default(true),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
// Enrollments
exports.enrollments = (0, pg_core_1.pgTable)('enrollments', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    cohortId: (0, pg_core_1.uuid)('cohort_id').references(() => exports.cohorts.id).notNull(),
    programId: (0, pg_core_1.uuid)('program_id').references(() => exports.programs.id).notNull(),
    tierId: (0, pg_core_1.uuid)('tier_id').references(() => exports.programTiers.id).notNull(),
    status: (0, pg_core_1.varchar)('status', { length: 50 }).default('active'), // active, completed, cancelled, refunded
    stripePaymentIntentId: (0, pg_core_1.varchar)('stripe_payment_intent_id', { length: 255 }),
    amountPaid: (0, pg_core_1.decimal)('amount_paid', { precision: 10, scale: 2 }),
    enrolledAt: (0, pg_core_1.timestamp)('enrolled_at').defaultNow(),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
// Sessions
exports.sessions = (0, pg_core_1.pgTable)('sessions', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    cohortId: (0, pg_core_1.uuid)('cohort_id').references(() => exports.cohorts.id).notNull(),
    programId: (0, pg_core_1.uuid)('program_id').references(() => exports.programs.id).notNull(),
    title: (0, pg_core_1.varchar)('title', { length: 255 }).notNull(),
    description: (0, pg_core_1.text)('description'),
    scheduledAt: (0, pg_core_1.timestamp)('scheduled_at').notNull(),
    duration: (0, pg_core_1.integer)('duration').default(60), // in minutes
    zoomMeetingId: (0, pg_core_1.varchar)('zoom_meeting_id', { length: 255 }),
    zoomJoinUrl: (0, pg_core_1.text)('zoom_join_url'),
    zoomStartUrl: (0, pg_core_1.text)('zoom_start_url'),
    zoomPassword: (0, pg_core_1.varchar)('zoom_password', { length: 100 }),
    isCompleted: (0, pg_core_1.boolean)('is_completed').default(false),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
// Attendance
exports.attendance = (0, pg_core_1.pgTable)('attendance', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    sessionId: (0, pg_core_1.uuid)('session_id').references(() => exports.sessions.id).notNull(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    status: (0, pg_core_1.varchar)('status', { length: 50 }).default('registered'), // registered, attended, missed
    joinedAt: (0, pg_core_1.timestamp)('joined_at'),
    leftAt: (0, pg_core_1.timestamp)('left_at'),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// Recordings
exports.recordings = (0, pg_core_1.pgTable)('recordings', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    sessionId: (0, pg_core_1.uuid)('session_id').references(() => exports.sessions.id).notNull(),
    title: (0, pg_core_1.varchar)('title', { length: 255 }).notNull(),
    description: (0, pg_core_1.text)('description'),
    recordingUrl: (0, pg_core_1.text)('recording_url'),
    duration: (0, pg_core_1.integer)('duration'), // in seconds
    isPublished: (0, pg_core_1.boolean)('is_published').default(false),
    publishedAt: (0, pg_core_1.timestamp)('published_at'),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
// Products
exports.products = (0, pg_core_1.pgTable)('products', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    name: (0, pg_core_1.varchar)('name', { length: 255 }).notNull(),
    slug: (0, pg_core_1.varchar)('slug', { length: 255 }).notNull().unique(),
    type: (0, pg_core_1.varchar)('type', { length: 50 }).notNull(), // book, course, live-program
    description: (0, pg_core_1.text)('description'),
    longDescription: (0, pg_core_1.text)('long_description'),
    image: (0, pg_core_1.text)('image'),
    price: (0, pg_core_1.decimal)('price', { precision: 10, scale: 2 }).notNull(),
    stripePriceId: (0, pg_core_1.varchar)('stripe_price_id', { length: 255 }),
    stripeProductId: (0, pg_core_1.varchar)('stripe_product_id', { length: 255 }),
    isActive: (0, pg_core_1.boolean)('is_active').default(true),
    isFeatured: (0, pg_core_1.boolean)('is_featured').default(false),
    content: (0, pg_core_1.jsonb)('content'), // for courses and live programs
    cohortStartDate: (0, pg_core_1.timestamp)('cohort_start_date'),
    cohortCapacity: (0, pg_core_1.integer)('cohort_capacity'),
    spotsRemaining: (0, pg_core_1.integer)('spots_remaining'),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
// Orders
exports.orders = (0, pg_core_1.pgTable)('orders', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    stripeSessionId: (0, pg_core_1.varchar)('stripe_session_id', { length: 255 }).unique(),
    stripePaymentIntentId: (0, pg_core_1.varchar)('stripe_payment_intent_id', { length: 255 }),
    status: (0, pg_core_1.varchar)('status', { length: 50 }).default('pending'), // pending, completed, failed, refunded
    total: (0, pg_core_1.decimal)('total', { precision: 10, scale: 2 }).notNull(),
    currency: (0, pg_core_1.varchar)('currency', { length: 3 }).default('gbp'),
    customerEmail: (0, pg_core_1.varchar)('customer_email', { length: 255 }),
    metadata: (0, pg_core_1.jsonb)('metadata'),
    completedAt: (0, pg_core_1.timestamp)('completed_at'),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
// Order items
exports.orderItems = (0, pg_core_1.pgTable)('order_items', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    orderId: (0, pg_core_1.uuid)('order_id').references(() => exports.orders.id).notNull(),
    productId: (0, pg_core_1.uuid)('product_id').references(() => exports.products.id),
    enrollmentId: (0, pg_core_1.uuid)('enrollment_id').references(() => exports.enrollments.id),
    name: (0, pg_core_1.varchar)('name', { length: 255 }).notNull(),
    description: (0, pg_core_1.text)('description'),
    price: (0, pg_core_1.decimal)('price', { precision: 10, scale: 2 }).notNull(),
    quantity: (0, pg_core_1.integer)('quantity').default(1),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// VIP Applications
exports.vipApplications = (0, pg_core_1.pgTable)('vip_applications', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    goals: (0, pg_core_1.text)('goals').notNull(),
    situation: (0, pg_core_1.text)('situation').notNull(),
    budget: (0, pg_core_1.varchar)('budget', { length: 100 }),
    status: (0, pg_core_1.varchar)('status', { length: 50 }).default('pending'), // pending, approved, denied
    adminNotes: (0, pg_core_1.text)('admin_notes'),
    appliedAt: (0, pg_core_1.timestamp)('applied_at').defaultNow(),
    reviewedAt: (0, pg_core_1.timestamp)('reviewed_at'),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
// Community posts
exports.communityPosts = (0, pg_core_1.pgTable)('community_posts', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    cohortId: (0, pg_core_1.uuid)('cohort_id').references(() => exports.cohorts.id),
    title: (0, pg_core_1.varchar)('title', { length: 255 }).notNull(),
    content: (0, pg_core_1.text)('content').notNull(),
    isPinned: (0, pg_core_1.boolean)('is_pinned').default(false),
    isLocked: (0, pg_core_1.boolean)('is_locked').default(false),
    viewCount: (0, pg_core_1.integer)('view_count').default(0),
    likeCount: (0, pg_core_1.integer)('like_count').default(0),
    commentCount: (0, pg_core_1.integer)('comment_count').default(0),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
// Community comments
exports.communityComments = (0, pg_core_1.pgTable)('community_comments', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    postId: (0, pg_core_1.uuid)('post_id').references(() => exports.communityPosts.id).notNull(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    content: (0, pg_core_1.text)('content').notNull(),
    parentId: (0, pg_core_1.uuid)('parent_id').references(() => exports.communityComments.id),
    likeCount: (0, pg_core_1.integer)('like_count').default(0),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
// Post likes
exports.postLikes = (0, pg_core_1.pgTable)('post_likes', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    postId: (0, pg_core_1.uuid)('post_id').references(() => exports.communityPosts.id).notNull(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// Comment likes
exports.commentLikes = (0, pg_core_1.pgTable)('comment_likes', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    commentId: (0, pg_core_1.uuid)('comment_id').references(() => exports.communityComments.id).notNull(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// Notifications
exports.notifications = (0, pg_core_1.pgTable)('notifications', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id).notNull(),
    type: (0, pg_core_1.varchar)('type', { length: 100 }).notNull(),
    title: (0, pg_core_1.varchar)('title', { length: 255 }).notNull(),
    message: (0, pg_core_1.text)('message'),
    link: (0, pg_core_1.text)('link'),
    isRead: (0, pg_core_1.boolean)('is_read').default(false),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// Email logs
exports.emailLogs = (0, pg_core_1.pgTable)('email_logs', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)('user_id').references(() => exports.users.id),
    type: (0, pg_core_1.varchar)('type', { length: 100 }).notNull(),
    subject: (0, pg_core_1.varchar)('subject', { length: 255 }).notNull(),
    to: (0, pg_core_1.varchar)('to', { length: 255 }).notNull(),
    status: (0, pg_core_1.varchar)('status', { length: 50 }).default('sent'), // sent, failed
    error: (0, pg_core_1.text)('error'),
    sentAt: (0, pg_core_1.timestamp)('sent_at').defaultNow(),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
});
// Relations
exports.usersRelations = (0, drizzle_orm_1.relations)(exports.users, ({ many }) => ({
    enrollments: many(exports.enrollments),
    sessions: many(exports.attendance),
    communityPosts: many(exports.communityPosts),
    communityComments: many(exports.communityComments),
    notifications: many(exports.notifications),
    vipApplications: many(exports.vipApplications),
    orders: many(exports.orders),
}));
exports.programsRelations = (0, drizzle_orm_1.relations)(exports.programs, ({ many }) => ({
    tiers: many(exports.programTiers),
    cohorts: many(exports.cohorts),
    sessions: many(exports.sessions),
    enrollments: many(exports.enrollments),
}));
exports.programTiersRelations = (0, drizzle_orm_1.relations)(exports.programTiers, ({ one, many }) => ({
    program: one(exports.programs, {
        fields: [exports.programTiers.programId],
        references: [exports.programs.id],
    }),
    cohorts: many(exports.cohorts),
    enrollments: many(exports.enrollments),
}));
exports.cohortsRelations = (0, drizzle_orm_1.relations)(exports.cohorts, ({ one, many }) => ({
    program: one(exports.programs, {
        fields: [exports.cohorts.programId],
        references: [exports.programs.id],
    }),
    tier: one(exports.programTiers, {
        fields: [exports.cohorts.tierId],
        references: [exports.programTiers.id],
    }),
    enrollments: many(exports.enrollments),
    sessions: many(exports.sessions),
    communityPosts: many(exports.communityPosts),
}));
exports.enrollmentsRelations = (0, drizzle_orm_1.relations)(exports.enrollments, ({ one }) => ({
    user: one(exports.users, {
        fields: [exports.enrollments.userId],
        references: [exports.users.id],
    }),
    cohort: one(exports.cohorts, {
        fields: [exports.enrollments.cohortId],
        references: [exports.cohorts.id],
    }),
    program: one(exports.programs, {
        fields: [exports.enrollments.programId],
        references: [exports.programs.id],
    }),
    tier: one(exports.programTiers, {
        fields: [exports.enrollments.tierId],
        references: [exports.programTiers.id],
    }),
}));
exports.sessionsRelations = (0, drizzle_orm_1.relations)(exports.sessions, ({ one, many }) => ({
    cohort: one(exports.cohorts, {
        fields: [exports.sessions.cohortId],
        references: [exports.cohorts.id],
    }),
    program: one(exports.programs, {
        fields: [exports.sessions.programId],
        references: [exports.programs.id],
    }),
    attendance: many(exports.attendance),
    recordings: many(exports.recordings),
}));
exports.attendanceRelations = (0, drizzle_orm_1.relations)(exports.attendance, ({ one }) => ({
    session: one(exports.sessions, {
        fields: [exports.attendance.sessionId],
        references: [exports.sessions.id],
    }),
    user: one(exports.users, {
        fields: [exports.attendance.userId],
        references: [exports.users.id],
    }),
}));
exports.recordingsRelations = (0, drizzle_orm_1.relations)(exports.recordings, ({ one }) => ({
    session: one(exports.sessions, {
        fields: [exports.recordings.sessionId],
        references: [exports.sessions.id],
    }),
}));
exports.productsRelations = (0, drizzle_orm_1.relations)(exports.products, ({ many }) => ({
    orderItems: many(exports.orderItems),
}));
exports.ordersRelations = (0, drizzle_orm_1.relations)(exports.orders, ({ one, many }) => ({
    user: one(exports.users, {
        fields: [exports.orders.userId],
        references: [exports.users.id],
    }),
    items: many(exports.orderItems),
}));
exports.orderItemsRelations = (0, drizzle_orm_1.relations)(exports.orderItems, ({ one }) => ({
    order: one(exports.orders, {
        fields: [exports.orderItems.orderId],
        references: [exports.orders.id],
    }),
    product: one(exports.products, {
        fields: [exports.orderItems.productId],
        references: [exports.products.id],
    }),
    enrollment: one(exports.enrollments, {
        fields: [exports.orderItems.enrollmentId],
        references: [exports.enrollments.id],
    }),
}));
exports.communityPostsRelations = (0, drizzle_orm_1.relations)(exports.communityPosts, ({ one, many }) => ({
    user: one(exports.users, {
        fields: [exports.communityPosts.userId],
        references: [exports.users.id],
    }),
    cohort: one(exports.cohorts, {
        fields: [exports.communityPosts.cohortId],
        references: [exports.cohorts.id],
    }),
    comments: many(exports.communityComments),
    likes: many(exports.postLikes),
}));
exports.communityCommentsRelations = (0, drizzle_orm_1.relations)(exports.communityComments, ({ one, many }) => ({
    post: one(exports.communityPosts, {
        fields: [exports.communityComments.postId],
        references: [exports.communityPosts.id],
    }),
    user: one(exports.users, {
        fields: [exports.communityComments.userId],
        references: [exports.users.id],
    }),
    parent: one(exports.communityComments, {
        fields: [exports.communityComments.parentId],
        references: [exports.communityComments.id],
    }),
    replies: many(exports.communityComments),
    likes: many(exports.commentLikes),
}));
exports.notificationsRelations = (0, drizzle_orm_1.relations)(exports.notifications, ({ one }) => ({
    user: one(exports.users, {
        fields: [exports.notifications.userId],
        references: [exports.users.id],
    }),
}));
//# sourceMappingURL=schema.js.map