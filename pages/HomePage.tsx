
import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Globe, Cpu, ChevronRight } from 'lucide-react';
import { TRUST_POINTS, WHATSAPP_LINK, PRODUCTS } from '../constants';

const HomePage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=2000" 
            alt="Futuristic Tech" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute top-1/4 -left-24 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6 animate-pulse">
              <Globe size={14} />
              <span>Next-Gen Energy Solutions</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8 uppercase italic">
              Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">SAFE</span> Gas.
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Switch to MSK Gas's composite fiber cylinders. Lightweight, non-explosive, and 100% rust-free. Engineered for those who prioritize safety above all.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onNavigate('products')}
                className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-full transition-all flex items-center group shadow-[0_0_20px_rgba(6,182,212,0.4)]"
              >
                EXPLORE PRODUCTS
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-full border border-white/10 transition-all"
              >
                ORDER ON WHATSAPP
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_POINTS.map((point, i) => (
              <div key={i} className="glass-card p-8 rounded-3xl hover:border-cyan-500/50 transition-all duration-500 group">
                <div className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                  {point.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2 uppercase tracking-wide">{point.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlight */}
      <section className="py-32 bg-[#080808] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -inset-10 bg-cyan-500/10 rounded-full blur-[80px]"></div>
              <div className="glass-card p-4 rounded-[40px] relative">
                <img 
                  src={PRODUCTS[1].image} 
                  alt="Fiber Cylinder" 
                  className="relative rounded-[30px] shadow-2xl border border-white/10 w-full"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 glass-card p-6 rounded-2xl animate-bounce z-20">
                <div className="text-cyan-400 font-black text-2xl uppercase italic">100% SAFE</div>
                <div className="text-gray-400 text-xs">NON-EXPLOSIVE TECH</div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter mb-8 leading-tight">
                Beyond Steel. <br />Beyond <span className="text-cyan-400">Limits.</span>
              </h2>
              <div className="space-y-6 mb-10">
                <div className="flex items-start space-x-4">
                  <div className="mt-1 p-1 bg-cyan-500/20 text-cyan-400 rounded">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-wide">OGRA Authorized</h4>
                    <p className="text-gray-400">Certified by national safety authorities for residential use.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="mt-1 p-1 bg-cyan-500/20 text-cyan-400 rounded">
                    <Cpu size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-wide">Composite Engineering</h4>
                    <p className="text-gray-400">Built with aerospace-grade fiber reinforced polymer.</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => onNavigate('safety')}
                className="text-cyan-400 font-bold flex items-center hover:text-cyan-300 transition-colors group"
              >
                LEARN ABOUT SAFETY PROTOCOLS
                <ChevronRight className="ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery CTA */}
      <section className="py-24 bg-gradient-to-b from-[#080808] to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-3xl rounded-full"></div>
             <div className="relative z-10">
               <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter mb-6">
                 Rapid Delivery <br /><span className="text-cyan-400 underline decoration-white/20">Across Karachi</span>
               </h2>
               <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
                 Experience the premium service of MSK Gas. Safe, fast, and reliable gas delivery straight to your doorstep within Karachi.
               </p>
               <button 
                onClick={() => window.open(WHATSAPP_LINK, '_blank')}
                className="px-12 py-5 bg-white text-black font-black text-lg rounded-full hover:bg-cyan-400 hover:text-black transition-all shadow-xl uppercase italic tracking-tight"
               >
                 Contact Now: 0331-2066839
               </button>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

