import { useState, useEffect } from 'react';
import { Menu, X, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { profile } from '../data/profile';
import { asset } from '../lib/asset';

const navItems = [
  { name: 'Home', id: 'hero' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Certificates', id: 'certificates' },
  { name: 'Contact', id: 'contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const pos = window.scrollY + 100;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= pos) {
          setActive(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'py-3 bg-surface/90 backdrop-blur-sm shadow-sm' : 'py-5 bg-transparent'
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href="#hero" className="flex items-center gap-3">
            <img src={asset(profile.avatar)} alt={profile.name} className="w-8 h-8 rounded-full object-cover" />
            <span className="font-medium text-xl">{profile.name}</span>
          </a>
          <a
            href={asset(profile.resume)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent/90 transition"
          >
            <Eye size={16} />
            Resume
          </a>
        </div>

        <div className="flex items-center gap-2 md:gap-6">
        <nav className="hidden md:block" aria-label="Main">
          <ul className="flex space-x-8">
            {navItems.map((n) => (
              <li key={n.id} className="relative">
                <a
                  href={`#${n.id}`}
                  className={`nav-link text-sm font-medium block pb-1 ${active === n.id ? 'text-accent' : ''}`}
                >
                  {n.name}
                </a>
                {active === n.id && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            ))}
          </ul>
        </nav>

        <ThemeToggle />

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="inline-flex items-center p-2 md:hidden text-primary-800"
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-surface shadow-lg"
        >
          <ul className="container-custom py-4 flex flex-col space-y-3">
            {navItems.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={`block py-2 nav-link text-base font-medium ${active === n.id ? 'text-accent' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {n.name}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
