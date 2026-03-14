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
        <section className="py-24 md:py-32 px-6 bg-background">
          <AnimatedSection className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">Ceremony</p>
              <h2 className="font-display text-4xl md:text-5xl text-foreground">Hindu Wedding Ceremony</h2>
              <p className="font-display text-lg italic text-muted-foreground mt-3">Thirumanam</p>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Clock className="text-primary mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">Date & Time</h4>
                    <p className="font-display text-lg text-foreground mt-1">Tuesday, 27th October 2026</p>
                    <p className="font-sans text-sm text-muted-foreground">Ceremony begins at 10:00 AM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="text-primary mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">Venue</h4>
                    <p className="font-display text-lg text-foreground mt-1">Oshwal Centre</p>
                    <p className="font-sans text-sm text-muted-foreground">Coopers Lane Road, Potters Bar EN6 4DG</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Shirt className="text-primary mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">Dress Code</h4>
                    <p className="font-sans text-sm text-muted-foreground mt-1">Cultural attire — we encourage you to wear traditional clothing to honour the ceremony.</p>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <p className="font-sans text-sm text-muted-foreground leading-[1.8]">
                    Join us for a traditional Tamil Hindu wedding ceremony, rich with sacred rituals and blessings. 
                    The ceremony will include the tying of the Thali and the sacred walk around the holy fire, 
                    uniting our families in love and tradition.
                  </p>
                </div>
              </div>

              <MapEmbed query="Oshwal Centre, Coopers Lane Road, Potters Bar EN6 4DG" title="Oshwal Centre" />
            </div>
          </AnimatedSection>
        </section>
      )}

      {/* Photo + Transition */}
      {(isInvitedToCeremony && isInvitedToReception) && (
        <section className="bg-card border-y border-border/40">
          <div className="grid md:grid-cols-2 min-h-[50vh]">
            <div className="relative min-h-[40vh] md:min-h-0">
              <img src={coupleGarden} alt="Bravean and Keerthi" className="absolute inset-0 w-full h-full object-cover object-[center_20%]" />
            </div>
            <AnimatedSection className="flex items-center justify-center px-8 py-16 md:px-16">
              <div className="max-w-sm text-center">
                <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">A Few Days Later</p>
                <h3 className="font-display text-2xl md:text-3xl text-foreground mb-4">Join Us to Celebrate</h3>
                <div className="w-12 h-px bg-primary mx-auto mb-4" />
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
        <section className={`py-24 md:py-32 px-6 ${isInvitedToCeremony ? 'bg-background' : 'bg-background'}`}>
          <AnimatedSection className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">Reception</p>
              <h2 className="font-display text-4xl md:text-5xl text-foreground">Wedding Reception</h2>
              <p className="font-display text-lg italic text-muted-foreground mt-3">An Evening Celebration</p>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Clock className="text-primary mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">Date & Time</h4>
                    <p className="font-display text-lg text-foreground mt-1">Saturday, 31st October 2026</p>
                    <p className="font-sans text-sm text-muted-foreground">Arrival from 5:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="text-primary mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">Venue</h4>
                    <p className="font-display text-lg text-foreground mt-1">Warbrook House Marquee</p>
                    <p className="font-sans text-sm text-muted-foreground">The Street, Eversley, Hook RG27 0PL</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium mb-6">Evening Schedule</h4>
                  <div className="space-y-5">
                    {[
                      { time: '5:00 PM – 7:00 PM', event: 'Canapés & Welcome Drinks', desc: 'Mingle and enjoy canapés on the terrace' },
                      { time: '7:00 PM – 9:30 PM', event: 'Wedding Dinner', desc: 'Three-course dinner in the grand hall' },
                      { time: '9:30 PM onwards', event: 'Dance Floor Opens', desc: 'Dance the night away with us' },
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4 items-start pl-5 border-l border-primary/40">
                        <div>
                          <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-primary font-medium">{item.time}</p>
                          <p className="font-display text-base text-foreground mt-0.5">{item.event}</p>
                          <p className="font-sans text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <MapEmbed query="Warbrook House, Eversley, Hook RG27 0PL" title="Warbrook House" />
            </div>
          </AnimatedSection>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default EventsPage;
