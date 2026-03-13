const Ornament = ({ className = '' }: { className?: string }) => (
  <div className={`flex items-center justify-center my-8 ${className}`}>
    <div className="w-12 h-px bg-primary" />
  </div>
);

export default Ornament;
