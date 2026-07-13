import { useState, useEffect } from 'react';
import { Menu, X, Phone, Clock, MessageSquare, Globe, Lock, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, TRANSLATIONS } from '../translations';
import Logo from './Logo';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
  lang: Language;
  setLang: (lang: Language) => void;
  onAdminClick: () => void;
}

export default function Header({
  onNavClick,
  activeSection,
  lang,
  setLang,
  onAdminClick
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'products', name: t.nav_products },
    { id: 'osago', name: t.nav_osago },
    { id: 'advantages', name: t.nav_advantages },
    { id: 'contacts', name: t.nav_contacts }
  ];

  const handleLinkClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  const phoneNumberDisplay = '+996 507 200 697';
  const whatsappNumber = '996507200697';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Саламатсызбы, Mustang_kgz! Сиздин сайттан көрдүм, мага кызматтарыңыз боюнча маалымат керек.')}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-950/90 backdrop-blur-md border-b border-blue-500/10 py-3 shadow-lg shadow-black/40'
          : 'bg-gradient-to-b from-neutral-950/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo with dynamic route trigger */}
          <div 
            onClick={() => handleLinkClick('hero')} 
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <Logo className="h-10 w-10" showText={false} />
            <div className="flex flex-col">
              <span className="font-sans font-black text-xl tracking-wider text-white">
                MUSTANG<span className="text-blue-500">_KGZ</span>
              </span>
              <span className="text-[8px] text-neutral-400 tracking-wider uppercase font-mono font-semibold -mt-1 hidden sm:inline">
                {t.center_sub}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`text-sm font-black uppercase tracking-wider transition-colors duration-300 relative py-1 ${
                  activeSection === item.id 
                    ? 'text-blue-500' 
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {item.name}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Controls: Lang Selector, Admin Lock & Actions */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Language Switcher */}
            <div className="flex bg-neutral-900 border border-neutral-800 rounded-lg p-0.5 space-x-1">
              {(['kg', 'ru', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2 py-1 text-xs font-bold rounded-md transition-all uppercase ${
                    lang === l ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Shield / Admin access Lock Icon button */}
            <button
              onClick={onAdminClick}
              className="p-2 bg-neutral-900 border border-neutral-800 hover:border-blue-500 hover:bg-blue-600/10 hover:text-blue-400 text-neutral-400 rounded-lg transition-all"
              title={t.admin_panel_title || 'Панель администратора'}
            >
              <Lock className="h-4 w-4" />
            </button>
          </div>

          {/* Working hours & Action buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-neutral-400 border-r border-neutral-800 pr-4">
              <Clock className="h-4 w-4 text-blue-500" />
              <div className="text-xs">
                <p className="font-semibold text-white leading-none mb-0.5">{t.work_hours}</p>
                <p className="font-mono text-[10px] text-neutral-500">{t.work_hours_desc}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <a
                href={`tel:${whatsappNumber}`}
                className="flex items-center space-x-1.5 text-xs font-semibold text-neutral-300 hover:text-white transition-colors duration-200"
              >
                <Phone className="h-4 w-4 text-blue-500" />
                <span className="font-mono">{phoneNumberDisplay}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_rgba(37,99,235,0.4)] transform hover:-translate-y-0.5"
              >
                <MessageSquare className="h-4 w-4 mr-1.5 fill-current" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Mobile menu and controls */}
          <div className="flex items-center md:hidden space-x-2">
            {/* Admin trigger */}
            <button
              onClick={onAdminClick}
              className="p-2 bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white rounded-lg"
            >
              <Lock className="h-4 w-4" />
            </button>

            {/* Mobile Lang Button */}
            <div className="flex bg-neutral-900 border border-neutral-800 rounded-lg p-0.5 text-[10px] font-bold">
              {(['kg', 'ru', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-1.5 py-0.5 rounded uppercase ${lang === l ? 'bg-blue-600 text-white' : 'text-neutral-400'}`}
                >
                  {l}
                </button>
              ))}
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              <MessageSquare className="h-4 w-4 fill-current" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-neutral-950 border-b border-blue-500/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-blue-500/10 text-blue-500 border-l-2 border-blue-500'
                      : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-4 border-t border-neutral-900 space-y-4 px-3">
                <div className="flex items-center space-x-3 text-neutral-400 text-sm">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <div>
                    <span className="font-semibold text-white">{t.work_hours}:</span>
                    <span className="text-neutral-400 text-xs block">{t.work_hours_all}</span>
                  </div>
                </div>
                <div className="flex flex-col space-y-2.5">
                  <a
                    href={`tel:${whatsappNumber}`}
                    className="flex items-center space-x-2 text-sm text-neutral-300 hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-blue-500" />
                    <span className="font-mono font-medium">{phoneNumberDisplay}</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full text-center py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors flex items-center justify-center text-sm"
                  >
                    <MessageSquare className="h-4 w-4 mr-2 fill-current" />
                    {t.whatsapp_btn}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
