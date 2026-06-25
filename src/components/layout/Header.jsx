import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaCalendarCheck, FaPhoneAlt } from 'react-icons/fa';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Doctors', href: '/doctors' },
    { name: 'Services', href: '/services' },
    { name: 'Blog', href: '/blog' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white shadow-lg border-b border-gray-100' 
        : 'bg-white/90 backdrop-blur-md shadow-sm border-b border-white/20'
    }`}>
      <div className="container-custom">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo - More visible */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-10 h-10 md:w-12 md:h-12 gradient-bg rounded-xl flex items-center justify-center transform group-hover:scale-105 transition-transform shadow-lg shadow-primary-200">
              <span className="text-white font-bold text-lg md:text-xl">+</span>
            </div>
            <div>
              <span className="text-xl md:text-2xl font-extrabold text-primary-600">
                DentalCare
              </span>
              <span className="hidden md:block text-[10px] text-gray-400 font-medium tracking-wider -mt-0.5">
                YOUR SMILE, OUR PASSION
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - More visible */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive(item.href)
                    ? 'text-primary-600 bg-primary-50 shadow-sm'
                    : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Phone number in header */}
            <div className="ml-4 flex items-center gap-2 text-sm text-gray-600 border-r border-gray-200 pr-4">
              <FaPhoneAlt className="text-primary-500 text-xs" />
              <span className="font-medium">(212) 555-0123</span>
            </div>
            
            <Link
              to="/appointment"
              className="ml-2 bg-primary-600 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 shadow-lg shadow-primary-200 hover:shadow-xl hover:bg-primary-700 transform hover:-translate-y-0.5"
            >
              <FaCalendarCheck size={14} />
              Book Now
            </Link>
          </nav>

          {/* Mobile Menu Button - More visible */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>

        {/* Mobile Navigation - More visible */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <nav className="py-4 px-2 rounded-2xl bg-white shadow-lg border border-gray-100">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`block py-3 px-4 rounded-lg transition-all text-sm font-medium ${
                  isActive(item.href)
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Phone number in mobile menu */}
            <div className="flex items-center gap-2 px-4 py-3 text-sm text-gray-600 border-t border-gray-100 mt-2">
              <FaPhoneAlt className="text-primary-500" />
              <span className="font-medium">(212) 555-0123</span>
            </div>
            
            <Link
              to="/appointment"
              onClick={() => setIsOpen(false)}
              className="block mt-2 bg-primary-600 text-white px-6 py-3 rounded-lg text-center font-medium hover:bg-primary-700 transition-all shadow-lg shadow-primary-200"
            >
              Book Appointment
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}