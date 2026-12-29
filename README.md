# Premium Coaching Platform

A full-stack premium group coaching and digital products platform built with Next.js, Express.js, PostgreSQL, and Stripe.

## Tech Stack

### Frontend
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- PostgreSQL
- Drizzle ORM

### Integrations
- Stripe (Payments - GBP)
- Zoom API (Video Sessions)
- Nodemailer (Email)

## Project Structure

```
/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # Express.js backend
├── packages/
│   ├── db/           # Database schema & migrations
│   └── shared/       # Shared types & utilities
├── package.json      # Root package.json (workspaces)
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Stripe Account
- Zoom Account (for video sessions)

### Installation

1. Clone the repository:
```
bash
git clone <repository-url>
cd premium-coaching-platform
```

2. Install dependencies:
```
bash
npm install
```

3. Set up environment variables:

Create `.env` files in both `apps/web/` and `apps/api/` directories:

**apps/api/.env:**
```
env
PORT=4000
NODE_ENV=development
DATABASE_URL=postgresql://postgres:password@localhost:5432/premium_coaching
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-password
SMTP_FROM=noreply@premiumcoaching.co.uk
ZOOM_ACCOUNT_ID=your-zoom-account-id
ZOOM_CLIENT_ID=your-zoom-client-id
ZOOM_CLIENT_SECRET=your-zoom-client-secret
FRONTEND_URL=http://localhost:3000
COOKIE_SECRET=your-cookie-secret
```

**apps/web/.env.local:**
```
env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
```

4. Set up the database:

```bash
# Generate database migrations
npm run db:generate

# Push schema to database
npm run db:push

# Seed with initial data (optional)
npm run db:seed
```

5. Start the development servers:

```
bash
# Start both frontend and backend
npm run dev

# Or start individually:
npm run dev:web   # Next.js on http://localhost:3000
npm run dev:api   # Express on http://localhost:4000
```

## Features

### User Features
- Email authentication with verification
- JWT-based authentication with refresh tokens
- Browse and enroll in coaching programs
- Tiered pricing (Basic, Transformation, Mastery)
- Purchase digital products (books, courses, live programs)
- Access session recordings
- Community forum for cohort members
- VIP coaching applications

### Admin Features
- Manage programs and tiers
- Create and manage cohorts
- Schedule sessions with Zoom integration
- Upload session recordings
- Review VIP applications
- View orders and payments
- Community moderation

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/verify-email` - Verify email
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `POST /api/auth/refresh-token` - Refresh access token

### Programs
- `GET /api/programs` - List all programs
- `GET /api/programs/:slug` - Get program details

### Cohorts
- `GET /api/cohorts` - List all cohorts
- `GET /api/cohorts/:id` - Get cohort details
- `GET /api/cohorts/program/:programId/upcoming` - Get upcoming cohorts

### Checkout
- `POST /api/checkout/create-session` - Create Stripe checkout
- `GET /api/checkout/orders` - Get user's orders

### Sessions
- `GET /api/sessions/my-sessions` - Get user's sessions

### Community
- `GET /api/community/posts` - Get community posts
- `POST /api/community/posts` - Create post
- `POST /api/community/comments` - Create comment

### Products
- `GET /api/products` - List products
- `GET /api/products/featured` - Featured products
- `GET /api/products/:slug` - Product details

### VIP
- `POST /api/vip/apply` - Apply for VIP coaching

## Stripe Integration

The platform uses Stripe Checkout for payments:
- One-time payments for programs and products
- Webhook handling for payment confirmation
- Customer ID storage for repeat purchases

## Zoom Integration

Automatic Zoom meeting creation:
- Create meetings when scheduling sessions
- Generate join/start links
- Support for cloud recordings

## Email Templates

- Welcome email
- Email verification
- Password reset
- Payment confirmation
- VIP application received/accepted
- Session reminders
- Recording available

## Design System

### Colors
- Primary Purple: `#4B3F6B`
- Gold Accent: `#D4AF37`
- Lavender: `#B8A9C9`
- Pearl Background: `#FAF9F6`

### Typography
- Headings: Playfair Display
- Body: Open Sans

## License

MIT License
