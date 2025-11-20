
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import logoImage from '@/assets/log108.png';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'หน้าแรก', href: '/' },
    { name: 'สินค้าและบริการของเรา', href: '/products-services' },
    { name: 'เกี่ยวกับเรา', href: '/about' },
    { name: 'ติดต่อเรา', href: '/contact' },
  ];

  const handleScroll = () => {
    if (window.scrollY > 10) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const [path, id] = href.split('#');

    if (path === '/' && id) {
      navigate('/');
      setTimeout(() => {
        const targetElement = document.getElementById(id);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (path === '/') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(href);
    }
    
    if (isOpen) {
      setIsOpen(false);
    }
    setActiveDropdown(null);
  };

  return (
    <>
      {/* Top Bar - Only visible on desktop when not scrolled */}
      {!isScrolled && (
        <div className="hidden lg:block bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white py-1.5 sm:py-2">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 md:gap-0 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                <a href="tel:029067100" className="flex items-center gap-1.5 sm:gap-2 hover:text-green-100 transition-colors">
                  <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>โทร: 02-9067100</span>
                </a>
                <a href="mailto:108alunett@gmail.com" className="flex items-center gap-1.5 sm:gap-2 hover:text-green-100 transition-colors">
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="hidden xl:inline">108alunett@gmail.com</span>
                  <span className="xl:hidden">อีเมล</span>
                </a>
              </div>
              <div className="text-xs text-green-100 hidden xl:block">
                เวลาทำการ: จันทร์-ศุกร์ 08:00-17:00 | เสาร์ 08:00-12:00
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation */}
      <motion.header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white shadow-md' 
            : 'bg-white/95 backdrop-blur-sm lg:mt-10'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-14 sm:h-16">
            {/* Logo */}
            <Link 
              to="/" 
              onClick={(e) => handleNavClick(e, '/')}
              className="flex items-center group"
            >
              <img 
                src={logoImage} 
                alt="108 Alu-Net Logo" 
                className="h-10 sm:h-12 w-auto object-contain group-hover:opacity-90 transition-opacity"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <div 
                  key={link.name} 
                  className="relative"
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center gap-1 px-3 xl:px-4 py-2 text-sm xl:text-base text-gray-700 hover:text-[#1B5E20] transition-colors font-medium relative group"
                  >
                    {link.name}
                    {link.dropdown && <ChevronDown className="w-3.5 h-3.5 xl:w-4 xl:h-4" />}
                    <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#1B5E20] transition-all duration-300 group-hover:w-full"></span>
                  </a>
                  
                  {/* Dropdown Menu */}
                  {link.dropdown && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full left-0 mt-1 w-52 xl:w-56 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50"
                    >
                      {link.dropdown.map((item) => (
                        <a
                          key={item.name}
                          href={item.href}
                          onClick={(e) => handleNavClick(e, item.href)}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-[#1B5E20] transition-colors"
                        >
                          {item.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </nav>

            {/* Contact Button & Mobile Menu */}
            <div className="flex items-center gap-2 sm:gap-4">
              <a
                href="tel:029067100"
                className="hidden md:flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 xl:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white rounded-full hover:shadow-lg transition-all duration-300 font-medium text-sm xl:text-base"
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden xl:inline">02-9067100</span>
                <span className="xl:hidden">โทร</span>
              </a>

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="xl:hidden p-2 text-gray-700 hover:text-[#1B5E20] transition-colors"
                aria-label="Toggle menu"
              >
                <Menu size={24} className="sm:w-7 sm:h-7" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 bg-white z-50 xl:hidden"
          >
            <div className="h-full flex flex-col">
              {/* Mobile Header */}
              <div className="flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
                <Link 
                  to="/" 
                  onClick={(e) => {
                    handleNavClick(e, '/');
                    setIsOpen(false);
                  }}
                  className="flex items-center"
                >
                  <img 
                    src={logoImage} 
                    alt="108 Alu-Net Logo" 
                    className="h-9 sm:h-10 w-auto object-contain"
                  />
                </Link>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="p-2 text-gray-700 hover:text-[#1B5E20] transition-colors"
                  aria-label="Close menu"
                >
                  <X size={24} className="sm:w-7 sm:h-7" />
                </button>
              </div>

              {/* Mobile Navigation */}
              <nav className="flex-1 overflow-y-auto py-4 sm:py-6">
                {navLinks.map((link, index) => (
                  <div key={link.name}>
                    <motion.a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="block px-4 sm:px-6 py-3 sm:py-4 text-base sm:text-lg font-medium text-gray-700 hover:bg-green-50 hover:text-[#1B5E20] transition-colors border-b border-gray-100"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      {link.name}
                    </motion.a>
                    {link.dropdown && (
                      <div className="bg-gray-50">
                        {link.dropdown.map((item) => (
                          <a
                            key={item.name}
                            href={item.href}
                            onClick={(e) => handleNavClick(e, item.href)}
                            className="block px-8 sm:px-10 py-2.5 sm:py-3 text-sm text-gray-600 hover:text-[#1B5E20] transition-colors"
                          >
                            • {item.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* Mobile Contact Info */}
              <div className="border-t border-gray-200 px-4 sm:px-6 py-4 sm:py-6 space-y-2 sm:space-y-3">
                <a
                  href="tel:029067100"
                  className="flex items-center justify-center gap-2 w-full px-4 sm:px-5 py-2.5 sm:py-3 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white rounded-full font-medium text-sm sm:text-base"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>โทร: 02-9067100</span>
                </a>
                <a
                  href="mailto:108alunett@gmail.com"
                  className="flex items-center justify-center gap-2 w-full px-4 sm:px-5 py-2.5 sm:py-3 border-2 border-[#1B5E20] text-[#1B5E20] rounded-full font-medium text-sm sm:text-base"
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>อีเมล</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
