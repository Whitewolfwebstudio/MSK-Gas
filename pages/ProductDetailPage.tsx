
import React from 'react';
import { Product } from '../types';
import { ArrowLeft, ShieldCheck, CheckCircle, Smartphone, Info } from 'lucide-react';
// Added WHATSAPP_NUMBER to imports
import { WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, onBack }) => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-400 hover:text-white mb-12 transition-colors group"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          BACK TO CATALOGUE
        </button>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <div className="glass-card p-4 rounded-[40px] sticky top-32 overflow-hidden bg-white/5">
              <div className="aspect-square flex items-center justify-center p-8">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="max-w-full max-h-full object-contain rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.1)]"
                />
              </div>
              <div className="mt-4 text-center">
                <div className="inline-block px-4 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-[10px] font-bold uppercase tracking-widest italic">
                  Genuine MSK Authorized Product
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="mb-8">
              <span className="text-cyan-400 font-bold uppercase tracking-widest text-xs mb-2 block">{product.category}</span>
              <h1 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter mb-4">{product.name}</h1>
              <p className="text-gray-400 text-lg leading-relaxed">{product.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="glass-card p-6 rounded-2xl border-cyan-500/20">
                <ShieldCheck className="text-cyan-400 mb-2" />
                <div className="text-white font-bold text-sm uppercase">Certification</div>
                <div className="text-gray-400 text-xs">{product.certification}</div>
              </div>
              <div className="glass-card p-6 rounded-2xl border-cyan-500/20">
                <CheckCircle className="text-cyan-400 mb-2" />
                <div className="text-white font-bold text-sm uppercase">Safety Standard</div>
                <div className="text-gray-400 text-xs">Certified Non-Explosive</div>
              </div>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4 flex items-center">
                  <Info size={16} className="mr-2 text-cyan-400" /> Technical Specifications
                </h3>
                <div className="glass-card rounded-2xl overflow-hidden">
                  {Object.entries(product.specs).map(([key, value], idx) => (
                    <div key={key} className={`flex justify-between px-6 py-4 ${idx !== Object.entries(product.specs).length - 1 ? 'border-b border-white/5' : ''}`}>
                      <span className="text-gray-400">{key}</span>
                      <span className="text-white font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4">Key Features</h3>
                <div className="flex flex-wrap gap-2">
                  {product.features.map(feature => (
                    <span key={feature} className="px-4 py-2 bg-white/5 rounded-full text-xs text-gray-300 border border-white/10">{feature}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-white/10">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="flex-1 px-8 py-5 bg-cyan-500 hover:bg-cyan-400 text-black font-black text-center rounded-2xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] uppercase italic"
              >
                Inquire on WhatsApp
              </a>
              <button 
                onClick={() => window.open(`tel:${WHATSAPP_NUMBER.replace(/-/g, '')}`)}
                className="flex-1 px-8 py-5 bg-white/5 hover:bg-white/10 text-white font-black rounded-2xl border border-white/10 transition-all uppercase italic flex items-center justify-center"
              >
                <Smartphone size={20} className="mr-2" /> Call Sales
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
