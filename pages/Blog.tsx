
import React, { useState } from 'react';
import { Calendar, User, Share2, Search, Filter, ArrowRight } from 'lucide-react';
import { BlogPost } from '../types';

const MOCK_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Prophetic Dimension of Prayer',
    excerpt: 'Understanding how to align your intercession with the current heartbeat of God for your family and nation.',
    content: 'Full content goes here...',
    category: 'Prophetic',
    date: 'Oct 24, 2023',
    author: 'Prophet Mayim',
    imageUrl: 'https://picsum.photos/id/42/800/600'
  },
  {
    id: '2',
    title: 'Walking in the Anointing',
    excerpt: 'Discover the requirements for carrying and maintaining the tangible presence of God in your daily life.',
    content: 'Full content goes here...',
    category: 'Teaching',
    date: 'Oct 20, 2023',
    author: 'Prophet Mayim',
    imageUrl: 'https://picsum.photos/id/52/800/600'
  },
  {
    id: '3',
    title: 'Strategies for End-time Evangelism',
    excerpt: 'Effective ways to share the gospel in an increasingly digital and skeptical world.',
    content: 'Full content goes here...',
    category: 'Sermon',
    date: 'Oct 15, 2023',
    author: 'Prophet Mayim',
    imageUrl: 'https://picsum.photos/id/62/800/600'
  }
];

const Blog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Prophetic', 'Teaching', 'Sermon', 'Article'];

  const filteredPosts = MOCK_POSTS.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Prophetic Insights & Teachings</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Stay spiritually nourished with the latest messages from the ministry.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
              <div className="relative h-64 overflow-hidden">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center text-sm text-slate-400 mb-4 space-x-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {post.date}
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {post.author}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-600 transition-colors">{post.title}</h3>
                <p className="text-slate-600 mb-8 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <button className="flex items-center font-bold text-slate-900 hover:text-blue-600 transition-colors group/btn">
                    Read More <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-24">
            <h3 className="text-2xl font-bold text-slate-400">No articles found matching your criteria.</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
