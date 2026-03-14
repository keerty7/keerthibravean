import { motion } from 'framer-motion';

const Footer = () => (
  <footer className="py-20 px-6 bg-foreground text-center overflow-hidden">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
    >
      <p className="font-display text-3xl text-background/90 tracking-wider">Bravean & Keerthi</p>
      <div className="w-16 h-px bg-primary/40 mx-auto my-6" />
      <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-background/40">
        27th October 2026
      </p>
      <p className="font-sans text-[10px] text-background/20 mt-10">
        Made with love
      </p>
    </motion.div>
  </footer>
);

export default Footer;
