import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Policy | Premium Coaching',
  description: 'Refund Policy for Premium Coaching.',
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-background-pearl">
      <div className="container-custom py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl text-[#E8558D] mb-8 text-center">Refund Policy</h1>
          
          <div className="card space-y-8">
            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">1. Digital Products</h2>
              <p className="text-gray-600 mb-4">
                Due to the digital nature of our products (e-books, courses), all sales are final once the product has been accessed or downloaded. We offer a 14-day money-back guarantee for digital products if you have not accessed the content.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">2. Group Coaching Programs</h2>
              <p className="text-gray-600 mb-4">
                For our group coaching programs, we offer the following refund policy:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Full refund within 7 days of purchase (no questions asked)</li>
                <li>50% refund within 14 days of purchase</li>
                <li>No refunds after 14 days or after the second session, whichever comes first</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">3. VIP Coaching</h2>
              <p className="text-gray-600 mb-4">
                For VIP 1:1 coaching sessions:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Full refund if cancelled at least 48 hours before your session</li>
                <li>No refund for cancellations made less than 48 hours before your session</li>
                <li>Rescheduling is available free of charge with at least 24 hours notice</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">4. Live Programs</h2>
              <p className="text-gray-600 mb-4">
                For our live cohort-based programs:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Full refund up to 7 days before the program start date</li>
                <li>50% refund 3-7 days before the program start date</li>
                <li>No refunds within 3 days of the program start date</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">5. How to Request a Refund</h2>
              <p className="text-gray-600 mb-4">
                To request a refund, please contact our support team at support@premiumcoaching.com with your order details. Refunds are typically processed within 5-10 business days.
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
