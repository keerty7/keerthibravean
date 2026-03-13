import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGuest } from '@/contexts/GuestContext';
import heroImage from '@/assets/hero-wedding.jpg';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';
import CountdownTimer from '@/components/wedding/CountdownTimer';
import Autoplay from 'embla-carousel-autoplay';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import HouseholdLookup from '@/components/wedding/HouseholdLookup';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';

const HomePage = () => {
  const { isAuthenticated, household, isInvitedToCeremony, isInvitedToReception } = useGuest();

  const navLinks = [
    ...(isInvitedToCeremony || isInvitedToReception ? [{ to: '/events', label: 'Events' }] : []),
    ...(isInvitedToCeremony || isInvitedToReception ? [{ to: '/travel', label: 'Travel' }] : []),
    { to: '/registry', label: 'Registry' },
    { to: '/rsvp', label: 'RSVP' },
  ];

  return (
    <div className="scroll-smooth">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Bravean and Keerthi" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/50" />
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="relative z-10 text-center px-6"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-sans text-[10px] md:text-xs tracking-[0.5em] uppercase text-white/70 mb-6"
          >
            Together with their families
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="font-display text-6xl md:text-8xl lg:text-9xl text-white tracking-wider leading-none"
          >
            Bravean
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="font-display text-2xl md:text-3xl text-white/70 italic my-3"
          >
            &
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="font-display text-6xl md:text-8xl lg:text-9xl text-white tracking-wider leading-none"
          >
            Keerthi
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="mt-10"
          >
            <p className="font-sans text-xs md:text-sm tracking-[0.4em] uppercase text-white/80">
              27th October 2026
            </p>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-white/50 mt-2">
              Oshwal Centre · Potters Bar
            </p>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-px h-16 bg-white/20 mx-auto" />
        </motion.div>
      </section>

      {/* Welcome */}
      <section className="py-24 md:py-32 px-6 bg-background">
        <AnimatedSection className="max-w-2xl mx-auto text-center">
          <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-6">Our Wedding</p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground leading-tight mb-8">
            Our Love Story
          </h2>
          <div className="w-12 h-px bg-primary mx-auto mb-8" />
          <p className="font-sans text-sm md:text-base text-muted-foreground leading-[1.9] max-w-xl mx-auto">
            Our love story started with a spark and grew stronger with every cup of chai we shared. What began as simple moments together slowly became a journey filled with laughter, warmth, and countless memories. We can't wait to celebrate this next chapter surrounded by the people who mean the most to us.
          </p>
        </AnimatedSection>
      </section>

      {/* Countdown */}
      <section className="py-20 md:py-28 px-6 bg-card border-y border-border/40">
        <AnimatedSection className="max-w-3xl mx-auto text-center">
          <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-8">Counting Down</p>
          <CountdownTimer />
        </AnimatedSection>
      </section>

      {/* Photo slideshow */}
      <section className="py-24 md:py-32 px-6 bg-background">
        <AnimatedSection className="max-w-4xl mx-auto">
          <Carousel
            opts={{ loop: true }}
            plugins={[Autoplay({ delay: 4000, stopOnInteraction: false })]}
            className="w-full"
          >
            <CarouselContent>
              {[gallery1, gallery2, gallery3, gallery4].map((img, i) => (
                <CarouselItem key={i}>
                  <div className="overflow-hidden aspect-[4/3] md:aspect-[16/9]">
                    <img
                      src={img}
                      alt={`Bravean and Keerthi ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </AnimatedSection>
      </section>

      {/* Guest Lookup / Personalised Links */}
      <section id="rsvp-gate" className="py-24 md:py-32 px-6 bg-card border-y border-border/40">
        <AnimatedSection className="max-w-3xl mx-auto">
          {!isAuthenticated ? (
            <HouseholdLookup />
          ) : (
            <div className="text-center">
              <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">
                Welcome, {household?.householdName}
              </p>
              <h2 className="font-display text-3xl text-foreground mb-10">Your Wedding Details</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
                {navLinks.map(link => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="py-5 px-4 border border-border bg-background hover:border-primary transition-colors duration-300 text-center group"
                  >
                    <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-muted-foreground group-hover:text-foreground transition-colors">
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
