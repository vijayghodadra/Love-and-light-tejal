import type { Metadata } from 'next';
import Link from 'next/link';
import { Users, Calendar, BookOpen, MessageSquare, Video, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'My Groups | Premium Coaching',
  description: 'View your group coaching programs.',
};

const groups = [
  {
    id: 1,
    name: 'Health Mastery - Cohort 12',
    program: 'Health Mastery',
    startDate: 'January 15, 2026',
    progress: 65,
    members: 15,
    nextSession: 'Tomorrow at 7:00 PM',
    status: 'active',
  },
  {
    id: 2,
    name: 'Wealth Mastery - Cohort 8',
    program: 'Wealth Mastery',
    startDate: 'February 1, 2026',
    progress: 40,
    members: 12,
    nextSession: 'Friday at 6:00 PM',
    status: 'active',
  },
];

export default function MyGroupsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl text-[#E8558D] mb-2">My Groups</h1>
        <p className="text-gray-600">View and manage your group coaching programs</p>
      </div>

      <div className="space-y-6">
        {groups.map((group) => (
          <div key={group.id} className="card">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-heading text-xl text-[#E8558D] mb-1">{group.name}</h2>
                <p className="text-gray-500">{group.program} • Started {group.startDate}</p>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                {group.status}
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-[#FDF4FF] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-[#E8558D]" />
                  <span className="text-sm text-gray-600">Members</span>
                </div>
                <p className="text-xl font-heading text-[#E8558D]">{group.members}</p>
              </div>
              <div className="bg-[#FDF4FF] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-[#E8558D]" />
                  <span className="text-sm text-gray-600">Next Session</span>
                </div>
                <p className="text-xl font-heading text-[#E8558D]">{group.nextSession}</p>
              </div>
              <div className="bg-[#FDF4FF] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <BookOpen className="w-4 h-4 text-[#E8558D]" />
                  <span className="text-sm text-gray-600">Progress</span>
                </div>
                <p className="text-xl font-heading text-[#E8558D]">{group.progress}%</p>
              </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
              <div className="bg-[#E8558D] h-2 rounded-full" style={{ width: `${group.progress}%` }}></div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/account/sessions" className="btn-primary inline-flex items-center gap-2">
                <Video className="w-4 h-4" />
                Join Session
              </Link>
              <Link href="/account/community" className="btn-outline inline-flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Community
              </Link>
              <Link href="/account/downloads" className="text-[#E8558D] hover:text-[#F0528E] inline-flex items-center gap-2 font-medium">
                View Materials <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
