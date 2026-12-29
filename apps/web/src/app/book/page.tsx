import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Clock, CheckCircle, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Book a Consultation | Premium Coaching',
  description: 'Schedule a free discovery call with our coaches.',
};

const consultationTypes = [
  {
    id: 'discovery',
    title: 'Free Discovery Call',
    duration: '15 minutes',
    price: 'Free',
    description: 'A quick call to discuss your goals and see if we\'re a good fit.',
    features: [
      'Discuss your goals',
      'Learn about our programs',
      'Get your questions answered',
      'No obligation',
    ],
  },
  {
    id: 'program-consultation',
    title: 'Program Consultation',
    duration: '30 minutes',
    price: 'Free',
    description: 'A more in-depth discussion about which program is right for you.',
    features: [
      'Goal assessment',
      'Program recommendations',
      'Pricing overview',
      'Next steps',
    ],
  },
  {
    id: 'vip-discovery',
    title: 'VIP Discovery Call',
    duration: '30 minutes',
    price: 'Free',
    description: 'For those interested in our VIP 1:1 coaching program.',
    features: [
      'VIP program details',
      'Coach introduction',
      'Custom roadmap',
      'Application process',
    ],
  },
];

const timeSlots = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
];

export default function BookPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#F0528E]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Book a Consultation
            </h1>
            <p className="text-xl text-white/90">
              Schedule a free discovery call with our expert coaches
            </p>
          </div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              Choose Your Consultation
            </h2>
            <p className="text-gray-600 text-lg">
              Select the type of consultation that best fits your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {consultationTypes.map((type) => (
              <div key={type.id} className="card">
                <div className="text-center mb-6">
                  <h3 className="font-heading text-xl text-[#E8558D] mb-2">{type.title}</h3>
                  <div className="flex items-center justify-center gap-2 text-gray-500 mb-4">
                    <Clock className="w-4 h-4" />
                    <span>{type.duration}</span>
                  </div>
                  <p className="text-3xl font-heading text-[#E8558D]">{type.price}</p>
                </div>
                <p className="text-gray-600 text-center mb-6">{type.description}</p>
                <ul className="space-y-3 mb-6">
                  {type.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#F0528E] flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="btn-primary w-full">
                  Select
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendar Booking */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-2xl text-[#E8558D] mb-8 text-center">
              Select a Date and Time
            </h2>

            <div className="card">
              {/* Calendar placeholder */}
              <div className="border-b pb-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <ArrowLeft className="w-5 h-5 text-gray-600 rotate-180" />
                  </button>
                  <h3 className="font-heading text-lg text-[#E8558D]">March 2026</h3>
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-xs font-medium text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                  {[...Array(35)].map((_, i) => {
                    const day = i - 5;
                    const isAvailable = day > 0 && day <= 31 && day !== 8 && day !== 15 && day !== 22;
                    const isSelected = day === 12;
                    return (
                      <button
                        key={i}
                        disabled={!isAvailable}
                        className={`py-2 rounded-lg text-sm ${
                          isSelected
                            ? 'bg-[#E8558D] text-white'
                            : isAvailable
                            ? 'hover:bg-[#FDF4FF] text-gray-700'
                            : 'text-gray-300 cursor-not-allowed'
                        }`}
                      >
                        {day > 0 && day <= 31 ? day : ''}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time slots */}
              <div>
                <h4 className="font-heading text-lg text-[#E8558D] mb-4">Available Times</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      className="py-2.5 sm:py-3 px-3 sm:px-4 border border-gray-200 rounded-lg text-sm sm:text-base text-gray-700 hover:border-[#E8558D] hover:text-[#E8558D] transition-colors"
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="mt-8 p-6 bg-[#FDF4FF] rounded-xl">
              <h4 className="font-heading text-lg text-[#E8558D] mb-4">Before You Book</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#F0528E]" />
                  <span>Have your questions ready</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#F0528E]" />
                  <span>Be in a quiet place for the call</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#F0528E]" />
                  <span>We'll send you a confirmation email</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-2xl text-[#E8558D] mb-4">
              Prefer to Email Instead?
            </h2>
            <p className="text-gray-600 mb-6">
              If you'd prefer to contact us by email, we'd be happy to help.
            </p>
            <Link href="/contact" className="btn-outline inline-flex items-center gap-2">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
