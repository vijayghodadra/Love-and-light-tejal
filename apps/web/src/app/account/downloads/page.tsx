import type { Metadata } from 'next';
import { Download, FileText, Video, BookOpen, Search } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Downloads | Premium Coaching',
  description: 'Access your downloadable resources.',
};

const downloads = [
  {
    id: 1,
    title: 'Health Mastery - Week 1 Materials',
    type: 'PDF',
    size: '2.4 MB',
    program: 'Health Mastery',
    date: 'January 15, 2026',
    icon: FileText,
  },
  {
    id: 2,
    title: 'Health Mastery - Week 2 Materials',
    type: 'PDF',
    size: '1.8 MB',
    program: 'Health Mastery',
    date: 'January 22, 2026',
    icon: FileText,
  },
  {
    id: 3,
    title: 'Wealth Mastery - Week 1 Materials',
    type: 'PDF',
    size: '3.1 MB',
    program: 'Wealth Mastery',
    date: 'February 1, 2026',
    icon: FileText,
  },
  {
    id: 4,
    title: 'Health Mastery - Week 6 Recording',
    type: 'Video',
    size: '450 MB',
    program: 'Health Mastery',
    date: 'February 25, 2026',
    icon: Video,
  },
  {
    id: 5,
    title: 'Wealth Mindset Workbook',
    type: 'PDF',
    size: '5.2 MB',
    program: 'Wealth Mastery',
    date: 'February 5, 2026',
    icon: BookOpen,
  },
];

export default function DownloadsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl text-[#E8558D] mb-2">Downloads</h1>
        <p className="text-gray-600">Access your downloadable resources</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search downloads..."
          className="input pl-10"
        />
      </div>

      {/* Downloads List */}
      <div className="space-y-4">
        {downloads.map((download) => (
          <div key={download.id} className="card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#FDF4FF] rounded-lg flex items-center justify-center">
                  <download.icon className="w-6 h-6 text-[#E8558D]" />
                </div>
                <div>
                  <h3 className="font-heading text-lg text-[#E8558D]">{download.title}</h3>
                  <p className="text-gray-500 text-sm">
                    {download.program} • {download.type} • {download.size} • {download.date}
                  </p>
                </div>
              </div>
              <button className="btn-outline inline-flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
