import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useGuest } from '@/contexts/GuestContext';
import monogram from '@/assets/monogram-kb.png';

const WeddingNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, isReceptionGuest, logout } = useGuest();

  const links = [
    { to: '/', label: 'Home' },
    ...(isAuthenticated ? [
      { to: '/events', label: 'Events' },
      { to: '/travel', label: 'Travel' },
      { to: '/registry', label: 'Registry' },
      { to: '/gallery', label: 'Gallery' },
      { to: '/rsvp', label: 'RSVP' },
    ] : []),
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-gold-light/30">
      <div className="wedding-container flex items-center justify-between py-3 px-6">
        <Link to="/" className="flex items-center gap-2">
          <img src={monogram} alt="K&B" className="h-10 w-10 object-contain" />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-sans text-sm tracking-[0.2em] uppercase transition-colors hover:text-primary ${
                location.pathname === link.to ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {link.label}
            </Link>
          ))}
          {isAuthenticated && (
            <button onClick={logout} className="font-sans text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-primary transition-colors">
              Logout
            </button>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-gold-light/30 animate-fade-in">
          <div className="flex flex-col items-center gap-6 py-8">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`font-sans text-sm tracking-[0.2em] uppercase transition-colors hover:text-primary ${
                  location.pathname === link.to ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated && (
              <button onClick={() => { logout(); setIsOpen(false); }} className="font-sans text-xs tracking-[0.15em] uppercase text-muted-foreground">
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
