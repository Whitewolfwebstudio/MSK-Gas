
import React from 'react';
import { ShieldAlert, CheckCircle2, Award, ZapOff } from 'lucide-react';

const SafetyPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter mb-6">
            Safety Is Not <br />An <span className="text-cyan-400">Option.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Old steel cylinders are heavy, prone to rust, and can explode in extreme heat. Our fiber technology changes the game.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div className="space-y-12">
            <div className="flex space-x-6">
              <div className="shrink-0 p-4 bg-red-500/10 text-red-400 rounded-2xl h-fit">
                <ShieldAlert size={32} />
              </div>
              <div>
                <h3 className="text-white font-bold text-2xl mb-4 uppercase italic">Non-Explosive Construction</h3>
                <p className="text-gray-400 leading-relaxed">
                  Unlike steel, which fragments during a catastrophic failure, our composite material is designed to leak gas slowly rather than explode, preventing fire spread and fragmentation injuries.
                </p>
              </div>
            </div>

            <div className="flex space-x-6">
              <div className="shrink-0 p-4 bg-cyan-500/10 text-cyan-400 rounded-2xl h-fit">
                <CheckCircle2 size={32} />
              </div>
              <div>
                <h3 className="text-white font-bold text-2xl mb-4 uppercase italic">Visible Gas Level</h3>
                <p className="text-gray-400 leading-relaxed">
                  The translucent hull allows you to see the exact liquid gas level inside. Never run out of gas unexpectedly in the middle of cooking.
                </p>
              </div>
            </div>

            <div className="flex space-x-6">
              <div className="shrink-0 p-4 bg-yellow-500/10 text-yellow-400 rounded-2xl h-fit">
                <ZapOff size={32} />
              </div>
              <div>
                <h3 className="text-white font-bold text-2xl mb-4 uppercase italic">Zero Corrosion</h3>
                <p className="text-gray-400 leading-relaxed">
                  Fiber cylinders never rust. This eliminates the risk of pinhole leaks caused by corrosion, a common problem in Pakistan's humid coastal climate.
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card p-12 rounded-[40px] flex flex-col justify-center border-white/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 blur-3xl"></div>
             <Award className="text-cyan-400 mb-6" size={64} />
             <h2 className="text-3xl font-black text-white uppercase italic mb-6">OGRA Authorized</h2>
             <p className="text-gray-400 mb-8 leading-relaxed">
               All MSK Gas cylinders are rigorously tested and certified by the Oil and Gas Regulatory Authority (OGRA) of Pakistan. Each unit undergoes high-pressure burst tests and safety validation before reaching your home.
             </p>
             <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center">
               <span className="text-cyan-400 font-bold mr-3">CERTIFICATE ID:</span>
               <span className="text-gray-300 font-mono">PAK-OGRA-MSK-2024-X102</span>
             </div>
          </div>
        </div>

        <div className="text-center py-12 glass-card rounded-[30px] border-cyan-500/30">
          <h4 className="text-white font-bold uppercase tracking-widest mb-2">Safe • Lightweight • Reliable</h4>
          <p className="text-cyan-400 text-2xl font-black italic">TRUST THE FIBER REVOLUTION.</p>
        </div>
      </div>
    </div>
  );
};

export default SafetyPage;
