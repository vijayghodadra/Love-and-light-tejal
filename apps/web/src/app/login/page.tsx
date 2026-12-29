'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { auth } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!formData.email || !formData.password) {
        setError('Please fill in all fields');
        setIsLoading(false);
        return;
      }

      const response = await auth.login({
        email: formData.email,
        password: formData.password,
      });

      if (response.data.accessToken) {
        localStorage.setItem('accessToken', response.data.accessToken);
      }

      router.push('/account/dashboard');
    } catch (err: any) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex pt-24 relative overflow-hidden">
      <div className="absolute inset-0 hero-bg"></div>
      
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FFC2D9]/40 rounded-full blur-[110px] animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#F9A8C6]/30 rounded-full blur-[95px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="hidden lg:flex lg:w-1/2 relative z-10 items-center justify-center p-12">
        <div className="max-w-lg text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/85 backdrop-blur-md rounded-full mb-8 border border-[#F7C6D8] shadow-sm">
            <span className="text-[#832B54] font-medium">Welcome Back</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl mb-6 text-[#4A1936] leading-tight">
            Continue Your <span className="text-gradient-gold">Journey</span>
          </h2>
          <p className="text-[#6E485C] text-lg mb-10 max-w-md mx-auto">
            Access your personalized coaching programs, community, and exclusive content.
          </p>
          
          <div className="space-y-4 max-w-sm mx-auto">
            <div className="flex items-center gap-4 bg-white/85 backdrop-blur-sm rounded-2xl p-4 border border-[#F9D2E0] shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#FF75A8] to-[#DB3375] flex items-center justify-center shadow-sm">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <span className="text-[#4A1936] font-medium">Access Coaching Programs</span>
            </div>
            <div className="flex items-center gap-4 bg-white/85 backdrop-blur-sm rounded-2xl p-4 border border-[#F9D2E0] shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#FF75A8] to-[#DB3375] flex items-center justify-center shadow-sm">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <span className="text-[#4A1936] font-medium">Join Private Community</span>
            </div>
            <div className="flex items-center gap-4 bg-white/85 backdrop-blur-sm rounded-2xl p-4 border border-[#F9D2E0] shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#FF75A8] to-[#DB3375] flex items-center justify-center shadow-sm">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-[#4A1936] font-medium">Watch Live Sessions</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FF75A8] via-[#F0528E] to-[#DB3375] rounded-2xl flex items-center justify-center shadow-[0_8px_24px_rgba(240,82,142,0.35)] group-hover:scale-105 transition-transform duration-300">
                <span className="text-white text-3xl">T</span>
              </div>
            </Link>
            
            <h1 className="text-4xl md:text-5xl text-[#4A1936] mb-3">
              Welcome <span className="text-gradient-gold">Back</span>
            </h1>
            <p className="text-[#6E485C] text-lg">Login to continue your transformation</p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-[#F7C6D8] shadow-[0_20px_50px_rgba(240,82,142,0.12)]">
            <form className="space-y-5" onSubmit={handleSubmit}>
              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-[#4A1936] font-medium mb-2 text-sm">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A57A8E]" />
                  <input
                    type="email"
                    className="w-full pl-12 pr-4 py-3.5 bg-[#FFF9FB] border-2 border-[#F7C6D8] rounded-xl text-[#4A1936] placeholder-[#A57A8E] focus:outline-none focus:border-[#E8558D] focus:ring-2 focus:ring-[#E8558D]/20 transition-all"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#4A1936] font-medium mb-2 text-sm">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A57A8E]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    className="w-full pl-12 pr-12 py-3.5 bg-[#FFF9FB] border-2 border-[#F7C6D8] rounded-xl text-[#4A1936] placeholder-[#A57A8E] focus:outline-none focus:border-[#E8558D] focus:ring-2 focus:ring-[#E8558D]/20 transition-all"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A57A8E] hover:text-[#4A1936] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded text-[#E8558D] focus:ring-[#E8558D] bg-white border-[#F7C6D8]" />
                  <span className="text-sm text-[#6E485C]">Remember me</span>
                </label>
                <Link href="/forgot-password" className="text-sm text-[#C82869] hover:text-[#9E1950] font-medium">
                  Forgot password?
                </Link>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-[#FF75A8] via-[#F0528E] to-[#DB3375] text-white font-semibold rounded-full border border-white/40 shadow-[0_8px_28px_rgba(240,82,142,0.35)] hover:shadow-[0_12px_36px_rgba(240,82,142,0.5)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Logging in...
                  </span>
                ) : (
                  <>
                    Login
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-[#6E485C]">
                Don't have an account?{' '}
                <Link href="/signup" className="text-[#C82869] font-semibold hover:text-[#9E1950]">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
