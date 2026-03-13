import { ExternalLink, Gift, Heart, Plane } from 'lucide-react';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Ornament from '@/components/wedding/Ornament';
import Footer from '@/components/wedding/Footer';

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
      <section className="section-padding bg-background">
        <AnimatedSection className="wedding-container text-center">
          <Ornament />
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Gift Registry</h2>
          <p className="font-sans text-base text-muted-foreground max-w-xl mx-auto mb-12">
            Your presence at our wedding is the greatest gift of all. However, if you wish to 
            honour us with a gift, here are a few options.
          </p>
        </AnimatedSection>

        <div className="wedding-container grid md:grid-cols-3 gap-6">
          {registryItems.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="bg-card border border-gold-light/30 p-8 text-center h-full flex flex-col">
                <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-champagne flex items-center justify-center">
                  <item.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3">{item.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed flex-1">{item.description}</p>
                <a
                  href={item.link}
                  className="inline-flex items-center justify-center gap-2 mt-6 px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all font-sans text-xs tracking-[0.2em] uppercase"
                >
                  {item.cta} <ExternalLink size={14} />
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Gift Message */}
        <AnimatedSection className="wedding-container mt-16">
          <div className="bg-champagne p-8 md:p-12 text-center rounded">
            <h3 className="font-serif text-2xl text-foreground mb-3">A Personal Note</h3>
            <p className="font-sans text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
              We are so grateful for your love and support as we begin this new chapter together. 
              Whether you choose to give a gift or simply share in our joy, your presence means 
              everything to us. Thank you from the bottom of our hearts.
            </p>
            <p className="font-serif text-lg italic text-primary mt-6">Keerthi & Bravean</p>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
};

export default RegistryPage;
