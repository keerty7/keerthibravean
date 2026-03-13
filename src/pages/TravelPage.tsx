import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import MapEmbed from '@/components/wedding/MapEmbed';
import Footer from '@/components/wedding/Footer';
import { Car, Train, ParkingCircle, Hotel, Bus } from 'lucide-react';

const TravelPage = () => {
  const { isInvitedToCeremony, isInvitedToReception } = useGuest();

  return (
    <div className="pt-16">
      {isInvitedToCeremony && (
        <section className="py-24 md:py-32 px-6 bg-background">
          <AnimatedSection className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">Getting There</p>
              <h2 className="font-display text-4xl md:text-5xl text-foreground">Ceremony Travel</h2>
              <p className="font-sans text-sm text-muted-foreground mt-3">Getting to Oshwal Centre</p>
            </div>

            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Car className="text-primary mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">By Car</h4>
                    <p className="font-sans text-sm text-muted-foreground mt-1 leading-relaxed">
                      Oshwal Centre is located just off Junction 24 of the M25. Follow signs for Potters Bar 
                      and continue along Coopers Lane Road.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Train className="text-primary mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">By Train</h4>
                    <p className="font-sans text-sm text-muted-foreground mt-1 leading-relaxed">
                      The nearest station is Potters Bar (Great Northern line from King's Cross, approx. 20 minutes). 
                      A taxi from the station takes approximately 5 minutes.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <ParkingCircle className="text-primary mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">Parking</h4>
                    <p className="font-sans text-sm text-muted-foreground mt-1 leading-relaxed">
                      Free parking is available on site with ample space. Please follow the marshals' directions on arrival.
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-card border border-border">
                  <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium mb-3">Travel Tips</h4>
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
      )}

      {isInvitedToReception && (
        <section className={`py-24 md:py-32 px-6 ${isInvitedToCeremony ? 'bg-card border-y border-border/40' : 'bg-background'}`}>
          <AnimatedSection className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">Reception</p>
              <h2 className="font-display text-4xl md:text-5xl text-foreground">Reception Travel</h2>
              <p className="font-sans text-sm text-muted-foreground mt-3">Getting to Warbrook House</p>
            </div>

            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Car className="text-primary mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">By Car</h4>
                    <p className="font-sans text-sm text-muted-foreground mt-1 leading-relaxed">
                      From the M3, take Junction 4A and follow the A327 towards Eversley. Approximately 1 hour from central London.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Bus className="text-primary mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">Shuttle Service</h4>
                    <p className="font-sans text-sm text-muted-foreground mt-1 leading-relaxed">
                      A complimentary shuttle will run between the ceremony venue and reception. 
                      Return shuttles to recommended hotels will also be provided.
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-4 mb-6">
                    <Hotel className="text-primary mt-1 shrink-0" size={18} />
                    <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">Recommended Hotels</h4>
                  </div>
                  <div className="space-y-3">
                    {[
                      { name: 'Warbrook House Hotel', desc: 'Stay at the reception venue. Limited rooms.', code: 'KB2026', link: '#' },
                      { name: 'The Elvetham Hotel', desc: '10 minutes from the venue.', code: 'KEERTHIBRAVEAN', link: '#' },
                      { name: 'Holiday Inn Fleet', desc: '15 minutes drive, budget-friendly.', code: 'WEDDING26', link: '#' },
                    ].map((hotel, i) => (
                      <div key={i} className="p-5 bg-background border border-border">
                        <h5 className="font-display text-base text-foreground">{hotel.name}</h5>
                        <p className="font-sans text-sm text-muted-foreground mt-1">{hotel.desc}</p>
                        <p className="font-sans text-[10px] text-primary mt-2 tracking-wider">
                          Group code: <span className="font-medium">{hotel.code}</span>
                        </p>
                        <a href={hotel.link} className="inline-block mt-2 font-sans text-[10px] tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors">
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
