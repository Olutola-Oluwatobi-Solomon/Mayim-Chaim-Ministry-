
import React from 'react';
import { Link } from 'react-router-dom';
import { Play, BookOpen, UserCheck, ShoppingBag, ArrowRight, Quote } from 'lucide-react';
import { MINISTRY_NAME, TAGLINE, SCRIPTURE, SCRIPTURE_REF } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-slate-900 overflow-hidden">
        {/* Background Animation Overlay */}
        <div className="absolute inset-0 opacity-40">
           <img src="https://picsum.photos/id/225/1920/1080" className="w-full h-full object-cover grayscale brightness-50" alt="Living Waters" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-slate-900"></div>
        
        {/* Water Elements Animation (Subtle) */}
        <div className="absolute bottom-0 left-0 w-full h-32 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute bottom-[-20px] left-0 w-[200%] h-full bg-[url('https://cdn.pixabay.com/photo/2016/03/15/02/42/wave-1256720_960_720.png')] bg-repeat-x animate-flow"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <span className="inline-block px-4 py-1.5 mb-6 text-amber-500 font-bold tracking-widest text-sm uppercase border border-amber-500/30 rounded-full bg-amber-500/10 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
            Official Ministry Website
          </span>
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {MINISTRY_NAME}
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-10 font-light italic max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1200">
            "{TAGLINE}"
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1500">
            <Link to="/about" className="group flex items-center bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-amber-500/30">
              <Play className="w-5 h-5 mr-2 fill-current" />
              Watch Sermons
            </Link>
            <Link to="/store" className="flex items-center bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Buy Books
            </Link>
          </div>
        </div>
      </section>

      {/* Scripture Highlight */}
      <section className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Quote className="w-12 h-12 text-blue-100 mx-auto mb-8" />
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-6 italic leading-relaxed">
            "{SCRIPTURE}"
          </h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
          <p className="text-xl text-amber-600 font-bold uppercase tracking-widest">{SCRIPTURE_REF}</p>
        </div>
      </section>

      {/* Feature Grids */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Read Teachings</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Dive into deep biblical insights and prophetic revelations that will nourish your spirit man.
              </p>
              <Link to="/blog" className="flex items-center font-bold text-blue-600 hover:text-blue-700">
                Explore Blog <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-8 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <UserCheck className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Meet the Prophet</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Request a personal appointment or prophetic counsel from the man of God.
              </p>
              <Link to="/meet-the-prophet" className="flex items-center font-bold text-amber-600 hover:text-amber-700">
                Book Appointment <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center mb-8 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Ministry Books</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Empower your walk with God through powerful literature authored for the end-time believer.
              </p>
              <Link to="/store" className="flex items-center font-bold text-cyan-600 hover:text-cyan-700">
                Visit Bookstore <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Message */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl"></div>
              <img src="https://picsum.photos/id/10/800/1000" className="rounded-3xl shadow-2xl relative z-10" alt="About Ministry" />
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Welcome to Mayim Chaim</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                Empowering Believers to Walk in the <span className="text-amber-500">Supernatural</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Mayim Chaim Ministry International is more than a gathering; it's a global movement focused on the restoration of prophetic voices and the salvation of souls. We believe in the power of the Holy Spirit to transform lives and release living waters into dry places.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  'Spirit-filled Evangelism',
                  'Prophetic Discipleship',
                  'Soul Winning Missions',
                  'Life-changing Teachings'
                ].map((item) => (
                  <li key={item} className="flex items-center text-slate-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center mr-3">
                      <ArrowRight className="w-3 h-3 text-amber-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-block bg-slate-900 text-white px-10 py-4 rounded-full font-bold hover:bg-slate-800 transition-colors shadow-lg">
                Discover Our Vision
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
