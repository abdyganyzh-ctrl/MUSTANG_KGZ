import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import Calculator from './components/Calculator';
import Advantages from './components/Advantages';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import { Language } from './translations';
import { PRODUCTS } from './data';
import { Product, Order } from './types';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [lang, setLang] = useState<Language>('kg');
  
  // Real dynamic states for products and orders
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'order-1',
      customerName: 'Адилет Султанов',
      customerPhone: '+996 507 200 697',
      productId: 'monitor-mustang-pro',
      productName: 'Android Monitor "Mustang Pro IPS"',
      productPrice: 12500,
      catalogType: 'offline',
      status: 'new',
      createdAt: new Date().toISOString()
    }
  ]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Smooth scroll handler to target specific sections
  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Section visibility tracker for dynamic active navigation highlights
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'products', 'osago', 'advantages', 'contacts'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handler to register a new order from Catalog Checkout Modal
  const handlePlaceOrder = (customerName: string, customerPhone: string, product: Product) => {
    const newOrder: Order = {
      id: `order-${Date.now()}`,
      customerName,
      customerPhone,
      productId: product.id,
      productName: product.name,
      productPrice: product.price,
      catalogType: product.catalogType || 'offline',
      status: 'new',
      createdAt: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  return (
    <div className="bg-neutral-950 text-white min-h-screen font-sans selection:bg-blue-600 selection:text-white">
      {/* Dynamic Header */}
      <Header 
        onNavClick={handleNavClick} 
        activeSection={activeSection} 
        lang={lang} 
        setLang={setLang} 
        onAdminClick={() => setIsAdminOpen(true)}
      />

      {/* Main Sections */}
      <Hero
        lang={lang}
        onViewCatalogClick={() => handleNavClick('products')}
        onViewInsuranceClick={() => handleNavClick('osago')}
      />

      <Catalog 
        lang={lang} 
        onInsuranceSelect={() => handleNavClick('osago')} 
        products={products}
        onPlaceOrder={handlePlaceOrder}
      />

      <Calculator lang={lang} />

      <Advantages lang={lang} />

      {/* Footer with contacts and map */}
      <Footer lang={lang} />

      {/* Admin Panel Dialog Overlay */}
      <AnimatePresence>
        {isAdminOpen && (
          <AdminPanel
            lang={lang}
            products={products}
            setProducts={setProducts}
            orders={orders}
            setOrders={setOrders}
            onClose={() => setIsAdminOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
