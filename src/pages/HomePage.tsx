import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useGuest } from '@/contexts/GuestContext';
import heroImage from '@/assets/hero-wedding.jpg';
import gallery1 from '@/assets/gallery-1.jpg';
import CountdownTimer from '@/components/wedding/CountdownTimer';
import HouseholdLookup from '@/components/wedding/HouseholdLookup';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';

const HomePage = () => {
  const { isAuthenticated, household, isInvitedToCeremony, isInvitedToReception } = useGuest();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const navLinks = [
    ...(isInvitedToCeremony || isInvitedToReception ? [{ to: '/events', label: 'Events' }] : []),
    ...(isInvitedToCeremony || isInvitedToReception ? [{ to: '/travel', label: 'Travel' }] : []),
    { to: '/registry', label: 'Registry' },
    { to: '/faq', label: 'FAQ' },
    { to: '/rsvp', label: 'RSVP' },
  ];

  return (
    <div className="scroll-smooth">
      {/* Hero with parallax */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" style={{ scale: heroScale }}>
          <img src={heroImage} alt="Bravean and Keerthi" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
        </motion.div>
        <motion.div
          style={{ y: textY, opacity: heroOpacity }}
          className="relative z-10 text-center px-6"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.5em' }}
            transition={{ delay: 0.3, duration: 1.5, ease: 'easeOut' }}
            className="font-sans text-[10px] md:text-xs uppercase text-white/60 mb-8"
          >
            Together with their families
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
            className="font-display text-6xl md:text-8xl lg:text-9xl text-white tracking-wider leading-none"
          >
            Bravean
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="font-display text-2xl md:text-3xl text-white/50 italic my-4"
          >
            &
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
            className="font-display text-6xl md:text-8xl lg:text-9xl text-white tracking-wider leading-none"
          >
            Keerthi
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="mt-12"
          >
            <p className="font-sans text-xs md:text-sm tracking-[0.5em] uppercase text-white/70">
              27th October 2026
            </p>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-white/40 mt-2">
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
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="w-px h-16 bg-gradient-to-b from-white/30 to-transparent mx-auto"
          />
        </motion.div>
      </section>

      {/* Love Story */}
      <section className="py-28 md:py-40 px-6 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-foreground/[0.02] to-transparent" />
        <AnimatedSection className="max-w-2xl mx-auto text-center">
          <p className="font-sans text-[10px] tracking-[0.6em] uppercase text-primary mb-6">Our Wedding</p>
          <h2 className="font-display text-4xl md:text-6xl text-foreground leading-tight mb-10">
            Our Love Story
          </h2>
          <div className="divider-ornament max-w-xs mx-auto mb-10">
            <span className="font-display text-primary italic text-sm">♦</span>
          </div>
          <p className="font-sans text-sm md:text-base text-muted-foreground leading-[2] max-w-xl mx-auto">
            Our love story started with a spark and grew stronger with every cup of chai we shared. What began as simple moments together slowly became a journey filled with laughter, warmth, and countless memories. We can't wait to celebrate this next chapter surrounded by the people who mean the most to us.
          </p>
        </AnimatedSection>
      </section>

      {/* Full-width Photo with reveal */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.2 }}
        className="overflow-hidden"
      >
        <motion.img
          whileInView={{ scale: [1.05, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.25, 0.4, 0.25, 1] }}
          src={gallery1}
          alt="Bravean and Keerthi"
          className="w-full h-auto object-contain"
        />
      </motion.section>

      {/* Countdown */}
      <section className="py-28 md:py-40 px-6 bg-card border-y border-border/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-transparent to-primary/[0.02]" />
        <AnimatedSection className="max-w-3xl mx-auto text-center relative z-10">
          <p className="font-sans text-[10px] tracking-[0.6em] uppercase text-primary mb-10">Counting Down</p>
          <CountdownTimer />
        </AnimatedSection>
      </section>

      {/* Guest Lookup */}
      <section id="rsvp-gate" className="py-28 md:py-40 px-6 bg-background">
        <AnimatedSection className="max-w-3xl mx-auto">
          {!isAuthenticated ? (
            <HouseholdLookup />
          ) : (
            <div className="text-center">
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-12">Your Wedding Details</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.6 }}
                  >
                    <Link
                      to={link.to}
                      className="block py-6 px-4 border border-border bg-card hover:border-primary hover:shadow-lg transition-all duration-500 text-center group"
                    >
                      <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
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
