import type { Metadata } from 'next';
import Link from 'next/link';
import { Users, Video, Play, BookOpen, Calendar, ArrowRight, Clock, Star, MessageSquare } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Dashboard | Premium Coaching',
  description: 'Your Premium Coaching dashboard.',
};

const stats = [
  { label: 'Active Programs', value: '2', icon: Users },
  { label: 'Completed Sessions', value: '12', icon: Video },
  { label: 'Upcoming Sessions', value: '3', icon: Calendar },
  { label: 'Community Posts', value: '8', icon: MessageSquare },
];

const activePrograms = [
  {
    id: 1,
    title: 'Health Mastery',
    subtitle: 'Transformation Package',
    progress: 65,
    nextSession: 'Tomorrow at 7:00 PM',
    image: 'bg-green-100',
  },
  {
    id: 2,
    title: 'Wealth Mastery',
    subtitle: '3-Month Program',
    progress: 40,
    nextSession: 'Friday at 6:00 PM',
    image: 'bg-amber-100',
  },
];

const upcomingSessions = [
  {
    id: 1,
    title: 'Health Mastery - Week 7',
    date: 'Tomorrow',
    time: '7:00 PM',
    type: 'Group Coaching',
  },
  {
    id: 2,
    title: 'Wealth Mastery - Week 5',
    date: 'Friday',
    time: '6:00 PM',
    type: 'Group Coaching',
  },
  {
    id: 3,
    title: 'VIP Session with Coach',
    date: 'Saturday',
    time: '10:00 AM',
    type: '1:1 Session',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#E8558D] via-[#F472A8] to-[#F0528E] rounded-2xl p-8 text-white">
        <h1 className="font-heading text-3xl mb-2">Welcome back, John!</h1>
        <p className="text-white/90">Continue your transformation journey. You're doing great!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#FDF4FF] rounded-lg flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-[#E8558D]" />
              </div>
              <div>
                <p className="text-2xl font-heading text-[#E8558D]">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Programs */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-xl text-[#E8558D]">Active Programs</h2>
          <Link href="/account/my-groups" className="text-[#E8558D] hover:text-[#F0528E] text-sm font-medium flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {activePrograms.map((program) => (
            <div key={program.id} className="card">
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 ${program.image} rounded-lg flex items-center justify-center`}>
                  <BookOpen className="w-8 h-8 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-lg text-[#E8558D]">{program.title}</h3>
                  <p className="text-sm text-gray-500">{program.subtitle}</p>
                  <div className="mt-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-[#E8558D]">{program.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-[#E8558D] h-2 rounded-full" style={{ width: `${program.progress}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{program.nextSession}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Sessions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-xl text-[#E8558D]">Upcoming Sessions</h2>
          <Link href="/account/sessions" className="text-[#E8558D] hover:text-[#F0528E] text-sm font-medium flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="card">
          <div className="space-y-4">
            {upcomingSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between py-3 border-b last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#FDF4FF] rounded-lg flex items-center justify-center">
                    <Video className="w-6 h-6 text-[#E8558D]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#E8558D]">{session.title}</h4>
                    <p className="text-sm text-gray-500">{session.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[#E8558D]">{session.date}</p>
                  <p className="text-sm text-gray-500">{session.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-heading text-xl text-[#E8558D] mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/account/community" className="card hover:border-[#E8558D] border-2 border-transparent text-center">
            <MessageSquare className="w-8 h-8 text-[#E8558D] mx-auto mb-2" />
            <p className="font-medium text-[#E8558D]">Visit Community</p>
          </Link>
          <Link href="/account/downloads" className="card hover:border-[#E8558D] border-2 border-transparent text-center">
            <Play className="w-8 h-8 text-[#E8558D] mx-auto mb-2" />
            <p className="font-medium text-[#E8558D]">Watch Recordings</p>
          </Link>
          <Link href="/book" className="card hover:border-[#E8558D] border-2 border-transparent text-center">
            <Calendar className="w-8 h-8 text-[#E8558D] mx-auto mb-2" />
            <p className="font-medium text-[#E8558D]">Book Session</p>
          </Link>
          <Link href="/account/profile" className="card hover:border-[#E8558D] border-2 border-transparent text-center">
            <Star className="w-8 h-8 text-[#E8558D] mx-auto mb-2" />
            <p className="font-medium text-[#E8558D]">Update Profile</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
