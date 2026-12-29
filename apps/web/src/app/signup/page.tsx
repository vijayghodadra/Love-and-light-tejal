'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, Eye, EyeOff, CheckCircle, ArrowRight } from 'lucide-react';
import { auth } from '@/lib/auth';

const benefits = [
  'Access to all your coaching programs',
  'Join our private community',
  'Track your progress',
  'Get exclusive content',
  'Book sessions easily',
];

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
        setError('Please fill in all fields');
        setIsLoading(false);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        setIsLoading(false);
        return;
      }

      if (formData.password.length < 8) {
        setError('Password must be at least 8 characters');
        setIsLoading(false);
        return;
      }

      const response = await auth.signup({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      });

      if (response.data.accessToken) {
        localStorage.setItem('accessToken', response.data.accessToken);
      }

      setSuccess(true);
      setTimeout(() => {
        router.push('/account/dashboard');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex pt-24 relative overflow-hidden">
      <div className="absolute inset-0 hero-bg"></div>
      
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#FFC2D9]/40 rounded-full blur-[110px] animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#F9A8C6]/30 rounded-full blur-[95px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-white/65 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="hidden lg:flex lg:w-1/2 relative z-10 items-center justify-center p-12">
        <div className="max-w-lg text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/85 backdrop-blur-md rounded-full mb-8 border border-[#F7C6D8] shadow-sm">
            <span className="text-[#832B54] font-medium">Transform Your Life</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl mb-6 text-[#4A1936] leading-tight">
            Start Your <span className="text-gradient-gold">Journey</span>
          </h2>
          <p className="text-[#6E485C] text-lg mb-10 max-w-md mx-auto">
            Join thousands of empowered women who have transformed their lives with LOVE AND LIGHT TEJAL.
          </p>
          
          <div className="space-y-4 max-w-sm mx-auto">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="flex items-center gap-4 bg-white/85 backdrop-blur-sm rounded-2xl p-4 hover:bg-white transition-all duration-300 border border-[#F9D2E0] shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#FF75A8] to-[#DB3375] flex items-center justify-center flex-shrink-0 shadow-sm">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <span className="text-[#4A1936] font-medium">{benefit}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-12 pt-8 border-t border-[#F7C6D8]">
            <div className="grid grid-cols-3 gap-4 sm:gap-8">
              <div className="text-center">
                <p className="text-4xl font-bold text-gradient-gold">10K+</p>
                <p className="text-[#8F697D] mt-1">Women</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-gradient-gold">50+</p>
                <p className="text-[#8F697D] mt-1">Programs</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-gradient-gold">4.9</p>
                <p className="text-[#8F697D] mt-1">Rating</p>
              </div>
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
              Create <span className="text-gradient-gold">Account</span>
            </h1>
            <p className="text-[#6E485C] text-lg">Start your transformation journey today</p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-[#F7C6D8] shadow-[0_20px_50px_rgba(240,82,142,0.12)]">
            <form className="space-y-5" onSubmit={handleSubmit}>
              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl text-sm">
                  Account created successfully! Redirecting...
                </div>
              )}
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#4A1936] font-medium mb-2 text-sm">First Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A57A8E]" />
                    <input
                      type="text"
                      className="w-full pl-12 pr-4 py-3.5 bg-[#FFF9FB] border-2 border-[#F7C6D8] rounded-xl text-[#4A1936] placeholder-[#A57A8E] focus:outline-none focus:border-[#E8558D] focus:ring-2 focus:ring-[#E8558D]/20 transition-all"
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[#4A1936] font-medium mb-2 text-sm">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3.5 bg-[#FFF9FB] border-2 border-[#F7C6D8] rounded-xl text-[#4A1936] placeholder-[#A57A8E] focus:outline-none focus:border-[#E8558D] focus:ring-2 focus:ring-[#E8558D]/20 transition-all"
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>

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
                    placeholder="Create a password"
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
                <p className="text-xs text-[#8F697D] mt-1">Must be at least 8 characters</p>
              </div>

              <div>
                <label className="block text-[#4A1936] font-medium mb-2 text-sm">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A57A8E]" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    className="w-full pl-12 pr-12 py-3.5 bg-[#FFF9FB] border-2 border-[#F7C6D8] rounded-xl text-[#4A1936] placeholder-[#A57A8E] focus:outline-none focus:border-[#E8558D] focus:ring-2 focus:ring-[#E8558D]/20 transition-all"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A57A8E] hover:text-[#4A1936] transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input type="checkbox" id="terms" className="mt-1 rounded text-[#E8558D] focus:ring-[#E8558D] bg-white border-[#F7C6D8]" />
                <label htmlFor="terms" className="text-sm text-[#6E485C]">
                  I agree to the{' '}
                  <Link href="/terms-of-service" className="text-[#C82869] hover:text-[#9E1950] font-medium">
                    Terms
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy-policy" className="text-[#C82869] hover:text-[#9E1950] font-medium">
                    Privacy Policy
                  </Link>
                </label>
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
                    Creating account...
                  </span>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-[#6E485C]">
                Already have an account?{' '}
                <Link href="/login" className="text-[#C82869] font-semibold hover:text-[#9E1950]">
                  Login
                </Link>
              </p>
            </div>
          </div>
          
          <p className="text-center text-[#8F697D] text-sm mt-6">
            By signing up, you agree to receive updates and newsletters
          </p>
        </div>
      </div>
    </div>
  );
}
