
import React from 'react';
import { Target, Lightbulb, Users } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter mb-6 leading-none">
            Innovation in <br /><span className="text-cyan-400">Every Molecule.</span>
          </h1>
          <p className="text-gray-400 text-lg">
            MSK Gas is a Karachi-based energy technology brand dedicated to replacing outdated, heavy, and dangerous steel cylinders with aerospace-grade composite fiber solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="glass-card p-10 rounded-3xl text-center">
            <div className="inline-block p-4 bg-cyan-500/10 text-cyan-400 rounded-2xl mb-6">
              <Target size={32} />
            </div>
            <h3 className="text-white font-bold text-xl mb-4 uppercase">Our Mission</h3>
            <p className="text-gray-400 leading-relaxed">To modernize the Pakistani energy landscape by making safe fiber gas technology accessible to every household.</p>
          </div>
          <div className="glass-card p-10 rounded-3xl text-center">
            <div className="inline-block p-4 bg-cyan-500/10 text-cyan-400 rounded-2xl mb-6">
              <Lightbulb size={32} />
            </div>
            <h3 className="text-white font-bold text-xl mb-4 uppercase">Our Vision</h3>
            <p className="text-gray-400 leading-relaxed">Becoming the #1 trusted name for safe gas solutions through innovation and impeccable safety standards.</p>
          </div>
          <div className="glass-card p-10 rounded-3xl text-center">
            <div className="inline-block p-4 bg-cyan-500/10 text-cyan-400 rounded-2xl mb-6">
              <Users size={32} />
            </div>
            <h3 className="text-white font-bold text-xl mb-4 uppercase">Our Values</h3>
            <p className="text-gray-400 leading-relaxed">Safety first, customer transparency, and engineering excellence in every product we deliver.</p>
          </div>
        </div>

        <div className="glass-card rounded-[40px] overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-center">
              <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter mb-6">Proudly Made <br /><span className="text-cyan-400 underline">In Pakistan</span></h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                We believe in the potential of local engineering. All our products are either manufactured or assembled in Pakistan, strictly following the OGRA (Oil & Gas Regulatory Authority) guidelines to ensure international safety benchmarks.
              </p>
              <div className="flex items-center space-x-8">
                <div>
                  <div className="text-3xl font-black text-white">5,000+</div>
                  <div className="text-cyan-400 text-xs uppercase font-bold tracking-widest">Happy Homes</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white">100%</div>
                  <div className="text-cyan-400 text-xs uppercase font-bold tracking-widest">Safety Record</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 bg-white/5 min-h-[400px]">
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover opacity-60" alt="Karachi HQ" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
