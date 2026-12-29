import type { Metadata } from 'next';
import Link from 'next/link';
import { Video, Play, Clock, CheckCircle, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'My Courses | Premium Coaching',
  description: 'View your self-paced courses.',
};

const courses = [
  {
    id: 1,
    title: 'Wealth Mindset Mastery',
    description: 'Transform your relationship with money and create abundance.',
    progress: 75,
    duration: '8 hours',
    lessons: 24,
    lastAccessed: '2 days ago',
    thumbnail: 'bg-amber-100',
  },
  {
    id: 2,
    title: 'Health Foundations',
    description: 'Build a strong foundation for lasting health and vitality.',
    progress: 30,
    duration: '6 hours',
    lessons: 18,
    lastAccessed: '1 week ago',
    thumbnail: 'bg-green-100',
  },
];

export default function CoursesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl text-[#E8558D] mb-2">My Courses</h1>
        <p className="text-gray-600">Access your self-paced courses</p>
      </div>

      <div className="grid gap-6">
        {courses.map((course) => (
          <div key={course.id} className="card">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className={`w-full lg:w-48 h-32 ${course.thumbnail} rounded-lg flex items-center justify-center`}>
                <Video className="w-12 h-12 text-gray-600" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="font-heading text-xl text-[#E8558D] mb-1">{course.title}</h2>
                    <p className="text-gray-600 text-sm">{course.description}</p>
                  </div>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    In Progress
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Play className="w-4 h-4" />
                    {course.lessons} lessons
                  </span>
                  <span>Last accessed {course.lastAccessed}</span>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-[#E8558D]">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-[#E8558D] h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
                  </div>
                </div>

                <Link href="#" className="btn-primary inline-flex items-center gap-2">
                  Continue Course
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
