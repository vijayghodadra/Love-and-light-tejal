import type { Metadata } from 'next';
import Link from 'next/link';
import { Users, Video, ShoppingCart, Star, TrendingUp, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Admin Dashboard | Premium Coaching',
  description: 'Admin dashboard for managing the platform.',
};

const stats = [
  { label: 'Total Users', value: '523', icon: Users, change: '+12%', color: 'bg-blue-100' },
  { label: 'Active Programs', value: '8', icon: Video, change: '+3', color: 'bg-green-100' },
  { label: 'Total Orders', value: '1,247', icon: ShoppingCart, change: '+18%', color: 'bg-purple-100' },
  { label: 'VIP Applications', value: '24', icon: Star, change: '+5', color: 'bg-amber-100' },
];

const recentOrders = [
  { id: 'ORD-001', user: 'Sarah M.', program: 'Health Mastery', amount: 1297, status: 'completed' },
  { id: 'ORD-002', user: 'James T.', program: 'Wealth Mastery', amount: 2197, status: 'completed' },
  { id: 'ORD-003', user: 'Emma R.', program: 'VIP Coaching', amount: 997, status: 'pending' },
  { id: 'ORD-004', user: 'Michael J.', program: 'Relationship Mastery', amount: 1297, status: 'completed' },
];

const upcomingSessions = [
  { id: 1, title: 'Health Mastery - Week 7', time: 'Tomorrow, 7:00 PM', attendees: 15 },
  { id: 2, title: 'Wealth Mastery - Week 5', time: 'Friday, 6:00 PM', attendees: 12 },
  { id: 3, title: 'VIP Session - John Doe', time: 'Saturday, 10:00 AM', attendees: 1 },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl text-[#E8558D] mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's an overview of your platform.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-[#E8558D]" />
              </div>
              <span className="text-green-600 text-sm font-medium flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-heading text-[#E8558D]">{stat.value}</p>
            <p className="text-gray-500 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders & Upcoming Sessions */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-xl text-[#E8558D]">Recent Orders</h2>
            <Link href="/admin/orders" className="text-[#E8558D] hover:text-[#F0528E] text-sm font-medium flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-3 border-b last:border-0">
                <div>
                  <p className="font-medium text-[#E8558D]">{order.user}</p>
                  <p className="text-sm text-gray-500">{order.program}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[#E8558D]">£{order.amount}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-xl text-[#E8558D]">Upcoming Sessions</h2>
            <Link href="/admin/sessions" className="text-[#E8558D] hover:text-[#F0528E] text-sm font-medium flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {upcomingSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between py-3 border-b last:border-0">
                <div>
                  <p className="font-medium text-[#E8558D]">{session.title}</p>
                  <p className="text-sm text-gray-500">{session.time}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[#E8558D]">{session.attendees}</p>
                  <p className="text-sm text-gray-500">attendees</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
