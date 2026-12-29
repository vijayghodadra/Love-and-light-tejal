import type { Metadata } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Video, 
  Calendar, 
  ShoppingCart, 
  FileText,
  Star,
  MessageSquare,
  Settings,
  LogOut,
  ChevronRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Admin Dashboard | Premium Coaching',
  description: 'Admin dashboard for managing the platform.',
};

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Programs', href: '/admin/programs', icon: Video },
  { name: 'Cohorts', href: '/admin/cohorts', icon: Calendar },
  { name: 'Sessions', href: '/admin/sessions', icon: Video },
  { name: 'Products', href: '/admin/products', icon: ShoppingCart },
  { name: 'Orders', href: '/admin/orders', icon: FileText },
  { name: 'VIP Applications', href: '/admin/vip-applications', icon: Star },
  { name: 'Leads', href: '/admin/leads', icon: MessageSquare },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex flex-col lg:flex-row">
        {/* Mobile Admin Nav */}
        <div className="lg:hidden bg-[#E8558D] text-white px-4 py-3 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 min-w-max">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#F0528E] text-white font-semibold'
                      : 'text-white/85 hover:bg-white/15'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-[#E8558D] min-h-screen fixed left-0 top-20 bottom-0 overflow-y-auto">
          <div className="p-6">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-[#F0528E] rounded-lg flex items-center justify-center">
                <span className="text-white font-heading text-xl">P</span>
              </div>
              <span className="font-heading text-xl text-white">Admin</span>
            </Link>
            
            <nav className="space-y-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#F0528E] text-white'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 pt-8 border-t border-white/10">
              <Link
                href="/logout"
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-4 sm:p-6 lg:p-8 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
