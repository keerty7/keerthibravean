import { motion } from 'framer-motion';
import { useState } from 'react';
import { X } from 'lucide-react';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';
import moments1 from '@/assets/moments-1.jpg';
import moments2 from '@/assets/moments-2.jpg';
import moments3 from '@/assets/moments-3.jpg';
import moments4 from '@/assets/moments-4.jpg';
import moments5 from '@/assets/moments-5.jpg';
import moments6 from '@/assets/moments-6.jpg';
import moments7 from '@/assets/moments-7.jpg';
import moments8 from '@/assets/moments-8.jpg';

const moments = [
  { src: moments1, caption: 'Winter lights and warm hearts' },
  { src: moments2, caption: 'Under the night sky together' },
  { src: moments3, caption: 'Never a dull moment with you' },
  { src: moments4, caption: 'Pizza nights with our favourite people' },
  { src: moments5, caption: 'The ones who shaped us — family is everything' },
  { src: moments6, caption: 'Celebrating together, always' },
  { src: moments7, caption: 'Where it all began — our families united' },
  { src: moments8, caption: 'Surrounded by love and friendship' },
];

const GalleryPage = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <div className="pt-16">
      <section className="py-24 md:py-32 px-6 bg-background">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-20">
          <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">Our Story</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">Moments</h2>
          <div className="divider-ornament max-w-[200px] mx-auto mb-8">
            <span className="font-display text-gold italic text-sm">✦</span>
          </div>
          <p className="font-sans text-sm text-muted-foreground leading-[2] max-w-lg mx-auto">
            The family and friends who mean the most to us — every memory captured here is a reminder of the love that surrounds our journey together.
          </p>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto columns-1 md:columns-2 gap-5 space-y-5">
          {moments.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: [0.25, 0.4, 0.25, 1] }}
              className="break-inside-avoid group cursor-pointer"
              onClick={() => setLightbox(i)}
            >
              <div className="overflow-hidden rounded-sm">
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full object-cover group-hover:scale-[1.03] transition-transform duration-1000"
                  loading={i < 2 ? 'eager' : 'lazy'}
                />
              </div>
              <p className="font-display text-sm italic text-muted-foreground mt-3 px-1">
                {item.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-xl flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-background/80 hover:text-background transition-colors"
          >
            <X size={28} />
          </button>
          <motion.img
            key={lightbox}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            src={moments[lightbox].src}
            alt={moments[lightbox].caption}
            className="max-w-full max-h-[85vh] object-contain rounded-sm"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-8 left-0 right-0 text-center font-display text-sm italic text-background/70">
            {moments[lightbox].caption}
          </p>
        </motion.div>
      )}

      <Footer />
    </div>
  );
};

export default GalleryPage;
