import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
        { to: '/events', label: 'Events' },
        { to: '/travel', label: 'Travel' },
      ] : []),
      { to: '/registry', label: 'Registry' },
      { to: '/gallery', label: 'Gallery' },
      { to: '/rsvp', label: 'RSVP' },
    ] : []),
  ];

  const isHome = location.pathname === '/';
  const navBg = scrolled || !isHome
    ? 'bg-background/95 backdrop-blur-md border-b border-border/40'
    : 'bg-transparent';
  const textColor = scrolled || !isHome ? 'text-foreground' : 'text-primary-foreground';
  const mutedColor = scrolled || !isHome ? 'text-muted-foreground' : 'text-primary-foreground/70';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">
        <Link to="/" className={`font-display text-xl tracking-[0.15em] ${textColor} transition-colors`}>
          B <span className="text-sm italic">&</span> K
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-10">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-sans text-[11px] tracking-[0.25em] uppercase transition-colors duration-300 hover:opacity-100 ${
                location.pathname === link.to ? `${textColor} opacity-100` : `${mutedColor} opacity-80`
              }`}
            >
              {link.label}
            </Link>
          ))}
          {isAuthenticated && (
            <button onClick={logout} className={`font-sans text-[11px] tracking-[0.2em] uppercase ${mutedColor} opacity-60 hover:opacity-100 transition-opacity`}>
              Logout
            </button>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden ${textColor}`}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-border/40 animate-fade-in">
          <div className="flex flex-col items-center gap-6 py-10">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`font-sans text-[11px] tracking-[0.25em] uppercase transition-colors ${
                  location.pathname === link.to ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated && (
              <button onClick={() => { logout(); setIsOpen(false); }} className="font-sans text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default WeddingNav;
