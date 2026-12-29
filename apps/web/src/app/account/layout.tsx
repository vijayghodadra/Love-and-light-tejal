import type { Metadata } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Video, 
  Play, 
  BookOpen, 
  MessageSquare, 
  Calendar, 
  Download, 
  User,
  LogOut,
  ChevronRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'My Account | Premium Coaching',
  description: 'Manage your account and access your programs.',
};

const navigation = [
  { name: 'Dashboard', href: '/account/dashboard', icon: LayoutDashboard },
  { name: 'My Groups', href: '/account/my-groups', icon: Users },
  { name: 'Courses', href: '/account/courses', icon: Video },
  { name: 'Live Programs', href: '/account/live-programs', icon: Play },
  { name: 'Books', href: '/account/books', icon: BookOpen },
  { name: 'Community', href: '/account/community', icon: MessageSquare },
  { name: 'Sessions', href: '/account/sessions', icon: Calendar },
  { name: 'Downloads', href: '/account/downloads', icon: Download },
  { name: 'Profile', href: '/account/profile', icon: User },
];

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background-pearl">
      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-premium p-4 sm:p-6 lg:sticky lg:top-24">
              <div className="flex items-center gap-4 mb-4 lg:mb-6 pb-4 lg:pb-6 border-b">
                <div className="w-12 h-12 bg-[#E8558D] rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  JD
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-[#E8558D] truncate">John Doe</p>
                  <p className="text-sm text-gray-500 truncate">Premium Member</p>
                </div>
              </div>
              
              <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5 lg:space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`flex items-center gap-2.5 lg:gap-3 px-3 lg:px-4 py-2.5 lg:py-3 rounded-lg text-sm lg:text-base transition-colors ${
                        isActive
                          ? 'bg-[#E8558D] text-white'
                          : 'text-gray-700 hover:bg-[#FDF4FF]'
                      }`}
                    >
                      <item.icon className="w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 lg:mt-6 pt-4 lg:pt-6 border-t">
                <Link
                  href="/logout"
                  className="flex items-center gap-3 px-4 py-2.5 lg:py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
