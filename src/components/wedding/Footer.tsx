import { motion } from 'framer-motion';

const Footer = () => (
  <footer className="relative py-20 px-6 text-center overflow-hidden" style={{ background: 'linear-gradient(180deg, hsl(30 10% 18%), hsl(30 10% 12%))' }}>
    <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, hsl(38 60% 55%), transparent)' }} />
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
    >
      <p className="font-display text-3xl text-gold-light tracking-wider">Bravean & Keerthi</p>
      <div className="w-24 h-px mx-auto my-6" style={{ background: 'linear-gradient(90deg, transparent, hsl(38 60% 55%), transparent)' }} />
      <p className="font-sans text-xs tracking-[0.5em] uppercase text-gold-light/60 font-medium">
        27th October 2026
      </p>

      <p className="font-sans text-gold-light/40 text-sm tracking-widest mt-10">✦</p>

      <p className="font-sans text-sm text-gold-light tracking-[0.2em] mt-6 font-medium">
        Made by Keerthi Jayaraajan © 2026
      </p>
      <p className="font-sans text-xs text-gold-light/50 mt-2 italic tracking-wider">
        I make events websites so you can enjoy the party, not the planning.
      </p>
    </motion.div>
  </footer>
);

export default Footer;
