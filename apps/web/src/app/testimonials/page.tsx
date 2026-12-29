import type { Metadata } from 'next';
import Link from 'next/link';
import { Star, ArrowRight, Quote } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Testimonials | Premium Coaching',
  description: 'Read success stories from our coaching program graduates.',
};

const testimonials = [
  {
    id: 1,
    name: 'Sarah M.',
    program: 'Health Mastery',
    quote: 'The Health Mastery program completely transformed my energy levels. I\'ve lost 20 pounds and feel more vital than I did in my 30s!',
    rating: 5,
    image: 'S',
  },
  {
    id: 2,
    name: 'James T.',
    program: 'Relationship Mastery',
    quote: 'The Relationship Mastery coaching helped me reconnect with my spouse. Our communication has never been better. Highly recommend!',
    rating: 5,
    image: 'J',
  },
  {
    id: 3,
    name: 'Robert K.',
    program: 'Wealth Mastery',
    quote: 'I doubled my income in 6 months through the Wealth Mastery program. The strategies and mindset shifts were game-changing!',
    rating: 5,
    image: 'R',
  },
  {
    id: 4,
    name: 'Emma R.',
    program: 'Relationship Mastery',
    quote: 'I learned so much about myself and my partner. This program saved our marriage and made it stronger than ever.',
    rating: 5,
    image: 'E',
  },
  {
    id: 5,
    name: 'Michael J.',
    program: 'VIP Coaching',
    quote: 'The VIP coaching was worth every penny. Personalized attention accelerated my results beyond what I thought possible.',
    rating: 5,
    image: 'M',
  },
  {
    id: 6,
    name: 'David M.',
    program: 'Wealth Mastery',
    quote: 'This program completely changed my relationship with money. I\'ve now created 3 passive income streams.',
    rating: 5,
    image: 'D',
  },
  {
    id: 7,
    name: 'Lisa W.',
    program: 'Health Mastery',
    quote: 'As a busy CEO, I thought I didn\'t have time for health. This program showed me otherwise. My productivity has increased 30%.',
    rating: 5,
    image: 'L',
  },
  {
    id: 8,
    name: 'John D.',
    program: 'Wealth Mastery',
    quote: 'The wealth mindset training was incredible. I\'ve completely transformed my financial situation in just 3 months.',
    rating: 5,
    image: 'J',
  },
  {
    id: 9,
    name: 'Amanda P.',
    program: 'VIP Coaching',
    quote: 'Having a dedicated coach to guide me made all the difference. The personalized roadmap was exactly what I needed.',
    rating: 5,
    image: 'A',
  },
];

const programs = ['All Programs', 'Health Mastery', 'Relationship Mastery', 'Wealth Mastery', 'VIP Coaching'];

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#F0528E]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Success Stories
            </h1>
            <p className="text-xl text-white/90">
              Real results from real people who transformed their lives with Premium Coaching
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-[#FDF4FF]">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4">
            {programs.map((program) => (
              <button
                key={program}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  program === 'All Programs'
                    ? 'bg-[#E8558D] text-white'
                    : 'bg-white text-gray-700 hover:bg-[#E8558D] hover:text-white'
                }`}
              >
                {program}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="card group">
                <Quote className="w-10 h-10 text-[#F0528E] mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#F0528E] text-[#F0528E]" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3 pt-4 border-t">
                  <div className="w-12 h-12 bg-[#E8558D] rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-semibold text-[#E8558D]">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.program}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#E8558D]">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-5xl font-heading text-[#F0528E] mb-2">500+</p>
              <p className="text-white/80">Graduates</p>
            </div>
            <div>
              <p className="text-5xl font-heading text-[#F0528E] mb-2">98%</p>
              <p className="text-white/80">Satisfaction Rate</p>
            </div>
            <div>
              <p className="text-5xl font-heading text-[#F0528E] mb-2">4.9</p>
              <p className="text-white/80">Average Rating</p>
            </div>
            <div>
              <p className="text-5xl font-heading text-[#F0528E] mb-2">50+</p>
              <p className="text-white/80">Cohorts Completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              Video Testimonials
            </h2>
            <p className="text-gray-600 text-lg">
              Hear directly from our graduates about their transformation
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="aspect-video bg-[#E8558D] rounded-lg flex items-center justify-center cursor-pointer group">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[16px] border-l-white border-b-8 border-b-transparent ml-1"></div>
              </div>
            </div>
            <div className="aspect-video bg-[#E8558D] rounded-lg flex items-center justify-center cursor-pointer group">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[16px] border-l-white border-b-8 border-b-transparent ml-1"></div>
              </div>
            </div>
            <div className="aspect-video bg-[#E8558D] rounded-lg flex items-center justify-center cursor-pointer group">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[16px] border-l-white border-b-8 border-b-transparent ml-1"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-[#E8558D] via-[#F472A8] to-[#F0528E] rounded-2xl p-6 sm:p-10 md:p-12 text-center">
            <h2 className="font-heading text-3xl md:text-4xl text-white mb-4">
              Ready to Write Your Success Story?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join hundreds of professionals who have transformed their lives with Premium Coaching.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/services" className="btn-secondary">
                Explore Programs
              </Link>
              <Link href="/contact" className="bg-white/10 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
