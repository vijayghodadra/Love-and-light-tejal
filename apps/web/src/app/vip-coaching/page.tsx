import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, ArrowRight, Clock, Star, User, Calendar, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'VIP 1:1 Coaching | LOVE AND LIGHT TEJAL',
  description: 'Get personalized one-on-one coaching from our master coaches. Limited availability - apply now.',
};

const vipFeatures = [
  {
    icon: User,
    title: 'Personalized Coaching Plan',
    description: 'A customized roadmap tailored to your unique goals, challenges, and circumstances.',
  },
  {
    icon: Calendar,
    title: 'Flexible Scheduling',
    description: 'Book sessions at times that work for you. We accommodate your busy lifestyle.',
  },
  {
    icon: Shield,
    title: 'Priority Support',
    description: 'Direct access to your coach via email and WhatsApp between sessions.',
  },
];

const pricingOptions = [
  {
    name: 'VIP Single Session',
    price: 297,
    description: 'One 60-minute private session',
    features: [
      '1 x 60-minute 1:1 session',
      'Personalized action plan',
      'Session recording',
      'Email follow-up support',
    ],
    popular: false,
  },
  {
    name: 'VIP Monthly',
    price: 997,
    description: '4 private sessions per month',
    features: [
      '4 x 60-minute 1:1 sessions',
      'Personalized coaching plan',
      'WhatsApp support',
      'Resources & exercises',
      'Monthly progress review',
    ],
    popular: true,
  },
  {
    name: 'VIP 3-Month',
    price: 2497,
    description: 'Most popular for transformation',
    features: [
      '12 x 60-minute 1:1 sessions',
      'Complete transformation roadmap',
      'WhatsApp & email support',
      'All resources & materials',
      'Unlimited chat support',
      '2 x extended strategy sessions',
    ],
    popular: false,
  },
  {
    name: 'VIP 6-Month',
    price: 4497,
    description: 'Complete mastery program',
    features: [
      '24 x 60-minute 1:1 sessions',
      'Mastery curriculum',
      'Priority 24/7 support',
      'All resources & materials',
      'Quarterly deep-dive sessions',
      'Lifetime community access',
    ],
    popular: false,
  },
];

const benefits = [
  'Accelerated results compared to group programs',
  'Complete privacy and confidentiality',
  'Customized strategies for your specific situation',
  'Direct accountability to your coach',
  'Flexible scheduling that fits your lifestyle',
  'Ongoing support between sessions',
];

export default function VipCoachingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#F0528E]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-white/20 border border-white/35 backdrop-blur-sm text-white px-4 py-1 rounded-full text-sm font-semibold mb-6">
              LIMITED AVAILABILITY
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              VIP 1:1 Coaching
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Personalized transformation with direct access to our master coaches. 
              Limited spots available to ensure the highest quality support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#apply" className="btn-secondary">
                Apply Now
              </Link>
              <Link href="#pricing" className="bg-white/10 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why VIP Section */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              Why Choose VIP 1:1 Coaching?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Experience the most personalized and intensive coaching available
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {vipFeatures.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="w-16 h-16 bg-[#F0528E] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-[#F0528E]" />
                </div>
                <h3 className="font-heading text-xl text-[#E8558D] mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-8 text-center">
              Benefits of VIP Coaching
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F0528E] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-lg">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              VIP Coaching Packages
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Choose the package that fits your goals. All VIP packages include a complimentary discovery call.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingOptions.map((option) => (
              <div 
                key={option.name} 
                className={`card relative ${option.popular ? 'ring-2 ring-[#F0528E]' : ''}`}
              >
                {option.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#F0528E] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    MOST POPULAR
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-heading text-lg text-[#E8558D] mb-2">{option.name}</h3>
                  <p className="text-gray-500 text-sm mb-4">{option.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-heading text-[#E8558D]">£{option.price}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {option.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <CheckCircle className="w-5 h-5 text-[#F0528E] mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full ${option.popular ? 'btn-primary' : 'btn-outline'}`}>
                  Select Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
                Apply for VIP Access
              </h2>
              <p className="text-gray-600 text-lg">
                Due to limited availability, we invite you to apply for VIP coaching. 
                We'll review your application and schedule a discovery call.
              </p>
            </div>

            <form className="card space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">First Name</label>
                  <input type="text" className="input" placeholder="Enter your first name" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Last Name</label>
                  <input type="text" className="input" placeholder="Enter your last name" />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Email Address</label>
                <input type="email" className="input" placeholder="Enter your email" />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
                <input type="tel" className="input" placeholder="Enter your phone number" />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Which area would you like to focus on?</label>
                <select className="input">
                  <option value="">Select an area</option>
                  <option value="health">Health & Wellness</option>
                  <option value="relationships">Relationships</option>
                  <option value="wealth">Wealth & Career</option>
                  <option value="multiple">Multiple Areas</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">What are your main goals?</label>
                <textarea 
                  className="input" 
                  rows={4} 
                  placeholder="Tell us about your goals and what you hope to achieve through VIP coaching..."
                ></textarea>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">How did you hear about us?</label>
                <select className="input">
                  <option value="">Select an option</option>
                  <option value="google">Google Search</option>
                  <option value="social">Social Media</option>
                  <option value="referral">Friend or Colleague</option>
                  <option value="podcast">Podcast</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <button type="submit" className="btn-primary w-full">
                Submit Application
              </button>
              <p className="text-center text-gray-500 text-sm">
                We'll review your application and get back to you within 24-48 hours.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-[#E8558D] via-[#F472A8] to-[#F0528E] rounded-2xl p-6 sm:p-10 md:p-12 text-center">
            <h2 className="font-heading text-3xl md:text-4xl text-white mb-4">
              Ready for Personalized Transformation?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Apply now for VIP coaching and take your transformation to the next level.
            </p>
            <Link href="#apply" className="btn-secondary">
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
