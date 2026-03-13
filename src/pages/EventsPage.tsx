import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Ornament from '@/components/wedding/Ornament';
import MapEmbed from '@/components/wedding/MapEmbed';
import Footer from '@/components/wedding/Footer';
import { Clock, MapPin, Shirt } from 'lucide-react';

const EventsPage = () => {
  const { isReceptionGuest } = useGuest();

  return (
    <div className="pt-16">
      {/* Hindu Wedding Ceremony */}
      <section className="section-padding bg-background">
        <AnimatedSection className="wedding-container">
          <div className="text-center mb-12">
            <Ornament />
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">Hindu Wedding Ceremony</h2>
            <p className="font-serif text-lg italic text-muted-foreground mt-2">Thirumanam</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <Clock className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium">Date & Time</h4>
                  <p className="font-serif text-lg text-foreground mt-1">Tuesday, 27th October 2026</p>
                  <p className="font-sans text-sm text-muted-foreground">Ceremony begins at 10:00 AM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium">Venue</h4>
                  <p className="font-serif text-lg text-foreground mt-1">Oshwal Centre</p>
                  <p className="font-sans text-sm text-muted-foreground">Coopers Lane Road, Potters Bar EN6 4DG</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Shirt className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium">Dress Code</h4>
                  <p className="font-sans text-sm text-muted-foreground mt-1">Cultural attire — we encourage you to wear traditional clothing to honour the ceremony.</p>
                </div>
              </div>

              <div className="border-t border-gold-light/30 pt-6">
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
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

      {/* Wedding Reception — only for reception guests */}
      {isReceptionGuest && (
        <section className="section-padding bg-champagne">
          <AnimatedSection className="wedding-container">
            <div className="text-center mb-12">
              <Ornament />
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">Wedding Reception</h2>
              <p className="font-serif text-lg italic text-muted-foreground mt-2">An Evening Celebration</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium">Venue</h4>
                    <p className="font-serif text-lg text-foreground mt-1">Warbrook House</p>
                    <p className="font-sans text-sm text-muted-foreground">The Street, Eversley, Hook RG27 0PL</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium mb-4">Evening Schedule</h4>
                  <div className="space-y-4">
                    {[
                      { time: '5:00 PM – 7:00 PM', event: 'Canapés & Welcome Drinks', desc: 'Mingle and enjoy canapés on the terrace' },
                      { time: '7:00 PM – 9:30 PM', event: 'Wedding Dinner', desc: 'Three-course dinner in the grand hall' },
                      { time: '9:30 PM onwards', event: 'Dance Floor Opens', desc: 'Dance the night away with us' },
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4 items-start pl-4 border-l-2 border-gold-light">
                        <div>
                          <p className="font-sans text-xs tracking-[0.15em] uppercase text-primary font-medium">{item.time}</p>
                          <p className="font-serif text-base text-foreground">{item.event}</p>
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
