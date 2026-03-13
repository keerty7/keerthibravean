import monogram from '@/assets/monogram-kb.png';

const Footer = () => (
  <footer className="section-padding bg-card text-center border-t border-gold-light/20">
    <img src={monogram} alt="K&B" className="h-16 w-16 object-contain mx-auto mb-4 opacity-60" />
    <p className="font-serif text-lg text-foreground">Keerthi & Bravean</p>
    <p className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mt-2">
      27th October 2026
    </p>
    <p className="font-sans text-xs text-muted-foreground mt-6">
      Made with love
    </p>
  </footer>
);

export default Footer;
