import type { Metadata } from 'next';
import Link from 'next/link';
import { Users, Star, Clock, Calendar, ArrowRight, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Live Programs | Premium Coaching',
  description: 'Cohort-based live group workshops for intensive transformation.',
};

const livePrograms = [
  {
    id: 1,
    title: '7-Day Relationship Reset',
    subtitle: 'Intensive Relationship Transformation',
    description: 'A powerful 7-day intensive program designed to transform your relationships in just one week. Daily live sessions with expert coaching.',
    price: 297,
    duration: '7 Days',
    startDate: 'March 15, 2026',
    spotsRemaining: 8,
    totalSpots: 20,
    rating: 5.0,
    reviews: 45,
    featured: true,
  },
  {
    id: 2,
    title: 'Wealth Accelerator Workshop',
    subtitle: '4-Week Wealth Building Program',
    description: 'A comprehensive 4-week program to accelerate your wealth creation journey. Weekly live sessions, group coaching, and actionable strategies.',
    price: 497,
    duration: '4 Weeks',
    startDate: 'April 1, 2026',
    spotsRemaining: 12,
    totalSpots: 25,
    rating: 4.9,
    reviews: 78,
    featured: false,
  },
  {
    id: 3,
    title: 'Health Transformation Challenge',
    subtitle: '8-Week Wellness Intensive',
    description: 'An 8-week comprehensive health transformation program. Daily accountability, weekly coaching, and complete lifestyle overhaul.',
    price: 697,
    duration: '8 Weeks',
    startDate: 'May 10, 2026',
    spotsRemaining: 5,
    totalSpots: 20,
    rating: 4.8,
    reviews: 112,
    featured: false,
  },
];

const benefits = [
  'Live interactive sessions with expert coaches',
  'Small group cohorts for personalized attention',
  'Real-time Q&A and feedback',
  'Actionable homework and accountability',
  'Recording access for 12 months',
  'Certificate of completion',
];

export default function LiveProgramsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#F0528E]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Live Programs
            </h1>
            <p className="text-xl text-white/90">
              Cohort-based group workshops for intensive transformation
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 bg-[#FDF4FF]">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#E8558D] flex-shrink-0" />
                <span className="text-gray-700 text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              Upcoming Live Programs
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Join our cohort-based programs for intensive transformation with expert coaching
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {livePrograms.map((program) => (
              <div 
                key={program.id} 
                className={`card relative ${program.featured ? 'ring-2 ring-[#F0528E]' : ''}`}
              >
                {program.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#F0528E] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    FEATURED
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="font-heading text-xl text-[#E8558D] mb-1">
                    {program.title}
                  </h3>
                  <p className="text-[#E8558D] font-medium text-sm">{program.subtitle}</p>
                </div>

                <p className="text-gray-600 mb-6">{program.description}</p>

                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    {program.duration}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    Starts {program.startDate}
                  </div>
                </div>

                {/* Spots Remaining */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Spots Remaining</span>
                    <span className="font-semibold text-[#E8558D]">
                      {program.spotsRemaining} of {program.totalSpots}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-[#F0528E] h-2 rounded-full" 
                      style={{ width: `${((program.totalSpots - program.spotsRemaining) / program.totalSpots) * 100}%` }}
                    ></div>
                  </div>
                  {program.spotsRemaining <= 5 && (
                    <p className="text-red-500 text-xs mt-2 font-medium">
                      Only {program.spotsRemaining} spots left!
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-6">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(program.rating) ? 'fill-[#F0528E] text-[#F0528E]' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">({program.reviews} reviews)</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-3xl font-heading text-[#E8558D]">£{program.price}</span>
                  <button className="btn-primary">
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              How It Works
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFE4EE] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-heading text-[#E8558D]">1</span>
              </div>
              <h3 className="font-heading text-lg text-[#E8558D] mb-2">Enroll</h3>
              <p className="text-gray-600 text-sm">Choose your program and secure your spot</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFE4EE] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-heading text-[#E8558D]">2</span>
              </div>
              <h3 className="font-heading text-lg text-[#E8558D] mb-2">Connect</h3>
              <p className="text-gray-600 text-sm">Join your cohort and meet your coaches</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFE4EE] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-heading text-[#E8558D]">3</span>
              </div>
              <h3 className="font-heading text-lg text-[#E8558D] mb-2">Transform</h3>
              <p className="text-gray-600 text-sm">Learn, implement, and get support</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFE4EE] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-heading text-[#E8558D]">4</span>
              </div>
              <h3 className="font-heading text-lg text-[#E8558D] mb-2">Succeed</h3>
              <p className="text-gray-600 text-sm">Achieve results and continue growing</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-[#E8558D] via-[#F472A8] to-[#F0528E] rounded-2xl p-6 sm:p-10 md:p-12 text-center">
            <h2 className="font-heading text-3xl md:text-4xl text-white mb-4">
              Ready to Transform with Others?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join a cohort of like-minded professionals and accelerate your transformation together.
            </p>
            <Link href="/shop" className="btn-secondary">
              Browse All Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
