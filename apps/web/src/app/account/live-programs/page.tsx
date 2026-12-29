import type { Metadata } from 'next';
import Link from 'next/link';
import { Play, Calendar, Users, Video, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'My Live Programs | Premium Coaching',
  description: 'View your enrolled live programs.',
};

const livePrograms = [
  {
    id: 1,
    title: '7-Day Relationship Reset',
    description: 'Intensive relationship transformation program.',
    startDate: 'March 15, 2026',
    endDate: 'March 22, 2026',
    progress: 0,
    sessions: 7,
    enrolled: 15,
    status: 'upcoming',
  },
];

export default function LiveProgramsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl text-[#E8558D] mb-2">My Live Programs</h1>
        <p className="text-gray-600">View your enrolled live programs</p>
      </div>

      {livePrograms.length === 0 ? (
        <div className="card text-center py-12">
          <Play className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="font-heading text-xl text-[#E8558D] mb-2">No Live Programs</h2>
          <p className="text-gray-600 mb-6">You haven't enrolled in any live programs yet.</p>
          <Link href="/shop/live-programs" className="btn-primary inline-flex items-center gap-2">
            Browse Live Programs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {livePrograms.map((program) => (
            <div key={program.id} className="card">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-heading text-xl text-[#E8558D] mb-1">{program.title}</h2>
                  <p className="text-gray-600">{program.description}</p>
                </div>
                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                  {program.status}
                </span>
              </div>

              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div className="bg-[#FDF4FF] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-[#E8558D]" />
                    <span className="text-sm text-gray-600">Start Date</span>
                  </div>
                  <p className="font-heading text-[#E8558D]">{program.startDate}</p>
                </div>
                <div className="bg-[#FDF4FF] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-[#E8558D]" />
                    <span className="text-sm text-gray-600">End Date</span>
                  </div>
                  <p className="font-heading text-[#E8558D]">{program.endDate}</p>
                </div>
                <div className="bg-[#FDF4FF] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Video className="w-4 h-4 text-[#E8558D]" />
                    <span className="text-sm text-gray-600">Sessions</span>
                  </div>
                  <p className="font-heading text-[#E8558D]">{program.sessions}</p>
                </div>
                <div className="bg-[#FDF4FF] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-[#E8558D]" />
                    <span className="text-sm text-gray-600">Enrolled</span>
                  </div>
                  <p className="font-heading text-[#E8558D]">{program.enrolled}</p>
                </div>
              </div>

              <button className="btn-primary inline-flex items-center gap-2">
                View Schedule <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
