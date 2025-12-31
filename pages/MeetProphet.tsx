
import React, { useState } from 'react';
import { Send, CheckCircle, Info } from 'lucide-react';
import { AppointmentRequest } from '../types';
import { CONTACT_EMAIL } from '../constants';

const MeetProphet: React.FC = () => {
  const [formData, setFormData] = useState<AppointmentRequest>({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    reason: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        country: '',
        reason: ''
      });
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="pt-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Info Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4 block">Prophetic Appointment</span>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8">Meet with the Prophet</h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              If you seek prophetic counsel, deliverance, or spiritual guidance, you can request an appointment with Prophet Mayim. Each request is prayerfully considered.
            </p>
            
            <div className="space-y-6">
              {[
                'One-on-one spiritual counseling',
                'Deliverance and healing prayer',
                'Prophetic word for your destiny',
                'Family and ministry mentorship'
              ].map(item => (
                <div key={item} className="flex items-start space-x-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">{item}</h4>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-blue-600 text-white p-8 rounded-3xl relative overflow-hidden">
              <div className="relative z-10">
                <Info className="w-8 h-8 mb-4 opacity-50" />
                <h4 className="text-xl font-bold mb-2">Important Notice</h4>
                <p className="opacity-90 leading-relaxed">
                  Due to the volume of requests, please allow up to 72 hours for our team to respond to your inquiry via email.
                </p>
              </div>
              <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            </div>
          </div>

          {/* Form Side */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
              {isSuccess ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Request Received!</h3>
                  <p className="text-slate-600 mb-10">
                    Your request has been sent to <strong>{CONTACT_EMAIL}</strong>. Our administrative team will contact you shortly.
                  </p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                      <input 
                        type="text" 
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="+234..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Country</label>
                      <input 
                        type="text" 
                        name="country"
                        required
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="United States"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Reason for Request</label>
                    <textarea 
                      name="reason"
                      required
                      value={formData.reason}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 h-40 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Please share briefly why you would like to meet with the prophet..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center shadow-lg hover:shadow-slate-500/20 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                        Submitting...
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Send className="w-5 h-5 mr-3" /> Submit Request
                      </span>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-400">
                    By submitting, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetProphet;
