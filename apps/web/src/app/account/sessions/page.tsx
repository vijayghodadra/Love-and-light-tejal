import type { Metadata } from 'next';
import Link from 'next/link';
import { Video, Calendar, Clock, Play, ArrowRight, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Sessions | Premium Coaching',
  description: 'View your upcoming and past sessions.',
};

const upcomingSessions = [
  {
    id: 1,
    title: 'Health Mastery - Week 7',
    program: 'Health Mastery',
    date: 'Tomorrow',
    time: '7:00 PM',
    type: 'Group Coaching',
    duration: '60 min',
    coach: 'Coach Jane',
  },
  {
    id: 2,
    title: 'Wealth Mastery - Week 5',
    program: 'Wealth Mastery',
    date: 'Friday',
    time: '6:00 PM',
    type: 'Group Coaching',
    duration: '60 min',
    coach: 'Coach John',
  },
  {
    id: 3,
    title: 'VIP Session',
    program: 'VIP Coaching',
    date: 'Saturday',
    time: '10:00 AM',
    type: '1:1 Session',
    duration: '60 min',
    coach: 'Coach John',
  },
];

const pastSessions = [
  {
    id: 1,
    title: 'Health Mastery - Week 6',
    program: 'Health Mastery',
    date: 'Last Week',
    duration: '60 min',
    recording: true,
  },
  {
    id: 2,
    title: 'Wealth Mastery - Week 4',
    program: 'Wealth Mastery',
    date: 'Last Week',
    duration: '60 min',
    recording: true,
  },
  {
    id: 3,
    title: 'Health Mastery - Week 5',
    program: 'Health Mastery',
    date: '2 weeks ago',
    duration: '60 min',
    recording: true,
  },
];

export default function SessionsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl text-[#E8558D] mb-2">Sessions</h1>
        <p className="text-gray-600">View your upcoming and past sessions</p>
      </div>

      {/* Upcoming Sessions */}
      <div>
        <h2 className="font-heading text-xl text-[#E8558D] mb-4">Upcoming Sessions</h2>
        <div className="space-y-4">
          {upcomingSessions.map((session) => (
            <div key={session.id} className="card">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E8558D] bg-opacity-10 rounded-lg flex items-center justify-center">
                    <Video className="w-6 h-6 text-[#E8558D]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-[#E8558D]">{session.title}</h3>
                    <p className="text-gray-500 text-sm">{session.program} • {session.type}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {session.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {session.time}
                      </span>
                      <span>with {session.coach}</span>
                    </div>
                  </div>
                </div>
                <button className="btn-primary inline-flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  Join Session
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Past Sessions */}
      <div>
        <h2 className="font-heading text-xl text-[#E8558D] mb-4">Past Sessions</h2>
        <div className="space-y-4">
          {pastSessions.map((session) => (
            <div key={session.id} className="card">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Play className="w-6 h-6 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-[#E8558D]">{session.title}</h3>
                    <p className="text-gray-500 text-sm">{session.program}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {session.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {session.duration}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="btn-outline inline-flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  Watch Recording
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
