import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Users, Heart, TrendingUp, Sun } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Services | LOVE AND LIGHT TEJAL',
  description: 'Explore our group coaching programs designed for high-achieving professionals.',
};

const programs = [
  {
    id: 'health-mastery',
    title: 'Health Mastery',
    description: 'Transform your physical wellbeing with proven strategies for energy, vitality, and longevity.',
    icon: Heart,
    color: 'bg-gradient-to-br from-[#FF75A8] to-[#DB3375] shadow-[0_0_20px_rgba(216,137,159,0.35)]',
    iconColor: 'text-white',
    features: [
      'Weekly group coaching sessions',
      'Nutrition & meal planning guidance',
      'Exercise routines tailored to your lifestyle',
      'Stress management techniques',
      'Private community access',
    ],
    href: '/services/health-mastery',
  },
  {
    id: 'relationship-mastery',
    title: 'Relationship Mastery',
    description: 'Build deeper connections and create lasting bonds with your loved ones.',
    icon: Users,
    color: 'bg-gradient-to-br from-[#FF75A8] to-[#DB3375] shadow-[0_0_20px_rgba(216,137,159,0.35)]',
    iconColor: 'text-white',
    features: [
      'Weekly group coaching sessions',
      'Communication skills training',
      'Emotional intelligence development',
      'Relationship dynamics understanding',
      'Private community access',
    ],
    href: '/services/relationship-mastery',
  },
  {
    id: 'wealth-mastery',
    title: 'Wealth Mastery',
    description: 'Master your finances and create lasting abundance in all areas of your life.',
    icon: TrendingUp,
    color: 'bg-gradient-to-br from-[#FF75A8] to-[#DB3375] shadow-[0_0_20px_rgba(216,137,159,0.35)]',
    iconColor: 'text-white',
    features: [
      'Weekly group coaching sessions',
      'Financial planning strategies',
      'Investment knowledge building',
      'Wealth mindset development',
      'Private community access',
    ],
    href: '/services/wealth-mastery',
  },
  {
    id: 'spiritual-growth',
    title: 'Spiritual Growth',
    description: 'Awaken your inner peace, mindfulness, and soulful alignment for a purpose-driven life.',
    icon: Sun,
    color: 'bg-pink-100',
    iconColor: 'text-pink-600',
    features: [
      'Weekly group coaching sessions',
      'Mindfulness & meditation practices',
      'Inner peace & emotional clarity',
      'Soulful purpose alignment',
      'Private community access',
    ],
    href: '/services/spiritual-growth',
  },
];

