import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, Search, Tag } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog | Premium Coaching',
  description: 'Tips, insights, and inspiration for your transformation journey.',
};

const blogPosts = [
  {
    id: 1,
    title: '5 Morning Habits That Transformed My Life',
    excerpt: 'Discover the morning routines that successful people use to start their day with energy and focus.',
    category: 'Health',
    date: 'March 10, 2026',
    readTime: '5 min read',
    image: 'bg-green-100',
  },
  {
    id: 2,
    title: 'The Secret to Building Deep Connections',
    excerpt: 'Learn the communication techniques that help high-achievers build lasting, meaningful relationships.',
    category: 'Relationships',
    date: 'March 8, 2026',
    readTime: '7 min read',
    image: 'bg-pink-100',
  },
  {
    id: 3,
    title: 'Money Mindset: How to Shift from Scarcity to Abundance',
    excerpt: 'Transform your relationship with money by adopting these powerful wealth mindset strategies.',
    category: 'Wealth',
    date: 'March 5, 2026',
    readTime: '6 min read',
    image: 'bg-amber-100',
  },
  {
    id: 4,
    title: 'Balancing Career and Personal Life as a Leader',
    excerpt: 'Essential strategies for maintaining work-life balance while pursuing ambitious goals.',
    category: 'Leadership',
    date: 'March 1, 2026',
    readTime: '8 min read',
    image: 'bg-purple-100',
  },
  {
    id: 5,
    title: 'The Power of Community in Achieving Your Goals',
    excerpt: 'Why having a support system is crucial for long-term success and how to build your tribe.',
    category: 'Community',
    date: 'February 25, 2026',
    readTime: '5 min read',
    image: 'bg-blue-100',
  },
  {
    id: 6,
    title: 'Nutrition Tips for High-Performing Professionals',
    excerpt: 'Fuel your body for peak performance with these simple but effective nutrition strategies.',
    category: 'Health',
    date: 'February 20, 2026',
    readTime: '6 min read',
    image: 'bg-green-100',
  },
];

const categories = ['All Posts', 'Health', 'Relationships', 'Wealth', 'Leadership', 'Community'];

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#E8558D] via-[#F472A8] to-[#F0528E]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Blog
            </h1>
            <p className="text-xl text-white/90">
              Tips, insights, and inspiration for your transformation journey
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-[#FDF4FF]">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === 'All Posts'
                      ? 'bg-[#E8558D] text-white'
                      : 'bg-white text-gray-700 hover:bg-[#E8558D] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            {/* Search */}
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search posts..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E8558D]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-background-pearl">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="card group cursor-pointer">
                <div className={`h-48 ${post.image} rounded-lg mb-6 flex items-center justify-center`}>
                  <Tag className="w-12 h-12 text-gray-400" />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold text-[#E8558D] bg-[#FDF4FF] px-2 py-1 rounded">
                    {post.category}
                  </span>
                </div>
                <h2 className="font-heading text-xl text-[#E8558D] mb-3 group-hover:text-[#F0528E] transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl text-[#E8558D] mb-4">
              Stay Updated
            </h2>
            <p className="text-gray-600 mb-8">
              Subscribe to our newsletter for the latest tips and insights.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 input"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-[#E8558D] via-[#F472A8] to-[#F0528E] rounded-2xl p-6 sm:p-10 md:p-12 text-center">
            <h2 className="font-heading text-3xl text-white mb-4">
              Want More Personalized Guidance?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Our coaching programs provide deeper transformation with expert support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/services" className="btn-secondary">
                Explore Programs
              </Link>
              <Link href="/contact" className="bg-white/10 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
