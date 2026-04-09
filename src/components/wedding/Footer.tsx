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
      <div className="w-16 h-px mx-auto my-6" style={{ background: 'linear-gradient(90deg, transparent, hsl(38 60% 55%), transparent)' }} />
      <p className="font-sans text-xs tracking-[0.5em] uppercase text-gold-light/60 font-medium">
        27th October 2026
      </p>
      <p className="font-sans text-xs text-background/30 mt-10">
        Made by Keerthi Jayaraajan © 2026
      </p>
      <p className="font-sans text-[10px] text-background/20 mt-2 italic">
        I make events websites so you can enjoy the party, not the planning.
      </p>
    </motion.div>
  </footer>
);

export default Footer;
