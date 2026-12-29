import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | Premium Coaching',
  description: 'Terms of Service for Premium Coaching.',
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background-pearl">
      <div className="container-custom py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl text-[#E8558D] mb-8 text-center">Terms of Service</h1>
          
          <div className="card space-y-8">
            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-600 mb-4">
                By accessing and using the Premium Coaching website, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">2. Use License</h2>
              <p className="text-gray-600 mb-4">
                Permission is granted to temporarily use Premium Coaching's website for personal, non-commercial transitory viewing only.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">3. User Account</h2>
              <p className="text-gray-600 mb-4">
                You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">4. Coaching Services</h2>
              <p className="text-gray-600 mb-4">
                Our coaching services are provided for educational and informational purposes only. Results may vary and are not guaranteed.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">5. Payment and Refunds</h2>
              <p className="text-gray-600 mb-4">
                All payments are processed securely through Stripe. Refund policies vary by product and are outlined in our Refund Policy.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">6. Limitation of Liability</h2>
              <p className="text-gray-600 mb-4">
                Premium Coaching shall not be liable for any indirect, incidental, special, consequential or punitive damages resulting from your use of the website.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">7. Contact Information</h2>
              <p className="text-gray-600">
                For questions about these terms, please contact us at support@premiumcoaching.com.
              </p>
            </section>

            <section>
              <p className="text-gray-500 text-sm">
                Last updated: March 2026
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
