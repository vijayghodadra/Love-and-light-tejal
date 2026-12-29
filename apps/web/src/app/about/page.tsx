import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, Award, Users, Heart, TrendingUp, Target } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | LOVE AND LIGHT TEJAL',
  description: 'Learn about our mission to transform high-achieving professionals lives through expert group coaching.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-36 md:pb-24 lg:pt-40 lg:pb-32 bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#DB3375] overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#F0528E]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F0528E]/10 rounded-full blur-3xl"></div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 bg-white/20 border border-white/30 text-white text-sm font-semibold rounded-full mb-6 backdrop-blur-sm">
              About Us
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Our Story
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Transforming lives through expert coaching since 2018
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 md:py-24 lg:py-32 bg-background-pearl">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-[#E8558D]/10 text-[#E8558D] text-sm font-semibold rounded-full mb-4">
                Our Mission
              </span>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#E8558D] mb-6">
                Empowering High Achievers
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                At LOVE AND LIGHT TEJAL, we believe that high-achieving professionals deserve more than just success – they deserve fulfillment across all areas of their lives.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Our mission is to empower accomplished individuals to unlock their full potential in health, relationships, and wealth through transformative group coaching programs that combine expert guidance with the power of community.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm">
                  <CheckCircle className="w-5 h-5 text-[#F0528E]" />
                  <span className="text-gray-700 font-medium">Proven methodologies</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm">
                  <CheckCircle className="w-5 h-5 text-[#F0528E]" />
                  <span className="text-gray-700 font-medium">Expert coaches</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm">
                  <CheckCircle className="w-5 h-5 text-[#F0528E]" />
                  <span className="text-gray-700 font-medium">Supportive community</span>
                </div>
              </div>
            </div>
            <div className="relative h-80 md:h-96 bg-gradient-to-br from-[#FF75A8] via-[#E8558D] to-[#DB3375] rounded-3xl overflow-hidden shadow-premium hover-lift">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/25">
                    <Target className="w-12 h-12 text-white" />
                  </div>
                  <p className="text-white font-heading text-xl">Transform Lives</p>
                  <p className="text-white/85 text-sm mt-2">Since 2018</p>
                </div>
              </div>
              {/* Decorative corners */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-white/60"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-white/60"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-24 lg:py-32 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#E8558D]/10 text-[#E8558D] text-sm font-semibold rounded-full mb-4">
              Our Values
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#E8558D] mb-4">
              Core Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              These values guide everything we do at LOVE AND LIGHT TEJAL
            </p>
            <div className="decorative-line mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center hover-lift">
              <div className="w-20 h-20 bg-gradient-to-br from-[#E8558D]/10 to-[#F0528E]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-[#E8558D]" />
              </div>
              <h3 className="font-heading text-xl text-[#E8558D] mb-3">Community</h3>
              <p className="text-gray-600 leading-relaxed">
                We believe in the power of peer support and accountability within our coaching cohorts.
              </p>
            </div>

            <div className="card text-center hover-lift">
              <div className="w-20 h-20 bg-gradient-to-br from-[#E8558D]/10 to-[#F0528E]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10 text-[#E8558D]" />
              </div>
              <h3 className="font-heading text-xl text-[#E8558D] mb-3">Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                We maintain the highest standards in our coaching programs and content delivery.
              </p>
            </div>

            <div className="card text-center hover-lift">
              <div className="w-20 h-20 bg-gradient-to-br from-[#E8558D]/10 to-[#F0528E]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-[#E8558D]" />
              </div>
              <h3 className="font-heading text-xl text-[#E8558D] mb-3">Transformation</h3>
              <p className="text-gray-600 leading-relaxed">
                We're committed to creating lasting, meaningful change in our clients' lives.
              </p>
            </div>

            <div className="card text-center hover-lift">
              <div className="w-20 h-20 bg-gradient-to-br from-[#E8558D]/10 to-[#F0528E]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-10 h-10 text-[#E8558D]" />
              </div>
              <h3 className="font-heading text-xl text-[#E8558D] mb-3">Growth</h3>
              <p className="text-gray-600 leading-relaxed">
                We embrace continuous learning and improvement for ourselves and our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-24 lg:py-32 bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#DB3375] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#F0528E]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F0528E]/5 rounded-full blur-3xl"></div>
        
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 text-center">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/25">
              <p className="text-5xl font-heading text-white font-bold mb-2">500+</p>
              <p className="text-white font-medium">Graduates</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/25">
              <p className="text-5xl font-heading text-white font-bold mb-2">50+</p>
              <p className="text-white font-medium">Cohorts Completed</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/25">
              <p className="text-5xl font-heading text-white font-bold mb-2">98%</p>
              <p className="text-white font-medium">Satisfaction Rate</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/25">
              <p className="text-5xl font-heading text-white font-bold mb-2">6+</p>
              <p className="text-white font-medium">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-24 lg:py-32 bg-background-pearl">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#E8558D]/10 text-[#E8558D] text-sm font-semibold rounded-full mb-4">
              Our Team
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#E8558D] mb-4">
              Meet Our Founders
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Experienced coaches dedicated to your transformation
            </p>
            <div className="decorative-line mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="card text-center hover-lift">
              <div className="w-32 h-32 bg-gradient-to-br from-[#FF75A8] to-[#DB3375] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-white font-heading text-3xl">JD</span>
              </div>
              <h3 className="font-heading text-xl text-[#E8558D] mb-2">John Doe</h3>
              <p className="text-[#F0528E] font-medium mb-3">Founder & Master Coach</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Former executive with 15+ years experience in leadership development and wealth coaching.
              </p>
            </div>

            <div className="card text-center hover-lift">
              <div className="w-32 h-32 bg-gradient-to-br from-[#FF75A8] to-[#DB3375] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-white font-heading text-3xl">JS</span>
              </div>
              <h3 className="font-heading text-xl text-[#E8558D] mb-2">Jane Smith</h3>
              <p className="text-[#F0528E] font-medium mb-3">Co-Founder & Wellness Expert</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Certified health coach and nutritionist specializing in performance optimization.
              </p>
            </div>

            <div className="card text-center hover-lift">
              <div className="w-32 h-32 bg-gradient-to-br from-[#FF75A8] to-[#DB3375] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-white font-heading text-3xl">MJ</span>
              </div>
              <h3 className="font-heading text-xl text-[#E8558D] mb-2">Michael Johnson</h3>
              <p className="text-[#F0528E] font-medium mb-3">Relationship Coach</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Licensed therapist and relationship expert helping professionals build stronger connections.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 lg:py-32">
        <div className="container-custom">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#F0528E] rounded-3xl p-6 sm:p-10 md:p-16 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#F0528E]/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#F0528E]/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white mb-6">
                Start Your Transformation Today
              </h2>
              <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                Join our community of high-achieving professionals and unlock your full potential.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/services" 
                  className="px-8 py-4 bg-white text-[#E8558D] font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Explore Programs
                </Link>
                <Link 
                  href="/contact" 
                  className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
