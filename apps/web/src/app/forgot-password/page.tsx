import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Forgot Password | Premium Coaching',
  description: 'Reset your Premium Coaching account password.',
};

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-background-pearl">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-[#4B3F6B] rounded-lg flex items-center justify-center">
              <span className="text-white font-heading text-xl">P</span>
            </div>
          </Link>
          <h1 className="font-heading text-3xl text-[#4B3F6B] mb-2">Forgot Password?</h1>
          <p className="text-gray-600">No worries, we'll send you reset instructions.</p>
        </div>

        <div className="card">
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  className="input pl-10"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full">
              Reset Password
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/login" className="inline-flex items-center gap-2 text-gray-600 hover:text-[#4B3F6B]">
              <ArrowLeft className="w-4 h-4" />
              Back to login
            </Link>
          </div>
        </div>

        <div className="mt-8 p-6 bg-white rounded-xl shadow-premium">
          <h3 className="font-heading text-lg text-[#4B3F6B] mb-4 text-center">Need Help?</h3>
          <p className="text-gray-600 text-sm text-center mb-4">
            If you're having trouble resetting your password, please contact our support team.
          </p>
          <Link href="/contact" className="block text-center text-[#4B3F6B] font-medium hover:text-[#B8A9C9]">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
