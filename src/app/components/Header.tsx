import { useState, useEffect } from 'react';
import { Menu, X, Phone, Home, Briefcase, Info, Star, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Home', id: 'home', icon: Home },
    { label: 'Services', id: 'services', icon: Briefcase },
    { label: 'About', id: 'about', icon: Info },
    { label: 'Testimonials', id: 'testimonials', icon: Star },
    { label: 'Contact', id: 'contact', icon: Mail },
  ];

  return (
    <>
      {/* Top Bar */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-blue-900 text-white py-2.5 sm:py-3"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-xs sm:text-sm">
            <div className="flex items-center gap-1 sm:gap-2 overflow-hidden flex-1 min-w-0">
              <span className="text-xs sm:text-sm truncate">📍 Whitefield, Bengaluru</span>
            </div>
            <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
              <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
              <a href="tel:+1234567890" className="text-xs sm:text-sm font-medium whitespace-nowrap">1234567890</a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`sticky top-0 bg-white border-b border-gray-200 z-50 transition-all duration-300 ${scrolled ? 'shadow-lg' : 'shadow-sm'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <button onClick={() => scrollToSection('home')} className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-base sm:text-xl text-gray-900">HealthCare</div>
                <div className="text-xs text-gray-600 hidden sm:block">Excellence in Healthcare</div>
              </div>
            </button>

            {/* Desktop Navigation - Centered */}
            <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors whitespace-nowrap"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
              <a href="tel:+1234567890" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
                <Phone className="w-4 h-4" />
                <span className="font-medium">1234567890</span>
              </a>
              <Button
                onClick={() => scrollToSection('appointment')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6"
              >
                Book Appointment
              </Button>
            </div>

            {/* Mobile Menu Button - Made MUCH more visible */}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="lg:hidden p-2.5 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>

          {/* Mobile Menu - Enhanced visibility */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden pb-6 pt-4 overflow-hidden bg-gradient-to-b from-gray-50 to-white rounded-b-2xl"
              >
                <nav className="flex flex-col gap-2 px-2">
                  {navItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.button
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => scrollToSection(item.id)}
                        className="flex items-center gap-3 text-left px-5 py-4 text-gray-900 bg-white hover:bg-blue-600 hover:text-white rounded-xl transition-all font-semibold text-base shadow-sm border border-gray-100 hover:border-blue-600 hover:shadow-md"
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        <span>{item.label}</span>
                      </motion.button>
                    );
                  })}
                  <div className="border-t border-gray-100 my-2"></div>
                  <motion.a 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navItems.length * 0.1 }}
                    href="tel:+1234567890" 
                    className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="font-medium">1234567890</span>
                  </motion.a>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (navItems.length + 1) * 0.1 }}
                  >
                    <Button
                      onClick={() => scrollToSection('appointment')}
                      className="mt-2 bg-blue-600 hover:bg-blue-700 text-white w-full h-12"
                    >
                      Book Appointment
                    </Button>
                  </motion.div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
}