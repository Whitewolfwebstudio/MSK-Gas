
import React from 'react';
import { PRODUCTS } from '../constants';
import { Eye } from 'lucide-react';

interface ProductsPageProps {
  onProductClick: (id: string) => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ onProductClick }) => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="text-5xl font-black text-white uppercase italic tracking-tighter mb-4">
            Industrial <span className="text-cyan-400 underline decoration-white/10">Catalogue</span>
          </h1>
          <p className="text-gray-400 max-w-2xl">
            Explore our range of premium fiber cylinders and gas accessories designed for peak performance and absolute safety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="glass-card rounded-3xl overflow-hidden group hover:border-cyan-500/50 transition-all duration-500 cursor-pointer flex flex-col"
              onClick={() => onProductClick(product.id)}
            >
              <div className="relative h-64 overflow-hidden bg-white/5 flex items-center justify-center p-6">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 opacity-100"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://placehold.co/600x400/111/cyan?text=Product+Image";
                  }}
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-bold text-cyan-400 uppercase tracking-widest">
                  {product.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow bg-black/40">
                <h3 className="text-xl font-bold text-white mb-3 uppercase italic leading-tight">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                  {product.description}
                </p>
                
                <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                  <span className="text-cyan-400 font-bold tracking-wider uppercase text-xs">{product.price}</span>
                  <div className="flex space-x-2">
                    <button className="p-2 bg-cyan-500/10 rounded-full hover:bg-cyan-500 transition-colors group/btn">
                      <Eye size={18} className="text-cyan-400 group-hover/btn:text-black" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
