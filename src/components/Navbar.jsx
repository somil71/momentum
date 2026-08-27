import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    { name: 'Schedule', path: '/schedule' },
    { name: 'Sponsors', path: '/sponsors' },
    { name: 'Team', path: '/team' },
    { name: 'Rules', path: '/rules' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg py-2' : 'bg-slate-900 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img src="/logo.png" alt="Momentum Logo" className="h-10 w-auto object-contain brightness-0 invert" />
          </Link>
          
          <div className="flex items-center justify-center flex-wrap gap-1 sm:gap-2">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-xs lg:text-sm font-semibold transition-all duration-300 ${
                  location.pathname === link.path 
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/20' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/register" 
              className="ml-2 sm:ml-4 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs lg:text-sm font-bold bg-white text-slate-900 hover:bg-slate-100 hover:scale-105 transition-transform"
            >
              Register Now
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
