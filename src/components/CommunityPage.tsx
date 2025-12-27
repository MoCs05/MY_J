import { Users, MessageCircle, Heart, Share2, TrendingUp } from 'lucide-react';

export function CommunityPage() {
  const posts = [
    {
      author: 'Sarah Johnson',
      role: 'Senior Developer',
      content: 'Just landed my dream job! Thanks to everyone in this community for the support and advice. Never give up on your goals! 🚀',
      likes: 245,
      comments: 34,
      time: '2 hours ago',
    },
    {
      author: 'Mike Chen',
      role: 'Product Designer',
      content: 'Looking for tips on negotiating salary for a senior position. Any advice from experienced professionals?',
      likes: 128,
      comments: 67,
      time: '5 hours ago',
    },
    {
      author: 'Emily Davis',
      role: 'Career Coach',
      content: 'Hosting a free webinar on resume writing this Friday! Comment below if you\'re interested.',
      likes: 432,
      comments: 156,
      time: '1 day ago',
    },
  ];

  return (
    <div>
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-6 border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl shadow-lg">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Community
            </h1>
            <p className="text-gray-600">Connect with professionals worldwide</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {posts.map((post, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all border border-gray-100 p-6"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white">
                {post.author.charAt(0)}
              </div>
              <div className="flex-1">
                <h3 className="mb-1">{post.author}</h3>
                <p className="text-sm text-gray-600">{post.role}</p>
              </div>
              <span className="text-sm text-gray-500">{post.time}</span>
            </div>

            <p className="text-gray-700 mb-4">{post.content}</p>

            <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
              <button className="flex items-center gap-2 text-gray-600 hover:text-pink-600 transition-colors">
                <Heart className="w-5 h-5" />
                <span className="text-sm">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm">{post.comments}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors">
                <Share2 className="w-5 h-5" />
                <span className="text-sm">Share</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
