import { motion } from 'framer-motion';
import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';
import { Clock, MapPin, Sparkles } from 'lucide-react';
import coupleGarden from '@/assets/couple-garden.jpg';
import oshwalCentre from '@/assets/oshwal-centre.jpg';
import warbrookHouse from '@/assets/warbrook-house.jpg';

const IconBadge = ({ children }: { children: React.ReactNode }) => (
  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/15 to-primary/5 flex items-center justify-center shrink-0 mt-0.5 ring-1 ring-primary/10">
    {children}
  </div>
);

const EventsPage = () => {
  const { isInvitedToCeremony, isInvitedToReception } = useGuest();

  return (
    <div className="pt-16">
      {/* Hindu Wedding Ceremony */}
      {isInvitedToCeremony && (
        <section className="py-28 md:py-36 px-6 bg-background relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-foreground/[0.015] to-transparent" />
          <AnimatedSection className="max-w-5xl mx-auto relative z-10">
            <div className="text-center mb-20">
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.3em' }}
                whileInView={{ opacity: 1, letterSpacing: '0.6em' }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
                className="font-sans text-xs uppercase text-gold mb-5 font-medium"
              >
                Ceremony
              </motion.p>
              <h2 className="font-display text-4xl md:text-6xl text-foreground">Hindu Wedding Ceremony</h2>
              <p className="font-display text-lg italic text-muted-foreground/70 mt-4">Thirumanam</p>
              <div className="divider-ornament max-w-[200px] mx-auto mt-8">
                <span className="font-display text-gold/60 italic text-sm">✦</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className="space-y-10">
                {[
                  {
                    icon: <Clock className="text-primary" size={16} />,
                    title: 'Date & Time',
                    main: 'Tuesday, 27th October 2026',
                    sub: 'Ceremony begins at 10:00 AM',
                  },
                  {
                    icon: <MapPin className="text-primary" size={16} />,
                    title: 'Venue',
                    main: 'Oshwal Centre',
                    sub: 'Coopers Lane Road, Potters Bar EN6 4DG',
                  },
                  {
                    icon: <Sparkles className="text-primary" size={16} />,
                    title: 'Dress Code',
                    main: 'Cultural Attire',
                    sub: 'We encourage you to wear traditional clothing to honour the ceremony.',
                  },
                ].map((item, i) => (
                  <AnimatedSection key={i} delay={i * 0.12} direction="left">
                    <div className="flex items-start gap-5">
                      <IconBadge>{item.icon}</IconBadge>
                      <div>
                        <h4 className="font-sans text-xs tracking-[0.25em] uppercase text-muted-foreground font-medium">{item.title}</h4>
                        <p className="font-display text-lg text-foreground mt-1.5">{item.main}</p>
                        <p className="font-sans text-sm text-muted-foreground mt-0.5 leading-relaxed">{item.sub}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}

                <AnimatedSection delay={0.35} direction="left">
                  <div className="border-t border-border/50 pt-8 mt-2">
                    <p className="font-sans text-sm text-muted-foreground leading-[2]">
                      Join us for a traditional Tamil Hindu wedding ceremony, rich with sacred rituals and blessings. 
                      The ceremony will include the tying of the Thali and the sacred walk around the holy fire, 
                      uniting our families in love and tradition.
                    </p>
                  </div>
                </AnimatedSection>
              </div>

              <AnimatedSection direction="right">
                <motion.img
                  src={oshwalCentre}
                  alt="Oshwal Centre"
                  className="w-full h-64 md:h-80 object-cover rounded-lg shadow-lg"
                  initial={{ opacity: 0, scale: 1.05 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
                />
              </AnimatedSection>
            </div>
          </AnimatedSection>
        </section>
      )}

      {/* Photo + Transition */}
      {(isInvitedToCeremony && isInvitedToReception) && (
        <section className="bg-card border-y border-border/20 overflow-hidden">
          <div className="grid md:grid-cols-2 min-h-[55vh]">
            <motion.div
              initial={{ opacity: 0, scale: 1.08 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.25, 0.4, 0.25, 1] }}
              className="relative min-h-[45vh] md:min-h-0"
            >
              <img src={coupleGarden} alt="Bravean and Keerthi" className="absolute inset-0 w-full h-full object-cover object-[center_35%]" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-card/20 hidden md:block" />
            </motion.div>
            <AnimatedSection direction="right" className="flex items-center justify-center px-8 py-24 md:px-20">
              <div className="max-w-xs text-center">
                <motion.p
                  initial={{ opacity: 0, letterSpacing: '0.3em' }}
                  whileInView={{ opacity: 1, letterSpacing: '0.6em' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2 }}
                  className="font-sans text-xs uppercase text-gold mb-6 font-medium"
                >
                  A Few Days Later
                </motion.p>
                <h3 className="font-display text-3xl md:text-4xl text-foreground mb-6 leading-snug">Join Us to Celebrate</h3>
                <div className="divider-ornament max-w-[100px] mx-auto mb-6">
                  <span className="font-display text-gold/60 italic text-sm">✦</span>
                </div>
                <p className="font-sans text-sm text-muted-foreground leading-[1.9]">
                  We invite you to an evening of dinner, dancing, and celebration.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Wedding Reception */}
      {isInvitedToReception && (
        <section className="py-28 md:py-36 px-6 bg-background relative overflow-hidden">
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-foreground/[0.015] to-transparent" />
          <AnimatedSection className="max-w-5xl mx-auto relative z-10">
            <div className="text-center mb-20">
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.3em' }}
                whileInView={{ opacity: 1, letterSpacing: '0.6em' }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
                className="font-sans text-xs uppercase text-gold mb-5 font-medium"
              >
                Reception
              </motion.p>
              <h2 className="font-display text-4xl md:text-6xl text-foreground">Wedding Reception</h2>
              <p className="font-display text-lg italic text-muted-foreground/70 mt-4">An Evening Celebration</p>
              <div className="divider-ornament max-w-[200px] mx-auto mt-8">
                <span className="font-display text-gold/60 italic text-sm">✦</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className="space-y-10">
                {[
                  {
                    icon: <Clock className="text-primary" size={16} />,
                    title: 'Date & Time',
                    main: 'Saturday, 31st October 2026',
                    sub: 'Arrival from 5:00 PM',
                  },
                  {
                    icon: <MapPin className="text-primary" size={16} />,
                    title: 'Venue',
                    main: 'Warbrook House Marquee',
                    sub: 'The Street, Eversley, Hook RG27 0PL',
                  },
                  {
                    icon: <Sparkles className="text-primary" size={16} />,
                    title: 'Dress Code',
                    main: 'Black Tie',
                    sub: 'Lehengas, dresses, sarees, and suits all welcome.',
                  },
                ].map((item, i) => (
                  <AnimatedSection key={i} delay={i * 0.12} direction="left">
                    <div className="flex items-start gap-5">
                      <IconBadge>{item.icon}</IconBadge>
                      <div>
                        <h4 className="font-sans text-xs tracking-[0.25em] uppercase text-muted-foreground font-medium">{item.title}</h4>
                        <p className="font-display text-lg text-foreground mt-1.5">{item.main}</p>
                        <p className="font-sans text-sm text-muted-foreground mt-0.5 leading-relaxed">{item.sub}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}

                <AnimatedSection delay={0.35} direction="left">
                  <div>
                    <h4 className="font-sans text-xs tracking-[0.25em] uppercase text-muted-foreground font-medium mb-7">Evening Schedule</h4>
                    <div className="space-y-6">
                      {[
                        { time: '5:00 PM – 7:00 PM', event: 'Canapés & Welcome Drinks', desc: 'Mingle and enjoy canapés in the marquee' },
                        { time: '7:00 PM – 9:30 PM', event: 'Wedding Dinner', desc: 'Three-course dinner in the marquee' },
                        { time: '9:30 PM – 12:00 AM', event: 'Dance Floor Opens', desc: 'Dance the night away with us' },
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 + i * 0.12, duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
                          className="group flex gap-4 items-start pl-6 border-l-2 border-gold/20 hover:border-gold/60 transition-all duration-500"
                        >
                          <div>
                            <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold/80 font-medium group-hover:text-gold transition-colors duration-300">{item.time}</p>
                            <p className="font-display text-base text-foreground mt-1">{item.event}</p>
                            <p className="font-sans text-sm text-muted-foreground">{item.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              </div>

              <AnimatedSection direction="right">
                <motion.img
                  src={warbrookHouse}
                  alt="Warbrook House"
                  className="w-full h-64 md:h-80 object-cover rounded-lg shadow-lg"
                  initial={{ opacity: 0, scale: 1.05 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
                />
              </AnimatedSection>
            </div>
          </AnimatedSection>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default EventsPage;
