
import React from 'react';
import { Flame, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const Footer: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-cyan-500 rounded-lg">
                <Flame className="text-white" size={20} />
              </div>
              <span className="text-xl font-black text-white italic">MSK GAS</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Leading the revolution of safe, modern, and reliable gas solutions in Pakistan. Futuristic composite fiber technology for your home.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-400 transition-all"><Facebook size={18} /></a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-400 transition-all"><Instagram size={18} /></a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-400 transition-all"><Twitter size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg tracking-wide uppercase">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Products', 'About', 'Safety', 'Contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => onNavigate(item.toLowerCase())}
                    className="text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg tracking-wide uppercase">Our Tech</h4>
            <ul className="space-y-4 text-gray-400">
              <li>Fiber Composite Hull</li>
              <li>Leak Detection Systems</li>
              <li>High-Pressure Regulators</li>
              <li>Anti-Rust Materials</li>
              <li>Visible Gas Levels</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg tracking-wide uppercase">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="text-cyan-400 shrink-0" size={20} />
                <span>Karachi, Pakistan</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="text-cyan-400 shrink-0" size={20} />
                <span>{WHATSAPP_NUMBER}</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="text-cyan-400 shrink-0" size={20} />
                <span>info@mskgas.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 MSK Gas. Engineered in Pakistan. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
