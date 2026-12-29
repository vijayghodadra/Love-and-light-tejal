import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#FFF3F8] to-[#FCE0EC] text-[#4A1936] pt-16 pb-8 border-t border-[#F7C6D8]">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FF75A8] to-[#DB3375] rounded-lg flex items-center justify-center shadow-[0_4px_14px_rgba(240,82,142,0.3)]">
                <span className="text-white font-heading text-xl">T</span>
              </div>
              <span className="font-heading text-xl text-[#4A1936]">LOVE AND LIGHT TEJAL</span>
            </div>
            <p className="text-[#6E485C] mb-6">
              Transforming lives through expert group coaching for high-achieving professionals.
              Unlock your full potential in health, relationships, and wealth.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white text-[#C82869] border border-[#F7C6D8] rounded-full flex items-center justify-center shadow-sm hover:bg-gradient-to-r hover:from-[#FF75A8] hover:to-[#DB3375] hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white text-[#C82869] border border-[#F7C6D8] rounded-full flex items-center justify-center shadow-sm hover:bg-gradient-to-r hover:from-[#FF75A8] hover:to-[#DB3375] hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white text-[#C82869] border border-[#F7C6D8] rounded-full flex items-center justify-center shadow-sm hover:bg-gradient-to-r hover:from-[#FF75A8] hover:to-[#DB3375] hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white text-[#C82869] border border-[#F7C6D8] rounded-full flex items-center justify-center shadow-sm hover:bg-gradient-to-r hover:from-[#FF75A8] hover:to-[#DB3375] hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xl mb-6 text-[#4A1936]">Programs</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services/health-mastery" className="text-[#6E485C] hover:text-[#C82869] transition-colors">
                  Health Mastery
                </Link>
              </li>
              <li>
                <Link href="/services/relationship-mastery" className="text-[#6E485C] hover:text-[#C82869] transition-colors">
                  Relationship Mastery
                </Link>
              </li>
              <li>
                <Link href="/services/wealth-mastery" className="text-[#6E485C] hover:text-[#C82869] transition-colors">
                  Wealth Mastery
                </Link>
              </li>
              <li>
                <Link href="/services/spiritual-growth" className="text-[#6E485C] hover:text-[#C82869] transition-colors">
                  Spiritual Growth
                </Link>
              </li>
              <li>
                <Link href="/vip-coaching" className="text-[#6E485C] hover:text-[#C82869] transition-colors">
                  VIP Coaching
                </Link>
              </li>
              <li>
                <Link href="/masterclass" className="text-[#6E485C] hover:text-[#C82869] transition-colors">
                  Free Masterclass
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xl mb-6 text-[#4A1936]">Shop</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/book" className="text-[#6E485C] hover:text-[#C82869] transition-colors">
                  Books
                </Link>
              </li>
              <li>
                <Link href="/shop/courses" className="text-[#6E485C] hover:text-[#C82869] transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/shop/live-programs" className="text-[#6E485C] hover:text-[#C82869] transition-colors">
                  Live Programs
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-[#6E485C] hover:text-[#C82869] transition-colors">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xl mb-6 text-[#4A1936]">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#E8558D] mt-0.5" />
                <span className="text-[#6E485C]">support@premiumcoaching.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#E8558D] mt-0.5" />
                <span className="text-[#6E485C]">+44 20 7123 4567</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E8558D] mt-0.5" />
                <span className="text-[#6E485C]">
                  123 Coaching Street<br />
                  London, UK
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#F7C6D8] mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#8F697D] text-sm">
              © {currentYear} LOVE AND LIGHT TEJAL. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy-policy" className="text-[#8F697D] hover:text-[#C82869] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="text-[#8F697D] hover:text-[#C82869] transition-colors">
                Terms of Service
              </Link>
              <Link href="/refund-policy" className="text-[#8F697D] hover:text-[#C82869] transition-colors">
                Refund Policy
              </Link>
              <Link href="/disclaimer" className="text-[#8F697D] hover:text-[#C82869] transition-colors">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