const pricingTiers = [
  {
    name: 'Basic Package',
    duration: '1 Month',
    price: 497,
    description: 'Perfect for getting started',
    features: [
      '4 weekly group coaching sessions',
      'Access to private community',
      'Weekly accountability check-ins',
      'Course materials & workbooks',
      'Email support',
    ],
    popular: false,
  },
  {
    name: 'Transformation Package',
    duration: '3 Months',
    price: 1297,
    description: 'Most popular choice',
    features: [
      '12 weekly group coaching sessions',
      'Access to private community',
      'Complete transformation curriculum',
      'Email support',
      'Mid-program 1:1 check-in',
    ],
    popular: true,
  },
  {
    name: 'Mastery Program',
    duration: '6 Months',
    price: 2197,
    description: 'Best value for complete transformation',
    features: [
      '24 weekly group coaching sessions',
      'VIP community access',
      'Complete mastery curriculum',
      'Email & WhatsApp support',
      '3x private 1:1 coaching sessions',
      'Quarterly progress reviews',
      'Lifetime program materials access',
    ],
    popular: false,
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20" style={{ background: 'linear-gradient(135deg, #FFFFFF 0%, #FFE4EE 60%, #FAD2E1 100%)' }}>
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#4A1936] mb-6">
              Our Coaching Programs
            </h1>
            <p className="text-xl text-[#6E485C]">
              Transform your life with our specialized group coaching programs designed for high-achieving professionals
            </p>
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-20" style={{ background: '#FFF9FB' }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {programs.map((program) => (
              <div 
                key={program.id} 
                className="card group bg-white border border-[#F9D2E0] shadow-[0_10px_30px_rgba(240,82,142,0.08)]"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#FF75A8] to-[#DB3375] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_6px_18px_rgba(240,82,142,0.3)]">
                  <program.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-heading text-2xl text-[#4A1936] mb-3">
                  {program.title}
                </h3>
                <p className="text-[#6E485C] mb-6">{program.description}</p>
                <ul className="space-y-3 mb-8">
                  {program.features.slice(0, 3).map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-[#5E3249]">
                      <CheckCircle className="w-5 h-5 text-[#E8558D] mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href={program.href} className="btn-primary w-full text-center block">
                  Learn More
                  <ArrowRight className="w-5 h-5 ml-2 inline" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIP Section */}
      <section className="py-20" style={{ background: '#FFF0F6' }}>
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-gradient-to-r from-[#FF75A8] to-[#DB3375] text-white px-4 py-1 rounded-full text-sm font-semibold mb-6 shadow-sm">
              PREMIUM OPTION
            </div>
            <h2 className="font-heading text-3xl md:text-4xl text-[#4A1936] mb-4">
              VIP 1:1 Coaching
            </h2>
            <p className="text-[#6E485C] text-lg mb-8">
              Take your transformation to the next level with personalized one-on-one coaching.
            </p>
            <Link href="/vip-coaching" className="btn-secondary inline-flex items-center gap-2">
              Apply for VIP Access
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20" style={{ background: '#FFFFFF' }}>
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-[#4A1936] mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-[#6E485C] text-lg max-w-2xl mx-auto">
              Choose the package that fits your goals. All programs include our satisfaction guarantee.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier) => (
              <div 
                key={tier.name} 
                className={`card relative ${tier.popular ? 'ring-2 ring-[#F472A8] bg-gradient-to-b from-[#FFF7FA] to-[#FFE4EE] shadow-[0_18px_45px_rgba(240,82,142,0.16)]' : 'bg-white border border-[#F9D2E0]'}`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#FF75A8] to-[#DB3375] text-white px-4 py-1 rounded-full text-sm font-semibold shadow-sm">
                    MOST POPULAR
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-heading text-xl text-[#4A1936] mb-2">{tier.name}</h3>
                  <p className="text-[#8F697D] text-sm mb-4">{tier.duration}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-heading text-[#C82869]">£{tier.price}</span>
                  </div>
                  <p className="text-[#8F697D] text-sm mt-2">{tier.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-[#5E3249]">
                      <CheckCircle className="w-5 h-5 text-[#E8558D] mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full ${tier.popular ? 'btn-primary' : 'btn-outline'}`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #FFF0F6 0%, #FFE2EE 100%)' }}>
        <div className="container-custom">
          <div className="rounded-2xl p-6 sm:p-10 md:p-12 text-center bg-white border border-[#F7C6D8] shadow-[0_18px_45px_rgba(240,82,142,0.12)]">
            <span className="inline-flex items-center gap-2 bg-[#FFF0F6] text-[#C82869] border border-[#F7C6D8] px-4 py-1 rounded-full text-sm font-semibold mb-6">
              Begin Your Journey
            </span>
            
            <h2 className="font-heading text-3xl md:text-4xl text-[#4A1936] mb-4">
              Ready to <span className="text-gradient-gold"> Transform</span> Your Life?
            </h2>
            
            <p className="text-[#6E485C] text-lg mb-8 max-w-2xl mx-auto">
              Join hundreds of professionals who have transformed their lives with <span className="text-[#C82869] font-semibold">LOVE AND LIGHT TEJAL</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link href="/signup" className="btn-primary inline-flex items-center justify-center gap-2">
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8">
              <div className="flex items-center gap-2 text-[#6E485C]">
                <CheckCircle className="w-4 h-4 text-[#E8558D]" />
                <span>Free Consultation</span>
              </div>
              <div className="flex items-center gap-2 text-[#6E485C]">
                <CheckCircle className="w-4 h-4 text-[#E8558D]" />
                <span>Proven Results</span>
              </div>
              <div className="flex items-center gap-2 text-[#6E485C]">
                <CheckCircle className="w-4 h-4 text-[#E8558D]" />
                <span>Supportive Community</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
