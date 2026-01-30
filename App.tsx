
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import SafetyPage from './pages/SafetyPage';
import ContactPage from './pages/ContactPage';
import { PRODUCTS, WHATSAPP_LINK } from './constants';
import { MessageCircle } from 'lucide-react';

type Page = 'home' | 'products' | 'about' | 'safety' | 'contact' | 'product-detail';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Auto-scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, selectedProductId]);

  const navigate = (page: string) => {
    setCurrentPage(page as Page);
    setSelectedProductId(null);
  };

  const openProductDetail = (id: string) => {
    setSelectedProductId(id);
    setCurrentPage('product-detail');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'products':
        return <ProductsPage onProductClick={openProductDetail} />;
      case 'about':
        return <AboutPage />;
      case 'safety':
        return <SafetyPage />;
      case 'contact':
        return <ContactPage />;
      case 'product-detail':
        const product = PRODUCTS.find(p => p.id === selectedProductId);
        return product ? (
          <ProductDetailPage 
            product={product} 
            onBack={() => setCurrentPage('products')} 
          />
        ) : <ProductsPage onProductClick={openProductDetail} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] selection:bg-cyan-500 selection:text-black">
      <Navbar currentPath={currentPage} onNavigate={navigate} />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-50 p-4 bg-[#25D366] text-white rounded-full shadow-[0_0_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform flex items-center justify-center animate-bounce"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
};

export default App;
