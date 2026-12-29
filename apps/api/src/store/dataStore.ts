// In-memory data store - works without PostgreSQL!
// Data resets when server restarts

import { v4 as uuidv4 } from 'uuid';

// Types
export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
  isEmailVerified: boolean;
  stripeCustomerId?: string;
  avatar?: string;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Program {
  id: string;
  name: string;
  slug: string;
  description?: string;
  longDescription?: string;
  image?: string;
  isActive: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProgramTier {
  id: string;
  programId: string;
  name: string;
  description?: string;
  duration: number;
  sessions: number;
  price: string;
  stripePriceId?: string;
  isPopular: boolean;
  features: string[];
  displayOrder: number;
}

export interface Cohort {
  id: string;
  programId: string;
  tierId: string;
  name: string;
  startDate: Date;
  endDate: Date;
  capacity: number;
  enrolledCount: number;
  isActive: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  type: 'book' | 'course' | 'live-program';
  description?: string;
  longDescription?: string;
  image?: string;
  price: string;
  isActive: boolean;
  isFeatured: boolean;
  content?: any;
  cohortStartDate?: Date;
  cohortCapacity?: number;
  spotsRemaining?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  id: string;
  cohortId: string;
  programId: string;
  title: string;
  description?: string;
  scheduledAt: Date;
  duration: number;
  zoomMeetingId?: string;
  zoomJoinUrl?: string;
  zoomStartUrl?: string;
  zoomPassword?: string;
  isCompleted: boolean;
}

export interface Enrollment {
  id: string;
  userId: string;
  cohortId: string;
  programId: string;
  tierId: string;
  status: string;
  amountPaid?: string;
  enrolledAt: Date;
}

// Data Stores
export const users = new Map<string, User>();
export const programs = new Map<string, Program>();
export const programTiers = new Map<string, ProgramTier>();
export const cohorts = new Map<string, Cohort>();
export const products = new Map<string, Product>();
export const sessions = new Map<string, Session>();
export const enrollments = new Map<string, Enrollment>();

// Helper functions
export function generateId(): string {
  return uuidv4();
}

// Initialize with sample data
export function initializeSampleData() {
  // Sample Programs
  const healthProgram: Program = {
    id: generateId(),
    name: 'Health Mastery',
    slug: 'health-mastery',
    description: 'Transform your health with personalized coaching',
    longDescription: 'Our comprehensive Health Mastery program helps you achieve optimal health through personalized nutrition, exercise, and lifestyle coaching.',
    image: '/images/health-mastery.jpg',
    isActive: true,
    displayOrder: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  programs.set(healthProgram.id, healthProgram);

  const wealthProgram: Program = {
    id: generateId(),
    name: 'Wealth Mastery',
    slug: 'wealth-mastery',
    description: 'Build lasting wealth and financial freedom',
    longDescription: 'Master the art of wealth building with proven strategies for investing, business growth, and financial management.',
    image: '/images/wealth-mastery.jpg',
    isActive: true,
    displayOrder: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  programs.set(wealthProgram.id, wealthProgram);

  const relationshipProgram: Program = {
    id: generateId(),
    name: 'Relationship Mastery',
    slug: 'relationship-mastery',
    description: 'Transform your relationships and connections',
    longDescription: 'Develop deep, meaningful relationships with our expert coaching on communication, emotional intelligence, and connection.',
    image: '/images/relationship-mastery.jpg',
    isActive: true,
    displayOrder: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  programs.set(relationshipProgram.id, relationshipProgram);

  const spiritualProgram: Program = {
    id: generateId(),
    name: 'Spiritual Growth',
    slug: 'spiritual-growth',
    description: 'Awaken your inner peace, mindfulness, and higher purpose',
    longDescription: 'Our Spiritual Growth program guides you to cultivate mindfulness, inner peace, and soulful alignment in your daily life.',
    image: '/images/spiritual-growth.jpg',
    isActive: true,
    displayOrder: 4,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  programs.set(spiritualProgram.id, spiritualProgram);

  // Program Tiers
  const basicTier: ProgramTier = {
    id: generateId(),
    programId: healthProgram.id,
    name: 'Basic',
    description: 'Perfect for getting started',
    duration: 3,
    sessions: 4,
    price: '997',
    isPopular: false,
    features: ['4 coaching sessions', 'Email support', 'Access to community'],
    displayOrder: 1,
  };
  programTiers.set(basicTier.id, basicTier);

  const proTier: ProgramTier = {
    id: generateId(),
    programId: healthProgram.id,
    name: 'Professional',
    description: 'Most popular choice',
    duration: 6,
    sessions: 12,
    price: '1997',
    isPopular: true,
    features: ['12 coaching sessions', 'Priority support', 'Access to community', 'Monthly group calls'],
    displayOrder: 2,
  };
  programTiers.set(proTier.id, proTier);

  const vipTier: ProgramTier = {
    id: generateId(),
    programId: healthProgram.id,
    name: 'VIP',
    description: 'Ultimate transformation',
    duration: 12,
    sessions: 24,
    price: '4997',
    isPopular: false,
    features: ['24 coaching sessions', '24/7 support', 'Access to community', 'Unlimited group calls', 'Personalized plan'],
    displayOrder: 3,
  };
  programTiers.set(vipTier.id, vipTier);

  // Sample Products (Books)
  const book1: Product = {
    id: generateId(),
    name: 'Transform Your Life',
    slug: 'transform-your-life',
    type: 'book',
    description: 'A comprehensive guide to personal transformation',
    longDescription: 'This bestselling book provides a step-by-step blueprint for transforming every aspect of your life.',
    image: '/images/transform-your-life.jpg',
    price: '29.99',
    isActive: true,
    isFeatured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  products.set(book1.id, book1);

  const book2: Product = {
    id: generateId(),
    name: 'Health & Wellness Guide',
    slug: 'health-wellness-guide',
    type: 'book',
    description: 'Your complete guide to optimal health',
    longDescription: 'Learn the secrets to living a healthy, vibrant life with this comprehensive wellness guide.',
    image: '/images/health-guide.jpg',
    price: '24.99',
    isActive: true,
    isFeatured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  products.set(book2.id, book2);

  const course1: Product = {
    id: generateId(),
    name: 'Masterclass in Life Coaching',
    slug: 'masterclass-life-coaching',
    type: 'course',
    description: 'Become a certified life coach',
    longDescription: 'Our comprehensive masterclass teaches you everything you need to know to become a successful life coach.',
    image: '/images/masterclass.jpg',
    price: '499.99',
    isActive: true,
    isFeatured: true,
    content: {
      modules: [
        { title: 'Introduction to Life Coaching', duration: 60 },
        { title: 'Communication Skills', duration: 90 },
        { title: 'Goal Setting & Achievement', duration: 75 },
        { title: 'Building Your Practice', duration: 120 },
      ]
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  products.set(course1.id, course1);

  const liveProgram: Product = {
    id: generateId(),
    name: 'VIP Coaching Program',
    slug: 'vip-coaching',
    type: 'live-program',
    description: '1-on-1 VIP coaching experience',
    longDescription: 'Our premium VIP coaching program provides personalized guidance for your unique transformation journey.',
    image: '/images/vip-coaching.jpg',
    price: '9999',
    isActive: true,
    isFeatured: true,
    cohortStartDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    cohortCapacity: 10,
    spotsRemaining: 5,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  products.set(liveProgram.id, liveProgram);

  console.log('✅ Sample data initialized successfully!');
}

// Initialize on module load
initializeSampleData();
