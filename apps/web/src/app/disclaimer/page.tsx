import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclaimer | Premium Coaching',
  description: 'Disclaimer for Premium Coaching.',
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-background-pearl">
      <div className="container-custom py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl text-[#E8558D] mb-8 text-center">Disclaimer</h1>
          
          <div className="card space-y-8">
            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">1. General Information</h2>
              <p className="text-gray-600 mb-4">
                The information provided on this website is for general informational and educational purposes only. It is not intended as a substitute for professional advice, diagnosis, or treatment.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">2. No Guarantees</h2>
              <p className="text-gray-600 mb-4">
                Results from our coaching programs, products, and services may vary. We do not guarantee any specific results. Success depends on individual effort, commitment, and circumstances.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">3. Health Disclaimer</h2>
              <p className="text-gray-600 mb-4">
                The content provided in our health and wellness programs is for educational purposes only. We are not medical professionals. Always consult with a qualified healthcare provider before making any changes to your diet, exercise, or health regimen.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">4. Financial Disclaimer</h2>
              <p className="text-gray-600 mb-4">
                Any financial information provided through our programs is for educational purposes only. We are not financial advisors. Past performance does not guarantee future results. Always consult with a qualified financial advisor before making investment decisions.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">5. Testimonials</h2>
              <p className="text-gray-600 mb-4">
                Testimonials and success stories presented on this website are individual experiences and results may vary. These testimonials are not intended to guarantee or predict future results.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">6. Third-Party Links</h2>
              <p className="text-gray-600 mb-4">
                Our website may contain links to third-party websites. We are not responsible for the content or practices of these websites.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl text-[#E8558D] mb-4">7. Contact Us</h2>
              <p className="text-gray-600">
                If you have any questions about this disclaimer, please contact us at support@premiumcoaching.com.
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
