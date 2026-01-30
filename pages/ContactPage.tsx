
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message. Our team will contact you shortly!');
    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter mb-8 leading-[0.9]">
              Let's <span className="text-cyan-400">Talk</span> Safety.
            </h1>
            <p className="text-gray-400 text-lg mb-12">
              Have questions about installation or bulk pricing? Our team in Karachi is ready to assist you.
            </p>

            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="p-4 bg-cyan-500/10 text-cyan-400 rounded-2xl">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-white font-bold uppercase tracking-widest text-xs">Call / WhatsApp</div>
                  <div className="text-2xl font-black text-white">{WHATSAPP_NUMBER}</div>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="p-4 bg-cyan-500/10 text-cyan-400 rounded-2xl">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-white font-bold uppercase tracking-widest text-xs">Email Us</div>
                  <div className="text-2xl font-black text-white">sales@mskgas.com</div>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="p-4 bg-cyan-500/10 text-cyan-400 rounded-2xl">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-white font-bold uppercase tracking-widest text-xs">Base Location</div>
                  <div className="text-2xl font-black text-white italic uppercase tracking-tighter">Karachi, Pakistan</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-10 md:p-14 rounded-[40px] border-white/5 relative">
            <h3 className="text-3xl font-black text-white uppercase italic mb-8">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Your Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="03XX-XXXXXXX"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Message</label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-5 bg-cyan-500 hover:bg-cyan-400 text-black font-black uppercase italic rounded-2xl transition-all flex items-center justify-center group"
              >
                Send Message <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
