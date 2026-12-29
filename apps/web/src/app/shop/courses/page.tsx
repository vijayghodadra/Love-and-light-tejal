import type { Metadata } from 'next';
import Link from 'next/link';
import { Video, Star, Clock, Users, ArrowRight, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Self-Paced Courses | Premium Coaching',
  description: 'Video courses with lifetime access for continuous learning and transformation.',
};

export default function CoursesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Coming Soon */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#F0528E]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-white/20 border border-white/35 backdrop-blur-sm text-white px-4 py-1 rounded-full text-sm font-semibold mb-6">
              COMING SOON
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Self-Paced Courses
            </h1>
            <p className="text-xl text-white/90">
              Video courses with lifetime access for continuous learning and transformation
            </p>
          </div>
        </div>
      </section>

      {/* Coming Soon Content */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-24 h-24 bg-[#FFE4EE] rounded-full flex items-center justify-center mx-auto mb-8">
              <Video className="w-12 h-12 text-[#E8558D]" />
            </div>
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              Something Amazing is Coming
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              We're currently working on creating comprehensive self-paced courses that will help you 
              transform your life at your own pace. These courses will include video lessons, 
              downloadable workbooks, and lifetime access.
            </p>
            <div className="bg-white rounded-2xl p-8 shadow-premium mb-8">
              <h3 className="font-heading text-xl text-[#E8558D] mb-6">What to Expect</h3>
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#FFE4EE] rounded-full flex items-center justify-center flex-shrink-0">
                    <Video className="w-4 h-4 text-[#E8558D]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#E8558D]">Video Lessons</h4>
                    <p className="text-gray-600 text-sm">High-quality video content from expert coaches</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#FFE4EE] rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-[#E8558D]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#E8558D]">Lifetime Access</h4>
                    <p className="text-gray-600 text-sm">Learn at your own pace, anytime</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#FFE4EE] rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4 text-[#E8558D]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#E8558D]">Community Access</h4>
                    <p className="text-gray-600 text-sm">Join our community of learners</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#FFE4EE] rounded-full flex items-center justify-center flex-shrink-0">
                    <Star className="w-4 h-4 text-[#E8558D]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#E8558D]">Progress Tracking</h4>
                    <p className="text-gray-600 text-sm">Track your journey to transformation</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Email Signup */}
            <div className="bg-[#E8558D] rounded-2xl p-8 text-white">
              <h3 className="font-heading text-xl mb-4">Be the First to Know</h3>
              <p className="text-white/80 mb-6">
                Join our waiting list and get early access plus a special discount when we launch.
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F0528E]"
                  />
                </div>
                <button type="submit" className="btn-primary whitespace-nowrap">
                  Join Waitlist
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Options */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              In the Meantime...
            </h2>
            <p className="text-gray-600 text-lg">
              Check out our other programs that are available now
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Link href="/services" className="card group text-center">
              <div className="w-16 h-16 bg-[#FFE4EE] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-[#E8558D]" />
              </div>
              <h3 className="font-heading text-lg text-[#E8558D] mb-2">Group Coaching</h3>
              <p className="text-gray-600 text-sm mb-4">Weekly live sessions with coaches and peers</p>
              <ArrowRight className="w-5 h-5 text-[#F0528E] mx-auto" />
            </Link>
            <Link href="/book" className="card group text-center">
              <div className="w-16 h-16 bg-[#FFE4EE] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Video className="w-8 h-8 text-[#E8558D]" />
              </div>
              <h3 className="font-heading text-lg text-[#E8558D] mb-2">Book Consultation</h3>
              <p className="text-gray-600 text-sm mb-4">Schedule a free discovery call</p>
              <ArrowRight className="w-5 h-5 text-[#F0528E] mx-auto" />
            </Link>
            <Link href="/vip-coaching" className="card group text-center">
              <div className="w-16 h-16 bg-[#FFE4EE] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Star className="w-8 h-8 text-[#E8558D]" />
              </div>
              <h3 className="font-heading text-lg text-[#E8558D] mb-2">VIP Coaching</h3>
              <p className="text-gray-600 text-sm mb-4">Personalized 1:1 coaching experience</p>
              <ArrowRight className="w-5 h-5 text-[#F0528E] mx-auto" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
