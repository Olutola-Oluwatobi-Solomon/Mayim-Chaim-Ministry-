
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, CONTACT_EMAIL } from '../constants';

const Contact: React.FC = () => {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
            <h1 className="text-5xl font-bold text-slate-900 mb-8">Contact Our Ministry</h1>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed">
              Have questions about our missions, resources, or events? Our team is here to assist you. Reach out through any of our official channels.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-7 h-7" />
                </div>
                <div className="ml-6">
                  <h4 className="text-xl font-bold mb-1">Ministry Address</h4>
                  <p className="text-slate-500">123 Faith Street, Victory District, Lagos, Nigeria</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center shrink-0">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <div className="ml-6">
                  <h4 className="text-xl font-bold mb-1">WhatsApp Chat</h4>
                  <p className="text-slate-500">{WHATSAPP_NUMBER}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center shrink-0">
                  <Mail className="w-7 h-7" />
                </div>
                <div className="ml-6">
                  <h4 className="text-xl font-bold mb-1">Email Support</h4>
                  <p className="text-slate-500">{CONTACT_EMAIL}</p>
                </div>
              </div>
            </div>

            <div className="mt-16 p-8 bg-slate-900 rounded-3xl text-white">
              <h4 className="text-2xl font-bold mb-4">Prayer Line</h4>
              <p className="text-slate-400 mb-6 italic">"If you need prayer right now, our intercessors are standing by."</p>
              <div className="flex items-center text-3xl font-bold text-amber-500">
                <Phone className="w-8 h-8 mr-4" />
                {WHATSAPP_NUMBER}
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-2xl border border-slate-100">
            {isSuccess ? (
              <div className="text-center py-20">
                <h3 className="text-3xl font-bold mb-4 text-green-600">Message Sent!</h3>
                <p className="text-slate-600 mb-10">We have received your message and will get back to you soon.</p>
                <button onClick={() => setIsSuccess(false)} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold">New Message</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setIsSuccess(true); }} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Your Name</label>
                  <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input type="email" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                  <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="General Inquiry" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Your Message</label>
                  <textarea required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 h-40 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="How can we help you today?"></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-5 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center">
                  <Send className="w-5 h-5 mr-3" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
