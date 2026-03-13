import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGuest } from '@/contexts/GuestContext';
import heroImage from '@/assets/hero-wedding.jpg';
import monogram from '@/assets/monogram-kb.png';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import CountdownTimer from '@/components/wedding/CountdownTimer';
import PasswordGate from '@/components/wedding/PasswordGate';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Ornament from '@/components/wedding/Ornament';
import Footer from '@/components/wedding/Footer';

const HomePage = () => {
  const { isAuthenticated } = useGuest();

  return (
    <div className="scroll-smooth">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Wedding" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/40" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative z-10 text-center px-6"
        >
          <img src={monogram} alt="K&B Monogram" className="h-24 w-24 md:h-32 md:w-32 mx-auto mb-6 drop-shadow-lg" />
          <p className="font-sans text-xs md:text-sm tracking-[0.4em] uppercase text-primary-foreground/80 mb-3">
            Together with their families
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-primary-foreground tracking-wide">
            Keerthi
          </h1>
          <p className="font-serif text-2xl md:text-3xl text-primary-foreground/80 italic my-2">&</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-primary-foreground tracking-wide">
            Bravean
          </h1>
          <div className="mt-8 mb-6">
            <p className="font-sans text-sm md:text-base tracking-[0.3em] uppercase text-primary-foreground/90">
              27 · 10 · 2026
            </p>
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-primary-foreground/70 mt-2">
              Oshwal Centre, Potters Bar
            </p>
          </div>
          <CountdownTimer />
          {!isAuthenticated && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-10"
            >
              <Link
                to="#rsvp-gate"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('rsvp-gate')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-block px-10 py-3 border border-primary-foreground/50 text-primary-foreground font-sans text-xs tracking-[0.3em] uppercase hover:bg-primary-foreground/10 transition-all"
              >
                RSVP
              </Link>
            </motion.div>
          )}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-px h-12 bg-primary-foreground/30 mx-auto animate-pulse" />
        </motion.div>
      </section>

      {/* Welcome */}
      <section className="section-padding bg-background">
        <AnimatedSection className="wedding-container text-center">
          <Ornament />
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
            We're Getting Married!
          </h2>
          <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            With hearts full of joy, we invite you to celebrate our love and the beginning of our 
            journey together as one. Your presence would make our special day truly unforgettable.
          </p>
          <Ornament />
        </AnimatedSection>
      </section>

      {/* Password Gate or Quick Links */}
      <section id="rsvp-gate" className="section-padding bg-champagne">
        <AnimatedSection className="wedding-container">
          {!isAuthenticated ? (
            <PasswordGate />
          ) : (
            <div className="text-center">
              <h2 className="font-serif text-3xl text-foreground mb-8">Your Wedding Details</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                {[
                  { to: '/events', label: 'Events' },
                  { to: '/travel', label: 'Travel' },
                  { to: '/registry', label: 'Registry' },
                  { to: '/rsvp', label: 'RSVP' },
                ].map(link => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="py-6 px-4 border border-gold-light/50 bg-card hover:bg-background transition-colors text-center"
                  >
                    <span className="font-sans text-xs tracking-[0.2em] uppercase text-foreground">
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </AnimatedSection>
      </section>

      {/* Mini Gallery */}
      <section className="section-padding bg-background">
        <AnimatedSection className="wedding-container">
          <h2 className="font-serif text-3xl text-center text-foreground mb-10">Our Story</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[gallery1, gallery2, gallery3].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="overflow-hidden"
              >
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
