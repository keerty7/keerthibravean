import { motion } from 'framer-motion';
import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import MapEmbed from '@/components/wedding/MapEmbed';
import Footer from '@/components/wedding/Footer';
import { Clock, MapPin, Shirt } from 'lucide-react';
import coupleGarden from '@/assets/couple-garden.jpg';

const EventsPage = () => {
  const { isInvitedToCeremony, isInvitedToReception } = useGuest();

  return (
    <div className="pt-16">
      {/* Hindu Wedding Ceremony */}
      {isInvitedToCeremony && (
        <section className="py-28 md:py-36 px-6 bg-background">
          <AnimatedSection className="max-w-5xl mx-auto">
            <div className="text-center mb-20">
              <p className="font-sans text-[10px] tracking-[0.6em] uppercase text-primary mb-4">Ceremony</p>
              <h2 className="font-display text-4xl md:text-6xl text-foreground">Hindu Wedding Ceremony</h2>
              <p className="font-display text-lg italic text-muted-foreground mt-4">Thirumanam</p>
              <div className="divider-ornament max-w-xs mx-auto mt-6">
                <span className="font-display text-primary italic text-sm">♦</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className="space-y-8">
                {[
                  {
                    icon: Clock,
                    title: 'Date & Time',
                    main: 'Tuesday, 27th October 2026',
                    sub: 'Ceremony begins at 10:00 AM',
                  },
                  {
                    icon: MapPin,
                    title: 'Venue',
                    main: 'Oshwal Centre',
                    sub: 'Coopers Lane Road, Potters Bar EN6 4DG',
                  },
                ].map((item, i) => (
                  <AnimatedSection key={i} delay={i * 0.1} direction="left">
                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <item.icon className="text-primary" size={16} />
                      </div>
                      <div>
                        <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">{item.title}</h4>
                        <p className="font-display text-lg text-foreground mt-1">{item.main}</p>
                        <p className="font-sans text-sm text-muted-foreground">{item.sub}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}

                <AnimatedSection delay={0.2} direction="left">
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Shirt className="text-primary" size={16} />
                    </div>
                    <div>
                      <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">Dress Code</h4>
                      <p className="font-sans text-sm text-muted-foreground mt-1">Cultural attire — we encourage you to wear traditional clothing to honour the ceremony.</p>
                    </div>
                  </div>
                </AnimatedSection>

                <AnimatedSection delay={0.3} direction="left">
                  <div className="border-t border-border pt-6">
                    <p className="font-sans text-sm text-muted-foreground leading-[1.9]">
                      Join us for a traditional Tamil Hindu wedding ceremony, rich with sacred rituals and blessings. 
                      The ceremony will include the tying of the Thali and the sacred walk around the holy fire, 
                      uniting our families in love and tradition.
                    </p>
                  </div>
                </AnimatedSection>
              </div>

              <AnimatedSection direction="right">
                <MapEmbed query="Oshwal Centre, Coopers Lane Road, Potters Bar EN6 4DG" title="Oshwal Centre" />
              </AnimatedSection>
            </div>
          </AnimatedSection>
        </section>
      )}

      {/* Photo + Transition */}
      {(isInvitedToCeremony && isInvitedToReception) && (
        <section className="bg-card border-y border-border/30 overflow-hidden">
          <div className="grid md:grid-cols-2 min-h-[55vh]">
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.25, 0.4, 0.25, 1] }}
              className="relative min-h-[45vh] md:min-h-0"
            >
              <img src={coupleGarden} alt="Bravean and Keerthi" className="absolute inset-0 w-full h-full object-cover object-[center_35%]" />
            </motion.div>
            <AnimatedSection direction="right" className="flex items-center justify-center px-8 py-20 md:px-16">
              <div className="max-w-sm text-center">
                <p className="font-sans text-[10px] tracking-[0.6em] uppercase text-primary mb-5">A Few Days Later</p>
                <h3 className="font-display text-3xl md:text-4xl text-foreground mb-5">Join Us to Celebrate</h3>
                <div className="divider-ornament max-w-[120px] mx-auto mb-5">
                  <span className="font-display text-primary italic text-sm">♦</span>
                </div>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  We invite you to an evening of dinner, dancing, and celebration.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Wedding Reception */}
      {isInvitedToReception && (
        <section className="py-28 md:py-36 px-6 bg-background">
          <AnimatedSection className="max-w-5xl mx-auto">
            <div className="text-center mb-20">
              <p className="font-sans text-[10px] tracking-[0.6em] uppercase text-primary mb-4">Reception</p>
              <h2 className="font-display text-4xl md:text-6xl text-foreground">Wedding Reception</h2>
              <p className="font-display text-lg italic text-muted-foreground mt-4">An Evening Celebration</p>
              <div className="divider-ornament max-w-xs mx-auto mt-6">
                <span className="font-display text-primary italic text-sm">♦</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className="space-y-8">
                {[
                  {
                    icon: Clock,
                    title: 'Date & Time',
                    main: 'Saturday, 31st October 2026',
                    sub: 'Arrival from 5:00 PM',
                  },
                  {
                    icon: MapPin,
                    title: 'Venue',
                    main: 'Warbrook House Marquee',
                    sub: 'The Street, Eversley, Hook RG27 0PL',
                  },
                ].map((item, i) => (
                  <AnimatedSection key={i} delay={i * 0.1} direction="left">
                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <item.icon className="text-primary" size={16} />
                      </div>
                      <div>
                        <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">{item.title}</h4>
                        <p className="font-display text-lg text-foreground mt-1">{item.main}</p>
                        <p className="font-sans text-sm text-muted-foreground">{item.sub}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}

                <AnimatedSection delay={0.2} direction="left">
                  <div>
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium mb-6">Evening Schedule</h4>
                    <div className="space-y-5">
                      {[
                        { time: '5:00 PM – 7:00 PM', event: 'Canapés & Welcome Drinks', desc: 'Mingle and enjoy canapés in the marquee' },
                        { time: '7:00 PM – 9:30 PM', event: 'Wedding Dinner', desc: 'Three-course dinner in the marquee' },
                        { time: '9:30 PM onwards', event: 'Dance Floor Opens', desc: 'Dance the night away with us' },
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
                          className="flex gap-4 items-start pl-5 border-l-2 border-primary/30 hover:border-primary transition-colors duration-500"
                        >
                          <div>
                            <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-primary font-medium">{item.time}</p>
                            <p className="font-display text-base text-foreground mt-0.5">{item.event}</p>
                            <p className="font-sans text-sm text-muted-foreground">{item.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              </div>

              <AnimatedSection direction="right">
                <MapEmbed query="Warbrook House, Eversley, Hook RG27 0PL" title="Warbrook House" />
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
