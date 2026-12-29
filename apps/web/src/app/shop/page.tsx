import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Shop | LOVE AND LIGHT TEJAL',
  description: 'Browse our collection of books, courses, and live programs for your transformation.',
};

export default function ShopPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20" style={{ background: 'linear-gradient(135deg, #FFFFFF 0%, #FFE4EE 60%, #FAD2E1 100%)' }}>
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#4A1936] mb-6">
              Shop
            </h1>
            <p className="text-xl text-[#6E485C]">
              Browse our collection of books, courses, and live programs
            </p>
          </div>
        </div>
      </section>

      {/* Shop Categories */}
      <section className="py-20" style={{ background: '#FFF9FB' }}>
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/book" className="card group bg-white border border-[#F9D2E0] shadow-[0_10px_30px_rgba(240,82,142,0.08)]">
              <h3 className="font-heading text-2xl text-[#4A1936] mb-3 group-hover:text-[#C82869] transition-colors">
                Books
              </h3>
              <p className="text-[#6E485C] mb-6">Explore our collection of transformative books</p>
              <span className="text-[#C82869] flex items-center gap-2 font-semibold">
                Browse <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            
            <Link href="/shop/courses" className="card group bg-white border border-[#F9D2E0] shadow-[0_10px_30px_rgba(240,82,142,0.08)]">
              <h3 className="font-heading text-2xl text-[#4A1936] mb-3 group-hover:text-[#C82869] transition-colors">
                Self-Paced Courses
              </h3>
              <p className="text-[#6E485C] mb-6">Learn at your own pace with video courses</p>
              <span className="text-[#C82869] flex items-center gap-2 font-semibold">
                Browse <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            
            <Link href="/shop/live-programs" className="card group bg-white border border-[#F9D2E0] shadow-[0_10px_30px_rgba(240,82,142,0.08)]">
              <h3 className="font-heading text-2xl text-[#4A1936] mb-3 group-hover:text-[#C82869] transition-colors">
                Live Programs
              </h3>
              <p className="text-[#6E485C] mb-6">Join our live coaching programs</p>
              <span className="text-[#C82869] flex items-center gap-2 font-semibold">
                Browse <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
