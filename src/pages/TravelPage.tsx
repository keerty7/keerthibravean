import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Ornament from '@/components/wedding/Ornament';
import MapEmbed from '@/components/wedding/MapEmbed';
import Footer from '@/components/wedding/Footer';
import { Car, Train, ParkingCircle, Hotel, Bus } from 'lucide-react';

const TravelPage = () => {
  const { isReceptionGuest } = useGuest();

  return (
    <div className="pt-16">
      {/* Ceremony Travel */}
      <section className="section-padding bg-background">
        <AnimatedSection className="wedding-container">
          <div className="text-center mb-12">
            <Ornament />
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">Ceremony Travel</h2>
            <p className="font-sans text-sm text-muted-foreground mt-2">Getting to Oshwal Centre</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <Car className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium">By Car</h4>
                  <p className="font-sans text-sm text-muted-foreground mt-1">
                    Oshwal Centre is located just off Junction 24 of the M25. Follow signs for Potters Bar 
                    and continue along Coopers Lane Road. The venue is well signposted.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Train className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium">By Train</h4>
                  <p className="font-sans text-sm text-muted-foreground mt-1">
                    The nearest station is Potters Bar (Great Northern line from King's Cross, approx. 20 minutes). 
                    A taxi from the station takes approximately 5 minutes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <ParkingCircle className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium">Parking</h4>
                  <p className="font-sans text-sm text-muted-foreground mt-1">
                    Free parking is available on site at Oshwal Centre with ample space for all guests. 
                    Please follow the marshals' directions on arrival.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-sage-light rounded border border-gold-light/20">
                <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium mb-2">Travel Tips</h4>
                <ul className="font-sans text-sm text-muted-foreground space-y-2">
                  <li>• Please arrive 15 minutes before the ceremony</li>
                  <li>• Remove shoes before entering the ceremony hall</li>
                  <li>• Photography is welcome during the ceremony</li>
                </ul>
              </div>
            </div>

            <MapEmbed query="Oshwal Centre, Coopers Lane Road, Potters Bar EN6 4DG" title="Oshwal Centre" />
          </div>
        </AnimatedSection>
      </section>

      {/* Reception Travel — only for reception guests */}
      {isReceptionGuest && (
        <section className="section-padding bg-champagne">
          <AnimatedSection className="wedding-container">
            <div className="text-center mb-12">
              <Ornament />
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">Reception Travel</h2>
              <p className="font-sans text-sm text-muted-foreground mt-2">Getting to Warbrook House</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Car className="text-primary mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium">By Car</h4>
                    <p className="font-sans text-sm text-muted-foreground mt-1">
                      Warbrook House is located in Eversley, Hampshire. From the M3, take Junction 4A and 
                      follow the A327 towards Eversley. The venue is approximately 1 hour from central London.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Bus className="text-primary mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium">Shuttle Service</h4>
                    <p className="font-sans text-sm text-muted-foreground mt-1">
                      A complimentary shuttle will run between the ceremony venue and reception. 
                      Departure times will be shared closer to the date. Return shuttles to 
                      recommended hotels will also be provided.
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-4 mb-6">
                    <Hotel className="text-primary mt-1 shrink-0" size={20} />
                    <h4 className="font-sans text-sm tracking-[0.15em] uppercase text-foreground font-medium">Recommended Hotels</h4>
                  </div>
                  <div className="space-y-4">
                    {[
                      {
                        name: 'Warbrook House Hotel',
                        desc: 'Stay at the reception venue itself. Limited rooms available.',
                        code: 'KB2026',
                        link: '#',
                      },
                      {
                        name: 'The Elvetham Hotel',
                        desc: 'A nearby country house hotel, 10 minutes from the venue.',
                        code: 'KEERTHIBRAVEAN',
                        link: '#',
                      },
                      {
                        name: 'Holiday Inn Fleet',
                        desc: 'Budget-friendly option, 15 minutes drive from the venue.',
                        code: 'WEDDING26',
                        link: '#',
                      },
                    ].map((hotel, i) => (
                      <div key={i} className="p-5 bg-card rounded border border-gold-light/20">
                        <h5 className="font-serif text-base text-foreground">{hotel.name}</h5>
                        <p className="font-sans text-sm text-muted-foreground mt-1">{hotel.desc}</p>
                        <p className="font-sans text-xs text-primary mt-2">
                          Group block code: <span className="font-medium">{hotel.code}</span>
                        </p>
                        <a
                          href={hotel.link}
                          className="inline-block mt-2 font-sans text-xs tracking-[0.15em] uppercase text-primary hover:text-foreground transition-colors"
                        >
                          Book Now →
                        </a>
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

export default TravelPage;
