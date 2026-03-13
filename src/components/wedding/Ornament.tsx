const Ornament = ({ className = '' }: { className?: string }) => (
  <div className={`divider-ornament ${className}`}>
    <span className="text-gold text-lg font-serif">✦</span>
  </div>
);

export default Ornament;
