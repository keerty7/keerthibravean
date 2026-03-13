import { useState, useEffect } from 'react';

const WEDDING_DATE = new Date(2026, 9, 27, 10, 0, 0).getTime(); // Oct 27, 2026 10:00 local

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const diff = WEDDING_DATE - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-4 md:gap-8 justify-center">
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-4 md:gap-8">
          <div className="text-center">
            <div className="w-20 h-20 md:w-28 md:h-28 border border-border/60 bg-background flex items-center justify-center mb-3">
              <span className="font-serif text-3xl md:text-5xl text-foreground tabular-nums">
                {String(unit.value).padStart(2, '0')}
              </span>
            </div>
            <span className="font-sans text-[9px] md:text-[10px] tracking-[0.35em] uppercase text-muted-foreground">
              {unit.label}
            </span>
          </div>
          {i < units.length - 1 && (
            <span className="font-serif text-xl md:text-2xl text-muted-foreground/40 mb-8 hidden md:block">:</span>
          )}
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
