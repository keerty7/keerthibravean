import { ExternalLink, Gift, Heart, Plane } from 'lucide-react';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';
import gallery4 from '@/assets/gallery-4.jpg';

const registryItems = [
  {
    icon: Plane,
    title: 'Honeymoon Fund',
    description: 'Help us create unforgettable memories on our honeymoon. Your contribution towards our dream trip means the world to us.',
    link: '#',
    cta: 'Contribute',
  },
  {
    icon: Gift,
    title: 'John Lewis Registry',
    description: 'Browse our curated wish list of items to help us build our new home together.',
    link: '#',
    cta: 'View Registry',
  },
  {
    icon: Heart,
    title: 'Charity Donation',
    description: 'In lieu of gifts, consider a donation to one of our chosen charities close to our hearts.',
    link: '#',
    cta: 'Donate',
  },
];

const RegistryPage = () => {
  return (
    <div className="pt-16">
      <section className="py-24 md:py-32 px-6 bg-background">
        <AnimatedSection className="max-w-5xl mx-auto text-center">
          <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">Gifts</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">Gift Registry</h2>
          <p className="font-sans text-sm text-muted-foreground max-w-xl mx-auto mb-16 leading-relaxed">
            Your presence at our wedding is the greatest gift of all. However, if you wish to 
            honour us with a gift, here are a few options.
          </p>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-4">
          {registryItems.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="bg-card border border-border p-10 text-center h-full flex flex-col">
                <div className="mx-auto mb-5 w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <item.icon className="text-primary" size={20} />
                </div>
                <h3 className="font-display text-xl text-foreground mb-3">{item.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed flex-1">{item.description}</p>
                <a
                  href={item.link}
                  className="inline-flex items-center justify-center gap-2 mt-8 px-6 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-300 font-sans text-[10px] tracking-[0.25em] uppercase"
                >
                  {item.cta} <ExternalLink size={12} />
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>

      </section>

      {/* Photo + Personal Note Split */}
      <section className="bg-card border-y border-border/40">
        <div className="grid md:grid-cols-2 min-h-[50vh]">
          <div className="relative min-h-[40vh] md:min-h-0 order-last md:order-first">
            <img src={gallery4} alt="Bravean and Keerthi" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <AnimatedSection className="flex items-center justify-center px-8 py-16 md:px-16">
            <div className="max-w-sm text-center">
              <h3 className="font-display text-2xl text-foreground mb-4">A Personal Note</h3>
              <div className="w-12 h-px bg-primary mx-auto mb-6" />
              <p className="font-sans text-sm text-muted-foreground leading-[1.9]">
                We are so grateful for your love and support as we begin this new chapter together. 
                Whether you choose to give a gift or simply share in our joy, your presence means 
                everything to us. Thank you from the bottom of our hearts.
              </p>
              <p className="font-display text-lg italic text-primary mt-8">Bravean & Keerthi</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RegistryPage;
