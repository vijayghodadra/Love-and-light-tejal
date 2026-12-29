import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us | Premium Coaching',
  description: 'Get in touch with our team. We\'re here to help with your questions about our coaching programs.',
};

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    details: 'support@premiumcoaching.com',
    description: 'We\'ll respond within 24 hours',
  },
  {
    icon: Phone,
    title: 'Phone',
    details: '+44 20 7123 4567',
    description: 'Mon-Fri, 9am-6pm GMT',
  },
  {
    icon: MapPin,
    title: 'Office',
    details: '123 Coaching Street, London, UK',
    description: 'By appointment only',
  },
  {
    icon: Clock,
    title: 'Response Time',
    details: 'Within 24 hours',
    description: 'We\'re here to help',
  },
];

const faqs = [
  {
    question: 'How do I choose the right program?',
    answer: 'We offer a free consultation to help you determine which program best fits your goals. Simply book a call using the calendar below.',
  },
  {
    question: 'What if I need to cancel or reschedule?',
    answer: 'We understand that plans change. Contact us at least 48 hours before your session for a full refund or to reschedule.',
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes! We offer flexible payment plans for all our programs. Contact us to discuss options.',
  },
  {
    question: 'Can I upgrade my program later?',
    answer: 'Absolutely! You can upgrade to a higher tier at any time. We\'ll prorate the cost of your remaining time.',
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#F0528E]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-white/90">
              We're here to help. Get in touch with any questions about our programs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="card text-center">
                <div className="w-16 h-16 bg-[#F0528E] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-8 h-8 text-[#F0528E]" />
                </div>
                <h3 className="font-heading text-lg text-[#E8558D] mb-2">{info.title}</h3>
                <p className="text-[#E8558D] font-medium mb-1">{info.details}</p>
                <p className="text-gray-500 text-sm">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <h2 className="font-heading text-2xl text-[#E8558D] mb-6">
                  Send Us a Message
                </h2>
                <form className="space-y-6">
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
                    <label className="block text-gray-700 font-medium mb-2">Subject</label>
                    <select className="input">
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="programs">Program Information</option>
                      <option value="support">Technical Support</option>
                      <option value="billing">Billing Question</option>
                      <option value="partnerships">Partnerships</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Message</label>
                    <textarea 
                      className="input" 
                      rows={5} 
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="font-heading text-2xl text-[#E8558D] mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-6">
                  {faqs.map((faq, index) => (
                    <div key={index} className="card">
                      <h3 className="font-heading text-lg text-[#E8558D] mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Quick Contact Options */}
                <div className="mt-8 p-6 bg-[#FDF4FF] rounded-xl">
                  <h3 className="font-heading text-lg text-[#E8558D] mb-4">
                    Other Ways to Reach Us
                  </h3>
                  <div className="space-y-3">
                    <a href="#" className="flex items-center gap-3 text-gray-700 hover:text-[#E8558D]">
                      <Mail className="w-5 h-5 text-[#F0528E]" />
                      <span>support@premiumcoaching.com</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 text-gray-700 hover:text-[#E8558D]">
                      <Phone className="w-5 h-5 text-[#F0528E]" />
                      <span>+44 20 7123 4567</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl text-[#E8558D] mb-4">
              Prefer to Book a Call?
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Schedule a free 15-minute discovery call to discuss your goals and see if we're a good fit.
            </p>
            <Link href="/book" className="btn-primary inline-flex items-center gap-2">
              Book a Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
