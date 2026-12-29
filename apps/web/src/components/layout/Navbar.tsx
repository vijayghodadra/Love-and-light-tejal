'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, User, LogOut, ChevronDown } from 'lucide-react';

const services = [
  { name: 'Health Mastery', href: '/services/health-mastery' },
  { name: 'Relationship Mastery', href: '/services/relationship-mastery' },
  { name: 'Wealth Mastery', href: '/services/wealth-mastery' },
  { name: 'Spiritual Growth', href: '/services/spiritual-growth' },
];

const shopItems = [
  { name: 'Books', href: '/book' },
  { name: 'Courses', href: '/shop/courses' },
  { name: 'Live Programs', href: '/shop/live-programs' },
];

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services', children: services },
  { name: 'VIP Coaching', href: '/vip-coaching' },
  { name: 'Shop', href: '/shop', children: shopItems },
  { name: 'Masterclass', href: '/masterclass' },
  { name: 'Blog', href: '/blog' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ firstName?: string; name?: string; email: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('accessToken');
        if (token) {
          const userData = localStorage.getItem('user');
          if (userData) {
            setUser(JSON.parse(userData));
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/');
  };

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-[#F7C6D8]/70 shadow-[0_4px_24px_rgba(240,82,142,0.08)]"
      style={{
        background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.80) 0%, rgba(255, 236, 244, 0.85) 50%, rgba(255, 255, 255, 0.80) 100%)',
      }}
      ref={dropdownRef}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-[0_4px_18px_rgba(240,82,142,0.22)] group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-300 overflow-hidden border-2 border-[#F5A8C4] bg-white p-1">
              <img src="/images/IMG_6356.PNG" alt="Logo" className="w-full h-full object-contain rounded-lg" />
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.children ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      onMouseEnter={() => item.children && setOpenDropdown(item.name)}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive(item.href) 
                        ? 'text-[#C82869] bg-[#FFE4EE] border border-[#F7B2CB] shadow-sm' 
                        : 'text-[#4A1936] hover:text-[#C82869] hover:bg-[#FFF0F6]'}`}
                    >
                      {item.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {(openDropdown === item.name) && (
                      <div 
                        className="absolute top-full left-0 mt-2 w-48 bg-white/95 backdrop-blur-xl rounded-xl shadow-[0_12px_36px_rgba(74,25,54,0.12)] border border-[#F7C6D8] py-2 animate-fade-in z-50"
                        onMouseLeave={() => setOpenDropdown(null)}
                      >
                        {item.children.map((child: any) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className={`flex items-center px-4 py-3 text-sm transition-colors ${isActive(child.href) 
                              ? 'text-[#C82869] bg-[#FFE4EE] font-medium' 
                              : 'text-[#5E3249] hover:bg-[#FFF0F6] hover:text-[#C82869]'}`}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive(item.href) 
                      ? 'text-[#C82869] bg-[#FFE4EE] border border-[#F7B2CB] shadow-sm' 
                      : 'text-[#4A1936] hover:text-[#C82869] hover:bg-[#FFF0F6]'}`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            {isLoading ? (
              <div className="w-32 h-10 bg-pink-100/80 animate-pulse rounded-lg" />
            ) : user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all duration-200 bg-white text-[#4A1936] hover:bg-[#FFF0F6] border border-[#F7C6D8] shadow-sm"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-[#FF75A8] to-[#DB3375] rounded-full flex items-center justify-center text-white shadow-sm">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="max-w-[120px] truncate">{user.firstName || user.name || user.email}</span>
                </button>

                {userMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-56 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-[#F7C6D8] py-2 animate-fade-in z-50">
                    <div className="px-4 py-3 border-b border-pink-100">
                      <p className="font-semibold text-[#4A1936]">{user.firstName || user.name || 'User'}</p>
                      <p className="text-sm text-[#8F697D] truncate">{user.email}</p>
                    </div>
                    <Link
                      href="/account/dashboard"
                      className="flex items-center gap-3 px-4 py-3 text-[#5E3249] hover:bg-[#FFF0F6] hover:text-[#C82869] transition-colors"
                    >
                      <User className="w-5 h-5 text-[#E8558D]" />
                      Dashboard
                    </Link>
                    <Link
                      href="/account/profile"
                      className="flex items-center gap-3 px-4 py-3 text-[#5E3249] hover:bg-[#FFF0F6] hover:text-[#C82869] transition-colors"
                    >
                      <User className="w-5 h-5 text-[#E8558D]" />
                      Profile
                    </Link>
                    <div className="border-t border-pink-100 mt-2 pt-2">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 text-rose-600 hover:bg-rose-50 transition-colors w-full"
                      >
                        <LogOut className="w-5 h-5" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="font-medium px-4 py-2 rounded-lg transition-all duration-200 text-[#4A1936] hover:text-[#C82869] hover:bg-[#FFF0F6]"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-6 py-2.5 bg-gradient-to-r from-[#FF75A8] via-[#F0528E] to-[#DB3375] text-white font-semibold rounded-xl border border-white/40 shadow-[0_6px_20px_rgba(240,82,142,0.35)] hover:shadow-[0_8px_26px_rgba(240,82,142,0.5)] hover:scale-105 transition-all duration-200"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg transition-colors text-[#4A1936] hover:bg-[#FFE4EE]"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden bg-white/95 backdrop-blur-xl shadow-xl border-t border-[#F7C6D8] transition-all duration-300 ${isOpen ? 'max-h-[calc(100vh-80px)] overflow-y-auto opacity-100' : 'max-h-0 overflow-hidden opacity-0'}`}
      >
        <div className="container-custom py-4 space-y-2">
          {navigation.map((item) => (
            <div key={item.name}>
              {item.children ? (
                <>
                  <button
                    onClick={() => toggleDropdown(item.name)}
                    className={`flex items-center justify-between w-full py-3 px-4 rounded-lg font-medium transition-colors ${isActive(item.href) 
                      ? 'text-[#C82869] bg-[#FFE4EE]' 
                      : 'text-[#4A1936] hover:bg-[#FFF0F6] hover:text-[#C82869]'}`}
                  >
                    <span>{item.name}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                  </button>
                  {openDropdown === item.name && (
                    <div className="ml-4 mt-1 space-y-1 border-l border-[#F7C6D8] pl-4">
                      {item.children.map((child: any) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          onClick={() => setIsOpen(false)}
                          className={`flex items-center py-2 px-4 rounded-lg text-sm transition-colors ${isActive(child.href) 
                            ? 'text-[#C82869] font-medium' 
                            : 'text-[#6E485C] hover:text-[#C82869]'}`}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between py-3 px-4 rounded-lg font-medium transition-colors ${isActive(item.href) 
                    ? 'text-[#C82869] bg-[#FFE4EE]' 
                    : 'text-[#4A1936] hover:bg-[#FFF0F6] hover:text-[#C82869]'}`}
                >
                  <span>{item.name}</span>
                </Link>
              )}
            </div>
          ))}
          <div className="pt-4 border-t border-pink-100 space-y-2">
            {user ? (
              <>
                <Link
                  href="/account/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="block py-3 px-4 font-medium text-[#4A1936] bg-[#FFF0F6] rounded-lg"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="block py-3 px-4 font-medium text-rose-600 w-full text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="block py-3 px-4 font-medium text-[#4A1936] hover:bg-[#FFF0F6] rounded-lg"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsOpen(false)}
                  className="block py-3 px-4 font-semibold text-white bg-gradient-to-r from-[#FF75A8] to-[#DB3375] rounded-lg text-center shadow-[0_4px_16px_rgba(240,82,142,0.35)]"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
