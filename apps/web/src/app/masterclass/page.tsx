import type { Metadata } from 'next';
import Link from 'next/link';
import { Play, Star, Clock, Users, CheckCircle, ArrowRight, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free Masterclass | Premium Coaching',
  description: 'Watch our free masterclass and start your transformation journey today.',
};

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Health Mastery Graduate',
    quote: 'The masterclass changed my perspective completely. I realized that I had been approaching health all wrong.',
    rating: 5,
  },
  {
    name: 'James T.',
    role: 'Relationship Mastery Graduate',
    quote: 'After watching the free masterclass, I knew this was the program I needed. Best decision I made.',
    rating: 5,
  },
  {
    name: 'Robert K.',
    role: 'Wealth Mastery Graduate',
    quote: 'In just 45 minutes, I learned more about wealth mindset than I had in years of reading books.',
    rating: 5,
  },
];

const topics = [
  'The 3 pillars of transformation for high-achievers',
  'Why traditional approaches fail and what actually works',
  'The secret to maintaining balance in a demanding life',
  'How to accelerate your results with community support',
  'Your roadmap to lasting change',
];

const benefits = [
  'Free 45-minute masterclass video',
  'Instant access - no signup required to watch',
  'Actionable strategies you can use immediately',
  'Learn if our approach is right for you',
];

export default function MasterclassPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#F0528E]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-white/20 border border-white/35 backdrop-blur-sm text-white px-4 py-1 rounded-full text-sm font-semibold mb-6">
              FREE MASTERCLASS
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              The 3 Pillars of Transformation
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Watch our free masterclass and discover the secrets high-achieving professionals use to transform their health, relationships, and wealth.
            </p>
            <button className="btn-secondary inline-flex items-center gap-2">
              <Play className="w-5 h-5" />
              Watch Free Masterclass
            </button>
            <p className="text-white/70 text-sm mt-4">
              45 minutes • No signup required • Instant access
            </p>
          </div>
        </div>
      </section>

      {/* Video Preview Section */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video bg-[#E8558D] rounded-2xl overflow-hidden shadow-premium">
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors backdrop-blur-sm">
                  <Play className="w-10 h-10 text-white ml-1" />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white font-medium">The 3 Pillars of Transformation</p>
                <p className="text-white/70 text-sm">45 minutes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-8 text-center">
              What You'll Learn
            </h2>
            <div className="space-y-4">
              {topics.map((topic, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F0528E] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-lg">{topic}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-8 text-center">
              Why Watch This Masterclass?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="card">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#F0528E] bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-[#F0528E]" />
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              What Others Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#F0528E] text-[#F0528E]" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#E8558D] rounded-full flex items-center justify-center text-white font-bold">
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
              Start Your Transformation Today
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Watch the free masterclass and discover if our coaching programs are right for you.
            </p>
            <button className="btn-secondary inline-flex items-center gap-2">
              <Play className="w-5 h-5" />
              Watch Free Masterclass
            </button>
          </div>
        </div>
      </section>

      {/* Email Signup */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-heading text-2xl text-[#E8558D] mb-4">
              Want a Preview?
            </h2>
            <p className="text-gray-600 mb-6">
              Enter your email and we'll send you a preview of the key takeaways.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="input pl-10"
                />
              </div>
              <button type="submit" className="btn-primary whitespace-nowrap">
                Send Me Preview
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
