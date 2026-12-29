// In-memory data store for Next.js API routes
// This provides sample data for programs and products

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

// In-memory stores
const programs = new Map<string, Program>();
const programTiers = new Map<string, ProgramTier>();
const products = new Map<string, Product>();

// Initialize with sample data
function initializeData() {
  // Health Mastery Program
  const healthProgram: Program = {
    id: 'health-mastery',
    name: 'Health Mastery',
    slug: 'health-mastery',
    description: 'Transform your health with personalized coaching',
    longDescription: 'Our comprehensive Health Mastery program helps you achieve optimal health through personalized nutrition, exercise, and lifestyle coaching. Led by expert coaches, you will receive tailored guidance to transform your health completely.',
    image: '/images/health-mastery.jpg',
    isActive: true,
    displayOrder: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  programs.set(healthProgram.id, healthProgram);

  // Wealth Mastery Program
  const wealthProgram: Program = {
    id: 'wealth-mastery',
    name: 'Wealth Mastery',
    slug: 'wealth-mastery',
    description: 'Build lasting wealth and financial freedom',
    longDescription: 'Master the art of wealth building with proven strategies for investing, business growth, and financial management. Our expert coaches will guide you to financial freedom.',
    image: '/images/wealth-mastery.jpg',
    isActive: true,
    displayOrder: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  programs.set(wealthProgram.id, wealthProgram);

  // Relationship Mastery Program
  const relationshipProgram: Program = {
    id: 'relationship-mastery',
    name: 'Relationship Mastery',
    slug: 'relationship-mastery',
    description: 'Transform your relationships and connections',
    longDescription: 'Develop deep, meaningful relationships with our expert coaching on communication, emotional intelligence, and connection. Transform your personal and professional relationships.',
    image: '/images/relationship-mastery.jpg',
    isActive: true,
    displayOrder: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  programs.set(relationshipProgram.id, relationshipProgram);

  // Spiritual Growth Program
  const spiritualProgram: Program = {
    id: 'spiritual-growth',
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

  // Program Tiers for Health Mastery
  const basicTier: ProgramTier = {
    id: 'health-basic',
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
    id: 'health-pro',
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
    id: 'health-vip',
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

  // Products - Books
  const book1: Product = {
    id: 'transform-your-life',
    name: 'Transform Your Life',
    slug: 'transform-your-life',
    type: 'book',
    description: 'A comprehensive guide to personal transformation',
    longDescription: 'This bestselling book provides a step-by-step blueprint for transforming every aspect of your life. Written by expert coaches, it covers health, wealth, and relationships.',
    image: '/images/transform-your-life.jpg',
    price: '29.99',
    isActive: true,
    isFeatured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  products.set(book1.id, book1);

  const book2: Product = {
    id: 'health-wellness-guide',
    name: 'Health & Wellness Guide',
    slug: 'health-wellness-guide',
    type: 'book',
    description: 'Your complete guide to optimal health',
    longDescription: 'Learn the secrets to living a healthy, vibrant life with this comprehensive wellness guide. Includes nutrition plans, exercise routines, and mindfulness practices.',
    image: '/images/health-guide.jpg',
    price: '24.99',
    isActive: true,
    isFeatured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  products.set(book2.id, book2);

  // Products - Courses
  const course1: Product = {
    id: 'masterclass-life-coaching',
    name: 'Masterclass in Life Coaching',
    slug: 'masterclass-life-coaching',
    type: 'course',
    description: 'Become a certified life coach',
    longDescription: 'Our comprehensive masterclass teaches you everything you need to know to become a successful life coach. Includes video lessons, practical exercises, and certification.',
    image: '/images/masterclass.jpg',
    price: '499.99',
    isActive: true,
    isFeatured: true,
    content: {
      modules: [
        { title: 'Introduction to Life Coaching', duration: 60, lessons: 5 },
        { title: 'Communication Skills', duration: 90, lessons: 8 },
        { title: 'Goal Setting & Achievement', duration: 75, lessons: 6 },
        { title: 'Building Your Practice', duration: 120, lessons: 10 },
      ]
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  products.set(course1.id, course1);

  // Products - Live Programs
  const liveProgram: Product = {
    id: 'vip-coaching-program',
    name: 'VIP Coaching Program',
    slug: 'vip-coaching-program',
    type: 'live-program',
    description: '1-on-1 VIP coaching experience',
    longDescription: 'Our premium VIP coaching program provides personalized guidance for your unique transformation journey. Work directly with our master coaches for maximum results.',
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
}

// Initialize on first import
initializeData();

// Export functions to access data
export function getPrograms() {
  return Array.from(programs.values())
    .filter(p => p.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map(p => ({
      ...p,
      tiers: Array.from(programTiers.values())
        .filter(t => t.programId === p.id)
        .sort((a, b) => a.displayOrder - b.displayOrder)
    }));
}

export function getProgramBySlug(slug: string) {
  const program = Array.from(programs.values())
    .find(p => p.slug === slug && p.isActive);
  
  if (!program) return null;
  
  const tiers = Array.from(programTiers.values())
    .filter(t => t.programId === program.id)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  
  return { ...program, tiers };
}

export function getProducts(type?: string) {
  let allProducts = Array.from(products.values())
    .filter(p => p.isActive);
  
  if (type) {
    allProducts = allProducts.filter(p => p.type === type);
  }
  
  return allProducts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function getFeaturedProducts() {
  return Array.from(products.values())
    .filter(p => p.isActive && p.isFeatured)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function getProductBySlug(slug: string) {
  return Array.from(products.values())
    .find(p => p.slug === slug && p.isActive) || null;
}
