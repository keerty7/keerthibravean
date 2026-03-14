import { ExternalLink, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';
import gallery4 from '@/assets/gallery-4.jpg';

const RegistryPage = () => {
  return (
    <div className="pt-16">
      <section className="py-28 md:py-36 px-6 bg-background">
        <AnimatedSection className="max-w-5xl mx-auto text-center">
          <p className="font-sans text-[10px] tracking-[0.6em] uppercase text-primary mb-4">Gifts</p>
          <h2 className="font-display text-4xl md:text-6xl text-foreground mb-4">Gift Registry</h2>
          <div className="divider-ornament max-w-xs mx-auto mb-8">
            <span className="font-display text-primary italic text-sm">♦</span>
          </div>
          <p className="font-sans text-sm text-muted-foreground max-w-xl mx-auto mb-16 leading-relaxed">
            Your presence at our wedding is the greatest gift of all. However, if you wish to 
            honour us with a gift, we would be grateful for a contribution towards our future together.
          </p>
        </AnimatedSection>

        <AnimatedSection className="max-w-md mx-auto">
          <motion.div
            whileHover={{ y: -4, boxShadow: '0 20px 40px -12px hsl(38 35% 58% / 0.15)' }}
            transition={{ duration: 0.4 }}
            className="bg-card border border-border p-12 text-center"
          >
            <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <Heart className="text-primary" size={22} />
            </div>
            <h3 className="font-display text-2xl text-foreground mb-4">Gift Contribution</h3>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-10">
              Help us start our married life together. Your contribution towards our future means the world to us.
            </p>
            <a
              href="https://prezola.com/buy/view/274287"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-500 font-sans text-[10px] tracking-[0.25em] uppercase group"
            >
              Contribute <ExternalLink size={12} className="group-hover:translate-x-0.5 transition-transform duration-300" />
            </a>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* Photo + Personal Note Split */}
      <section className="bg-card border-y border-border/30 overflow-hidden">
        <div className="grid md:grid-cols-2 min-h-[50vh]">
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.25, 0.4, 0.25, 1] }}
            className="relative min-h-[40vh] md:min-h-0 order-last md:order-first"
          >
            <img src={gallery4} alt="Bravean and Keerthi" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          <AnimatedSection direction="right" className="flex items-center justify-center px-8 py-20 md:px-16">
            <div className="max-w-sm text-center">
              <h3 className="font-display text-3xl text-foreground mb-5">A Personal Note</h3>
              <div className="divider-ornament max-w-[120px] mx-auto mb-6">
                <span className="font-display text-primary italic text-sm">♦</span>
              </div>
              <p className="font-sans text-sm text-muted-foreground leading-[2]">
                We are so grateful for your love and support as we begin this new chapter together. 
                Whether you choose to give a gift or simply share in our joy, your presence means 
                everything to us. Thank you from the bottom of our hearts.
              </p>
              <p className="font-display text-xl italic text-primary mt-10">Bravean & Keerthi</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RegistryPage;
