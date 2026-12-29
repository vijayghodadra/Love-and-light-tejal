import type { Metadata } from 'next';
import Link from 'next/link';
import { MessageSquare, Heart, Reply, MoreHorizontal, Send } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Community | Premium Coaching',
  description: 'Connect with your coaching community.',
};

const posts = [
  {
    id: 1,
    author: 'Sarah M.',
    avatar: 'S',
    program: 'Health Mastery',
    content: 'Just completed week 6 of the Health Mastery program! Feeling more energetic than ever. Thanks to everyone who supported me through the challenging weeks. This community is amazing! 💪',
    likes: 24,
    comments: 8,
    time: '2 hours ago',
  },
  {
    id: 2,
    author: 'James T.',
    avatar: 'J',
    program: 'Relationship Mastery',
    content: 'The communication techniques we learned last week have been life-changing. My partner and I are connecting on a deeper level now. Has anyone else experienced similar breakthroughs?',
    likes: 18,
    comments: 12,
    time: '5 hours ago',
  },
  {
    id: 3,
    author: 'Robert K.',
    avatar: 'R',
    program: 'Wealth Mastery',
    content: 'Excited to share that I just closed my first major deal using the negotiation strategies from the Wealth Mastery program. The ROI on this program is incredible!',
    likes: 42,
    comments: 15,
    time: '1 day ago',
  },
];

export default function CommunityPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl text-[#E8558D] mb-2">Community</h1>
          <p className="text-gray-600">Connect with your coaching peers</p>
        </div>
        <button className="btn-primary">
          New Post
        </button>
      </div>

      {/* Create Post */}
      <div className="card">
        <div className="flex gap-4">
          <div className="w-10 h-10 bg-[#E8558D] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
            JD
          </div>
          <div className="flex-1">
            <textarea
              className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#E8558D] resize-none"
              rows={3}
              placeholder="Share something with the community..."
            ></textarea>
            <div className="flex justify-end mt-2">
              <button className="btn-primary inline-flex items-center gap-2">
                <Send className="w-4 h-4" />
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="card">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#E8558D] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                {post.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-[#E8558D]">{post.author}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-500">{post.program}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-500">{post.time}</span>
                </div>
                <p className="text-gray-700 mb-4">{post.content}</p>
                <div className="flex items-center gap-6">
                  <button className="flex items-center gap-2 text-gray-500 hover:text-[#E8558D] transition-colors">
                    <Heart className="w-5 h-5" />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-500 hover:text-[#E8558D] transition-colors">
                    <Reply className="w-5 h-5" />
                    <span>{post.comments}</span>
                  </button>
                  <button className="text-gray-500 hover:text-[#E8558D] transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
