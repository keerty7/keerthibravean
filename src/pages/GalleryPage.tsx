import { motion } from 'framer-motion';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Ornament from '@/components/wedding/Ornament';
import Footer from '@/components/wedding/Footer';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import heroImage from '@/assets/hero-wedding.jpg';

const images = [gallery1, gallery2, gallery3, heroImage, gallery1, gallery2];

const GalleryPage = () => {
  return (
    <div className="pt-16">
      <section className="section-padding bg-background">
        <AnimatedSection className="wedding-container text-center mb-12">
          <Ornament />
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">Gallery</h2>
          <p className="font-sans text-sm text-muted-foreground mt-2">Moments we treasure</p>
        </AnimatedSection>

        <div className="wedding-container columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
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
                alt={`Gallery ${i + 1}`}
                className="w-full object-cover hover:scale-105 transition-transform duration-700"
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
