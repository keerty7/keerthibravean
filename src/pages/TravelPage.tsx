import { motion } from 'framer-motion';
import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import MapEmbed from '@/components/wedding/MapEmbed';
import Footer from '@/components/wedding/Footer';
import { Car, Train, ParkingCircle, Hotel } from 'lucide-react';
import travelPhoto from '@/assets/travel-photo.jpg';

const IconBadge = ({ children }: { children: React.ReactNode }) => (
  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/15 to-primary/5 flex items-center justify-center shrink-0 mt-0.5 ring-1 ring-primary/10">
    {children}
  </div>
);

const TravelPage = () => {
  const { isInvitedToCeremony, isInvitedToReception } = useGuest();

  return (
    <div className="pt-16">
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
                Getting There
              </motion.p>
              <h2 className="font-display text-4xl md:text-6xl text-foreground">Ceremony Travel</h2>
              <p className="font-sans text-sm text-muted-foreground/70 mt-4">Getting to Oshwal Centre</p>
              <div className="divider-ornament max-w-[200px] mx-auto mt-8">
                <span className="font-display text-gold/60 italic text-sm">✦</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-10">
                {[
                  {
                    icon: <Car className="text-primary" size={16} />,
                    title: 'By Car',
                    desc: 'Oshwal Centre is located just off Junction 24 of the M25. Follow signs for Potters Bar and continue along Coopers Lane Road.',
                  },
                  {
                    icon: <Train className="text-primary" size={16} />,
                    title: 'By Train',
                    desc: 'The nearest station is Potters Bar (Great Northern line from King\'s Cross, approx. 20 minutes). A taxi from the station takes approximately 5 minutes.',
                  },
                  {
                    icon: <ParkingCircle className="text-primary" size={16} />,
                    title: 'Parking',
                    desc: 'Free parking is available on site with ample space. Please follow the marshals\' directions on arrival.',
                  },
                ].map((item, i) => (
                  <AnimatedSection key={i} delay={i * 0.12} direction="left">
                    <div className="flex items-start gap-5">
                      <IconBadge>{item.icon}</IconBadge>
                      <div>
                        <h4 className="font-sans text-xs tracking-[0.25em] uppercase text-foreground font-medium">{item.title}</h4>
                        <p className="font-sans text-sm text-muted-foreground mt-1.5 leading-[1.9]">{item.desc}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              <AnimatedSection direction="right">
                <MapEmbed query="Oshwal Centre, Coopers Lane Road, Potters Bar EN6 4DG" title="Oshwal Centre" />
              </AnimatedSection>
            </div>
          </AnimatedSection>
        </section>
      )}

      {isInvitedToReception && (
        <section className={`py-28 md:py-36 px-6 ${isInvitedToCeremony ? 'bg-card border-y border-border/20' : 'bg-background'} relative overflow-hidden`}>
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
              <h2 className="font-display text-4xl md:text-6xl text-foreground">Reception Travel</h2>
              <p className="font-sans text-sm text-muted-foreground/70 mt-4">Getting to Warbrook House</p>
              <div className="divider-ornament max-w-[200px] mx-auto mt-8">
                <span className="font-display text-gold/60 italic text-sm">✦</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-10">
                <AnimatedSection delay={0} direction="left">
                  <div className="flex items-start gap-5">
                    <IconBadge><Car className="text-primary" size={16} /></IconBadge>
                    <div>
                      <h4 className="font-sans text-xs tracking-[0.25em] uppercase text-foreground font-medium">By Car</h4>
                      <p className="font-sans text-sm text-muted-foreground mt-1.5 leading-[1.9]">
                        From the M3, take Junction 4A and follow the A327 towards Eversley. Approximately 1 hour from central London.
                      </p>
                    </div>
                  </div>
                </AnimatedSection>

                <AnimatedSection delay={0.12} direction="left">
                  <div className="flex items-start gap-5">
                    <IconBadge><Train className="text-primary" size={16} /></IconBadge>
                    <div>
                      <h4 className="font-sans text-xs tracking-[0.25em] uppercase text-foreground font-medium">Public Transport</h4>
                      <p className="font-sans text-sm text-muted-foreground mt-1.5 leading-[1.9]">
                        The nearest station is Winchfield (South Western Railway from London Waterloo, approx. 45 minutes). 
                        A taxi from the station takes approximately 10 minutes.
                      </p>
                    </div>
                  </div>
                </AnimatedSection>

                <AnimatedSection delay={0.24} direction="left">
                  <div className="flex items-start gap-5">
                    <IconBadge><ParkingCircle className="text-primary" size={16} /></IconBadge>
                    <div>
                      <h4 className="font-sans text-xs tracking-[0.25em] uppercase text-foreground font-medium">Parking</h4>
                      <p className="font-sans text-sm text-muted-foreground mt-1.5 leading-[1.9]">
                        There's plenty of free parking on site.
                      </p>
                    </div>
                  </div>
                </AnimatedSection>

                <AnimatedSection delay={0.36} direction="left">
                  <div>
                    <div className="flex items-start gap-5 mb-7">
                      <IconBadge><Hotel className="text-primary" size={16} /></IconBadge>
                      <h4 className="font-sans text-xs tracking-[0.25em] uppercase text-foreground font-medium mt-3">Recommended Hotels</h4>
                    </div>
                    <div className="space-y-3 ml-[60px]">
                      {[
                        { name: 'Warbrook House Hotel', desc: 'Stay at the reception venue. Limited rooms.' },
                        { name: 'The Elvetham Hotel', desc: '10 minutes from the venue.' },
                        { name: 'Holiday Inn Fleet', desc: '15 minutes drive, budget-friendly.' },
                      ].map((hotel, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                          className="p-5 bg-background/80 border border-gold-light/40 hover:border-gold/40 transition-all duration-500"
                        >
                          <h5 className="font-display text-base text-foreground">{hotel.name}</h5>
                          <p className="font-sans text-sm text-muted-foreground mt-1">{hotel.desc}</p>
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

      {/* Photo & Note Section */}
      <section className="py-28 md:py-36 px-6 bg-background relative overflow-hidden">
        <AnimatedSection className="max-w-5xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="overflow-hidden">
                <motion.img
                  whileInView={{ scale: [1.05, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, ease: [0.25, 0.4, 0.25, 1] }}
                  src={travelPhoto}
                  alt="Bravean and Keerthi"
                  className="w-full h-auto object-cover"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <div className="text-center md:text-left">
                <motion.p
                  initial={{ opacity: 0, letterSpacing: '0.3em' }}
                  whileInView={{ opacity: 1, letterSpacing: '0.6em' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2 }}
                  className="font-sans text-xs uppercase text-gold mb-5 font-medium"
                >
                  A Note From Us
                </motion.p>
                <h2 className="font-display text-3xl md:text-5xl text-foreground mb-8">We Can't Wait to See You</h2>
                <div className="divider-ornament max-w-[160px] mx-auto md:mx-0 mb-8">
                  <span className="font-display text-gold/60 italic text-sm">✦</span>
                </div>
                <p className="font-sans text-sm text-muted-foreground leading-[2.2] max-w-md mx-auto md:mx-0">
                  Whether you're travelling from near or far, we truly appreciate you making the journey to celebrate with us. 
                  Your presence means the world to us — please don't hesitate to reach out if you need any help with travel arrangements.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
};

export default TravelPage;
