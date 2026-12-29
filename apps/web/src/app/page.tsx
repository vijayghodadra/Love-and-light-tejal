'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Crown, Heart, Activity, Sun, Users, Calendar, BookOpen, Video, Gem, Shield, Zap, CheckCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex pt-20 relative overflow-hidden">
      <div className="absolute inset-0 hero-bg"></div>
      <div className="absolute top-0 right-0 w-[680px] h-[680px] bg-[#FFC2D9]/45 rounded-full blur-[110px] animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F9A8C6]/35 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[560px] h-[340px] bg-white/70 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 w-full">
        <section className="min-h-[85vh] md:min-h-[90vh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="max-w-4xl w-full text-center">
            <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 bg-white/85 backdrop-blur-md rounded-full mb-6 sm:mb-8 border border-[#F7C6D8] shadow-[0_6px_24px_rgba(240,82,142,0.12)] text-sm sm:text-base">
              <span className="text-[#832B54] font-semibold tracking-wide">Premium Coaching Program</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#4A1936] mb-5 sm:mb-6 leading-tight tracking-tight">
              Transform Your <span className="text-gradient-gold">Life</span>
            </h1>
            
            <p className="text-[#6E485C] text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
              Join our exclusive group coaching programs to master your health, relationships, wealth, and spiritual growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 justify-center mb-10 sm:mb-12">
              <Link href="/signup" className="px-7 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-[#FF75A8] via-[#F0528E] to-[#DB3375] text-white font-semibold rounded-full border border-white/40 shadow-[0_10px_30px_rgba(240,82,142,0.38)] hover:shadow-[0_14px_38px_rgba(240,82,142,0.55)] hover:scale-[1.03] transition-all duration-300 flex items-center justify-center gap-2">
                Start Your Journey
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/masterclass" className="px-7 sm:px-8 py-3.5 sm:py-4 bg-white/90 backdrop-blur-md border-2 border-[#F49AC1] text-[#832B54] font-semibold rounded-full shadow-sm hover:bg-[#FFF0F5] hover:border-[#E8558D] hover:shadow-[0_8px_24px_rgba(240,82,142,0.16)] transition-all duration-300 flex items-center justify-center">
                Watch Free Masterclass
              </Link>
            </div>
            
            <div className="flex items-center justify-center gap-4 sm:gap-8 md:gap-14 bg-white/75 backdrop-blur-md rounded-2xl px-4 sm:px-8 py-4 sm:py-5 max-w-lg mx-auto border border-[#F9D2E0] shadow-[0_8px_30px_rgba(240,82,142,0.08)]">
              <div className="text-center flex-1">
                <span className="block text-2xl sm:text-3xl md:text-4xl font-bold text-gradient-gold">10K+</span>
                <span className="text-[#8F697D] text-xs sm:text-sm font-medium">Members</span>
              </div>
              <div className="w-px h-10 sm:h-12 bg-gradient-to-b from-transparent via-[#F49AC1] to-transparent"></div>
              <div className="text-center flex-1">
                <span className="block text-2xl sm:text-3xl md:text-4xl font-bold text-gradient-gold">50+</span>
                <span className="text-[#8F697D] text-xs sm:text-sm font-medium">Programs</span>
              </div>
              <div className="w-px h-10 sm:h-12 bg-gradient-to-b from-transparent via-[#F49AC1] to-transparent"></div>
              <div className="text-center flex-1">
                <span className="block text-2xl sm:text-3xl md:text-4xl font-bold text-gradient-gold">4.9</span>
                <span className="text-[#8F697D] text-xs sm:text-sm font-medium">Rating</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF1F6 100%)' }}>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#4A1936] text-center mb-4">Our Coaching Programs</h2>
            <p className="text-[#6E485C] text-center mb-12">Choose your path to transformation</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 border border-[#F9D2E0] shadow-[0_10px_35px_rgba(240,82,142,0.08)] hover:border-[#F472A8] hover:shadow-[0_18px_45px_rgba(240,82,142,0.18)] hover:-translate-y-1 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF85B3] to-[#E8558D] flex items-center justify-center mb-6 shadow-[0_6px_20px_rgba(232,85,141,0.3)]">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#4A1936] mb-3">Wealth Mastery</h3>
                <p className="text-[#6E485C] mb-4">Transform your financial mindset and create lasting abundance.</p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-[#5E3249]"><Zap className="w-4 h-4 text-[#E8558D]" /> Financial mindset reset</li>
                  <li className="flex items-center gap-2 text-[#5E3249]"><Zap className="w-4 h-4 text-[#E8558D]" /> Investment strategies</li>
                  <li className="flex items-center gap-2 text-[#5E3249]"><Zap className="w-4 h-4 text-[#E8558D]" /> Wealth psychology</li>
                </ul>
                <Link href="/services/wealth-mastery" className="inline-flex items-center gap-2 text-[#C82869] font-semibold hover:text-[#9E1950] hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="backdrop-blur-md rounded-3xl p-8 border-2 border-[#F472A8] relative shadow-[0_18px_50px_rgba(240,82,142,0.18)] hover:-translate-y-1 transition-all duration-300" style={{ background: 'linear-gradient(180deg, #FFF7FA 0%, #FFE4EE 100%)' }}>
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#FF75A8] via-[#F0528E] to-[#DB3375] text-white px-4 py-1 rounded-full text-sm font-semibold shadow-[0_4px_16px_rgba(240,82,142,0.35)]">Most Popular</div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF75A8] to-[#DB3375] flex items-center justify-center mb-6 shadow-[0_6px_20px_rgba(240,82,142,0.35)]">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#4A1936] mb-3">Relationship Mastery</h3>
                <p className="text-[#6E485C] mb-4">Build deeper connections and attract your ideal partner.</p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-[#4A1936]"><Zap className="w-4 h-4 text-[#E8558D]" /> Communication skills</li>
                  <li className="flex items-center gap-2 text-[#4A1936]"><Zap className="w-4 h-4 text-[#E8558D]" /> Long-term building</li>
                </ul>
                <Link href="/services/relationship-mastery" className="inline-flex items-center gap-2 text-[#C82869] font-semibold hover:text-[#9E1950] hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 border border-[#F9D2E0] shadow-[0_10px_35px_rgba(240,82,142,0.08)] hover:border-[#F472A8] hover:shadow-[0_18px_45px_rgba(240,82,142,0.18)] hover:-translate-y-1 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F472A8] to-[#DB3375] flex items-center justify-center mb-6 shadow-[0_6px_20px_rgba(232,85,141,0.3)]">
                  <Activity className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#4A1936] mb-3">Health Mastery</h3>
                <p className="text-[#6E485C] mb-4">Optimize your health and vitality for a fulfilling life.</p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-[#5E3249]"><Zap className="w-4 h-4 text-[#E8558D]" /> Nutrition optimization</li>
                  <li className="flex items-center gap-2 text-[#5E3249]"><Zap className="w-4 h-4 text-[#E8558D]" /> Energy &amp; vitality</li>
                  <li className="flex items-center gap-2 text-[#5E3249]"><Zap className="w-4 h-4 text-[#E8558D]" /> Longevity practices</li>
                </ul>
                <Link href="/services/health-mastery" className="inline-flex items-center gap-2 text-[#C82869] font-semibold hover:text-[#9E1950] hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 border border-[#F9D2E0] shadow-[0_10px_35px_rgba(240,82,142,0.08)] hover:border-[#F472A8] hover:shadow-[0_18px_45px_rgba(240,82,142,0.18)] hover:-translate-y-1 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF85B3] to-[#F0528E] flex items-center justify-center mb-6 shadow-[0_6px_20px_rgba(232,85,141,0.3)]">
                  <Sun className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#4A1936] mb-3">Spiritual Growth</h3>
                <p className="text-[#6E485C] mb-4">Awaken your inner peace, mindfulness, and higher purpose.</p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-[#5E3249]"><Zap className="w-4 h-4 text-[#E8558D]" /> Mindfulness &amp; meditation</li>
                  <li className="flex items-center gap-2 text-[#5E3249]"><Zap className="w-4 h-4 text-[#E8558D]" /> Inner peace &amp; clarity</li>
                  <li className="flex items-center gap-2 text-[#5E3249]"><Zap className="w-4 h-4 text-[#E8558D]" /> Soulful alignment</li>
                </ul>
                <Link href="/services/spiritual-growth" className="inline-flex items-center gap-2 text-[#C82869] font-semibold hover:text-[#9E1950] hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(180deg, #FFF1F6 0%, #FFE6F0 100%)' }}>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#4A1936] text-center mb-10 sm:mb-12">Why Choose Us</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-[#F9D2E0] shadow-sm hover:border-[#F472A8] hover:shadow-[0_12px_30px_rgba(240,82,142,0.14)] hover:-translate-y-1 transition-all duration-300 text-center">
                <div className="w-12 h-12 rounded-xl bg-[#FFE4EE] flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-[#E8558D]" />
                </div>
                <h3 className="text-[#4A1936] font-semibold mb-2">Private Community</h3>
                <p className="text-[#6E485C] text-sm">Join a community of like-minded individuals.</p>
              </div>
              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-[#F9D2E0] shadow-sm hover:border-[#F472A8] hover:shadow-[0_12px_30px_rgba(240,82,142,0.14)] hover:-translate-y-1 transition-all duration-300 text-center">
                <div className="w-12 h-12 rounded-xl bg-[#FFE4EE] flex items-center justify-center mx-auto mb-4">
                  <Video className="w-6 h-6 text-[#E8558D]" />
                </div>
                <h3 className="text-[#4A1936] font-semibold mb-2">Live Sessions</h3>
                <p className="text-[#6E485C] text-sm">Weekly live coaching calls with Q&A.</p>
              </div>
              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-[#F9D2E0] shadow-sm hover:border-[#F472A8] hover:shadow-[0_12px_30px_rgba(240,82,142,0.14)] hover:-translate-y-1 transition-all duration-300 text-center">
                <div className="w-12 h-12 rounded-xl bg-[#FFE4EE] flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-6 h-6 text-[#E8558D]" />
                </div>
                <h3 className="text-[#4A1936] font-semibold mb-2">Exclusive Content</h3>
                <p className="text-[#6E485C] text-sm">Access premium resources and materials.</p>
              </div>
              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-[#F9D2E0] shadow-sm hover:border-[#F472A8] hover:shadow-[0_12px_30px_rgba(240,82,142,0.14)] hover:-translate-y-1 transition-all duration-300 text-center">
                <div className="w-12 h-12 rounded-xl bg-[#FFE4EE] flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-6 h-6 text-[#E8558D]" />
                </div>
                <h3 className="text-[#4A1936] font-semibold mb-2">Flexible Scheduling</h3>
                <p className="text-[#6E485C] text-sm">Learn at your own pace, anytime.</p>
              </div>
              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-[#F9D2E0] shadow-sm hover:border-[#F472A8] hover:shadow-[0_12px_30px_rgba(240,82,142,0.14)] hover:-translate-y-1 transition-all duration-300 text-center">
                <div className="w-12 h-12 rounded-xl bg-[#FFE4EE] flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-[#E8558D]" />
                </div>
                <h3 className="text-[#4A1936] font-semibold mb-2">Secure Platform</h3>
                <p className="text-[#6E485C] text-sm">Your data is safe and protected.</p>
              </div>
              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-[#F9D2E0] shadow-sm hover:border-[#F472A8] hover:shadow-[0_12px_30px_rgba(240,82,142,0.14)] hover:-translate-y-1 transition-all duration-300 text-center">
                <div className="w-12 h-12 rounded-xl bg-[#FFE4EE] flex items-center justify-center mx-auto mb-4">
                  <Gem className="w-6 h-6 text-[#E8558D]" />
                </div>
                <h3 className="text-[#4A1936] font-semibold mb-2">Premium Quality</h3>
                <p className="text-[#6E485C] text-sm">World-class coaching experience.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(180deg, #FFE6F0 0%, #FFF7FA 100%)' }}>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-[#F7C6D8] relative overflow-hidden shadow-[0_20px_55px_rgba(240,82,142,0.15)]">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FFC2D9]/35 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#F9A8C6]/25 rounded-full blur-[70px] translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#FFF0F6] rounded-full mb-6 border border-[#F7C6D8]">
                  <span className="text-[#832B54] font-semibold">Begin Your Journey</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-[#4A1936] mb-4">
                  Ready to <span className="text-gradient-gold"> Transform</span> Your Life?
                </h2>
                
                <p className="text-[#6E485C] text-lg mb-8 max-w-lg mx-auto">
                  Join thousands of members who have transformed their lives with <span className="text-[#C82869] font-semibold">LOVE AND LIGHT TEJAL</span>.
                </p>
                
                <Link href="/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#FF75A8] via-[#F0528E] to-[#DB3375] text-white font-semibold rounded-full border border-white/40 shadow-[0_10px_30px_rgba(240,82,142,0.38)] hover:shadow-[0_14px_38px_rgba(240,82,142,0.55)] hover:scale-[1.03] transition-all duration-300">
                  Get Started Today
                  <ArrowRight className="w-5 h-5" />
                </Link>
                
                <div className="flex flex-wrap justify-center gap-6 mt-8">
                  <div className="flex items-center gap-2 text-[#6E485C]">
                    <CheckCircle className="w-4 h-4 text-[#E8558D]" />
                    <span className="text-sm">Free Consultation</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6E485C]">
                    <CheckCircle className="w-4 h-4 text-[#E8558D]" />
                    <span className="text-sm">Proven Results</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6E485C]">
                    <CheckCircle className="w-4 h-4 text-[#E8558D]" />
                    <span className="text-sm">Supportive Community</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
