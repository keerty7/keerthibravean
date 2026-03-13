import { motion } from 'framer-motion';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';
import heroImage from '@/assets/hero-wedding.jpg';

const images = [gallery1, gallery2, gallery3, gallery4, heroImage];

const GalleryPage = () => {
  return (
    <div className="pt-16">
      <section className="py-24 md:py-32 px-6 bg-background">
        <AnimatedSection className="max-w-5xl mx-auto text-center mb-16">
          <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">Moments</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">Gallery</h2>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto columns-1 md:columns-2 lg:columns-3 gap-3 space-y-3">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="break-inside-avoid overflow-hidden"
            >
              <img
                src={img}
                alt={`Keerthi and Bravean ${i + 1}`}
                className="w-full object-cover hover:scale-[1.03] transition-transform duration-1000"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default GalleryPage;
