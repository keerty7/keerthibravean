import { ExternalLink, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';
import gallery4 from '@/assets/gallery-4.jpg';

const RegistryPage = () => {
  return (
    <div className="pt-16">
      <section className="py-28 md:py-36 px-6 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-foreground/[0.015] to-transparent" />
        <AnimatedSection className="max-w-5xl mx-auto text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.3em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.6em' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="font-sans text-xs uppercase text-gold mb-5 font-medium"
          >
            Gifts
          </motion.p>
          <h2 className="font-display text-4xl md:text-6xl text-foreground mb-4">Gift Registry</h2>
          <div className="divider-ornament max-w-[200px] mx-auto mb-10">
            <span className="font-display text-gold/60 italic text-sm">✦</span>
          </div>
          <p className="font-sans text-sm text-muted-foreground max-w-xl mx-auto mb-20 leading-[2]">
            Your presence at our wedding is the greatest gift of all. However, if you wish to 
            honour us with a gift, we would be grateful for a contribution towards our future together.
          </p>
        </AnimatedSection>

        <AnimatedSection className="max-w-sm mx-auto relative z-10">
          <motion.div
            whileHover={{ y: -6, boxShadow: '0 25px 50px -15px hsl(38 35% 58% / 0.18)' }}
            transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
            className="bg-card border border-border/60 p-14 text-center ring-1 ring-border/20 ring-offset-4 ring-offset-background"
          >
            <div className="mx-auto mb-7 w-16 h-16 rounded-full bg-gradient-to-br from-primary/15 to-primary/5 flex items-center justify-center ring-1 ring-primary/10">
              <Heart className="text-primary" size={24} />
            </div>
            <h3 className="font-display text-2xl text-foreground mb-4">Gift Contribution</h3>
            <p className="font-sans text-sm text-muted-foreground leading-[2] mb-12">
              Help us start our married life together. Your contribution towards our future means the world to us.
            </p>
            <a
              href="https://prezola.com/buy/view/274287"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-10 py-4 bg-foreground text-background hover:bg-foreground/90 transition-all duration-500 font-sans text-xs tracking-[0.3em] uppercase group font-medium"
            >
              Contribute <ExternalLink size={12} className="group-hover:translate-x-0.5 transition-transform duration-300" />
            </a>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* Photo + Personal Note Split */}
      <section className="bg-card border-y border-border/20 overflow-hidden">
        <div className="grid md:grid-cols-2 min-h-[50vh]">
          <motion.div
            initial={{ opacity: 0, scale: 1.08 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.25, 0.4, 0.25, 1] }}
            className="relative min-h-[40vh] md:min-h-0 order-last md:order-first"
          >
            <img src={gallery4} alt="Bravean and Keerthi" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-card/20 hidden md:block" />
          </motion.div>
          <AnimatedSection direction="right" className="flex items-center justify-center px-8 py-24 md:px-20">
            <div className="max-w-xs text-center">
              <h3 className="font-display text-3xl text-foreground mb-6">A Personal Note</h3>
              <div className="divider-ornament max-w-[100px] mx-auto mb-7">
                <span className="font-display text-primary/60 italic text-xs">✦</span>
              </div>
              <p className="font-sans text-sm text-muted-foreground leading-[2]">
                We are so grateful for your love and support as we begin this new chapter together. 
                Whether you choose to give a gift or simply share in our joy, your presence means 
                everything to us. Thank you from the bottom of our hearts.
              </p>
              <p className="font-display text-xl italic text-primary mt-12">Bravean & Keerthi</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RegistryPage;
