import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useGuest } from '@/contexts/GuestContext';

const WeddingNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isAuthenticated, isInvitedToCeremony, isInvitedToReception, logout } = useGuest();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/', label: 'Home' },
    ...(isAuthenticated ? [
      ...(isInvitedToCeremony || isInvitedToReception ? [
        { to: '/events', label: 'Schedule' },
        { to: '/travel', label: 'Travel' },
      ] : []),
      { to: '/moments', label: 'Moments' },
      { to: '/registry', label: 'Registry' },
      { to: '/faq', label: 'FAQs' },
      { to: '/rsvp', label: 'RSVP' },
    ] : []),
  ];

  const isHome = location.pathname === '/';
  const navBg = scrolled || !isHome
    ? 'bg-background/80 backdrop-blur-2xl border-b border-gold-light/15 shadow-sm'
    : 'bg-transparent';
  const textColor = scrolled || !isHome ? 'text-foreground' : 'text-primary-foreground';
  const mutedColor = scrolled || !isHome ? 'text-muted-foreground' : 'text-primary-foreground/60';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${navBg}`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between py-5 px-6">
        <Link to="/" className={`font-display text-2xl md:text-3xl tracking-[0.2em] ${textColor} transition-colors duration-500`}>
          B <span className="text-base italic text-gold/60">&</span> K
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-12">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative font-sans text-xs tracking-[0.25em] uppercase transition-all duration-500 hover:opacity-100 font-medium ${
                location.pathname === link.to
                  ? `${textColor} opacity-100`
                  : `${mutedColor} opacity-70`
              }`}
            >
              {link.label}
              {location.pathname === link.to && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute -bottom-1.5 left-0 right-0 h-px bg-gold"
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>
          ))}
          {isAuthenticated && (
            <button onClick={logout} className={`font-sans text-xs tracking-[0.2em] uppercase ${mutedColor} opacity-50 hover:opacity-100 transition-all duration-500 font-medium`}>
              Logout
            </button>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden ${textColor} transition-colors`}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-gold-light/20 overflow-hidden"
          >
            <div className="flex flex-col items-center gap-7 py-12">
              {links.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={`font-sans text-xs tracking-[0.3em] uppercase transition-colors font-medium ${
                      location.pathname === link.to ? 'text-gold' : 'text-muted-foreground'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              {isAuthenticated && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: links.length * 0.05, duration: 0.3 }}
                >
                  <button onClick={() => { logout(); setIsOpen(false); }} className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground font-medium">
                    Logout
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default WeddingNav;
