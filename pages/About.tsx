
import React from 'react';
import { Target, Eye, Flame, Users, Globe } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-24">
      {/* Header */}
      <div className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/10 backdrop-blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Our Ministry</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Founded on the word of God to reach the unreached and disciple the believer.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="bg-slate-50 p-12 rounded-3xl border border-slate-100">
              <div className="w-16 h-16 bg-amber-500 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-amber-500/20">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                To proclaim the gospel of Jesus Christ to all nations, demonstrating the power of the Holy Spirit through prophetic ministry and radical evangelism, until every soul is won for the kingdom.
              </p>
            </div>

            <div className="bg-slate-50 p-12 rounded-3xl border border-slate-100">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-500/20">
                <Eye className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                To see a world where the living waters of Christ flow freely through transformed lives, establishing a global community of disciples walking in their prophetic destiny.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Core Ministry Focus</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Evangelism', icon: <Globe className="w-8 h-8" />, desc: 'Reaching the lost in the furthest corners of the earth.' },
              { title: 'Prophetic', icon: <Flame className="w-8 h-8" />, desc: 'Hearing the heartbeat of God for this generation.' },
              { title: 'Discipleship', icon: <Users className="w-8 h-8" />, desc: 'Equipping believers to handle the Word of Truth.' },
              { title: 'Soul Winning', icon: <Flame className="w-8 h-8" />, desc: 'Our primary mandate: harvesting souls for Christ.' },
            ].map((focus) => (
              <div key={focus.title} className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
                <div className="text-amber-500 mb-6">{focus.icon}</div>
                <h3 className="text-xl font-bold mb-4">{focus.title}</h3>
                <p className="text-slate-400">{focus.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Content */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-10">Our Global Impact</h2>
          <p className="text-xl text-slate-600 leading-relaxed mb-12">
            Mayim Chaim Ministry International (MCMI) is a vibrant prophetic and evangelistic ministry dedicated to releasing the life-giving flow of God's Word across the globe. We believe that Jesus is the same yesterday, today, and forever, and His power to heal, save, and deliver is still manifest in our meetings today.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">50k+</div>
              <div className="text-slate-500 font-medium">Souls Reached</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">120+</div>
              <div className="text-slate-500 font-medium">Missions Conducted</div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="text-4xl font-bold text-blue-600 mb-2">15</div>
              <div className="text-slate-500 font-medium">Countries Influenced</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
