import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Premium Coaching',
  description: 'Privacy Policy for Premium Coaching.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background-pearl">
      <div className="container-custom py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl text-[#E8558D] mb-8 text-center">Privacy Policy</h1>
          
          <div className="card space-y-8">
            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">1. Introduction</h2>
              <p className="text-gray-600 mb-4">
                At Premium Coaching, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or purchase our products.
              </p>
              <p className="text-gray-600">
                Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">2. Information We Collect</h2>
              <p className="text-gray-600 mb-4">
                We may collect personal information that you voluntarily provide to us when you register on the Website, express an interest in obtaining information about us or our products and services, when you participate in activities on the Website, or otherwise when you contact us.
              </p>
              <p className="text-gray-600">
                This includes: Name, email address, phone number, payment information, and any other information you choose to provide.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">3. How We Use Your Information</h2>
              <p className="text-gray-600 mb-4">
                We use personal information collected via our Website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>To facilitate account creation and logon process</li>
                <li>To send administrative information to you</li>
                <li>To fulfill and manage your orders</li>
                <li>To post testimonials</li>
                <li>To request feedback</li>
                <li>To protect our Services</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">4. Sharing Your Information</h2>
              <p className="text-gray-600 mb-4">
                We only share information with the following third parties:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Data Storage Services</li>
                <li>Payment Processing</li>
                <li>Communication Services</li>
                <li>Analytics Services</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">5. Contact Us</h2>
              <p className="text-gray-600">
                If you have questions or comments about this policy, you may email us at support@premiumcoaching.com.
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
