import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, ArrowRight, Clock, Users, Calendar, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Health Mastery Group Coaching | Premium Coaching',
  description: 'Transform your physical wellbeing with proven strategies for energy, vitality, and longevity through our group coaching program.',
};

const programDetails = {
  title: 'Health Mastery',
  subtitle: 'Vitality, Energy, Sustainable Wellness',
  description: 'Our Health Mastery program is designed for high-achieving professionals who want to optimize their physical wellbeing while maintaining their demanding careers.',
  outcomes: [
    'Increased energy levels throughout the day',
    'Better sleep quality and duration',
    'Improved mental clarity and focus',
    'Sustainable weight management',
    'Reduced stress and better work-life balance',
    'Lasting healthy habits',
  ],
  features: [
    { icon: Calendar, title: 'Weekly Sessions', description: 'Live group coaching calls every week' },
    { icon: Users, title: 'Community', description: 'Private community of like-minded professionals' },
    { icon: Clock, title: 'Lifetime Access', description: 'Access to all materials forever' },
  ],
};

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
      'Nutrition guide & meal plans',
      'Exercise routines library',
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
      'Complete Health Mastery curriculum',
      'Nutrition guide & meal plans',
      'Exercise routines library',
      'Stress management toolkit',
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
      'All resources & materials',
      'Email & WhatsApp support',
      '3x private 1:1 coaching sessions',
      'Quarterly progress reviews (1:1)',
      'Lifetime access to program materials',
    ],
    popular: false,
  },
];

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Health Mastery Graduate',
    quote: 'The Health Mastery program completely transformed my energy levels. I\'ve lost 20 pounds and feel more vital than I did in my 30s!',
    rating: 5,
  },
  {
    name: 'Michael R.',
    role: 'Health Mastery Graduate',
    quote: 'As a CEO, I thought I didn\'t have time for health. This program showed me otherwise. My productivity has increased 30%.',
    rating: 5,
  },
];

export default function HealthMasteryPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#F0528E]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Health Mastery
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Vitality, Energy, Sustainable Wellness
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#pricing" className="btn-secondary">
                View Pricing
              </Link>
              <Link href="/signup" className="bg-white/10 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-6 text-center">
              Transform Your Physical Wellbeing
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              {programDetails.description}
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {programDetails.features.map((feature, index) => (
                <div key={index} className="card text-center">
                  <feature.icon className="w-10 h-10 text-[#E8558D] mx-auto mb-4" />
                  <h3 className="font-heading text-lg text-[#E8558D] mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-8 text-center">
              What You'll Achieve
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {programDetails.outcomes.map((outcome, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#E8558D] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-lg">{outcome}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              Choose Your Package
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Select the program that fits your goals. All packages include our satisfaction guarantee.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier) => (
              <div 
                key={tier.name} 
                className={`card relative ${tier.popular ? 'ring-2 ring-[#F0528E]' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#F0528E] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    MOST POPULAR
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-heading text-xl text-[#E8558D] mb-2">{tier.name}</h3>
                  <p className="text-gray-500 text-sm mb-4">{tier.duration}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-heading text-[#E8558D]">£{tier.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm mt-2">{tier.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <CheckCircle className="w-5 h-5 text-[#E8558D] mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full ${tier.popular ? 'btn-primary' : 'btn-outline'}`}>
                  Select Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              Success Stories
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#F0528E] text-[#F0528E]" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#E8558D] rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-[#E8558D]">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-[#E8558D] via-[#F472A8] to-[#F0528E] rounded-2xl p-6 sm:p-10 md:p-12 text-center">
            <h2 className="font-heading text-3xl md:text-4xl text-white mb-4">
              Start Your Health Transformation
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join the next cohort and start your journey to optimal health and vitality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup" className="btn-secondary">
                Get Started Today
              </Link>
              <Link href="/contact" className="bg-white/10 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all">
                Have Questions?
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
