import { useState } from 'react';
import { useGuest, GuestType } from '@/contexts/GuestContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const PASSWORDS: Record<string, { type: GuestType; name: string }> = {
  'wedding2026': { type: 'wedding', name: 'Wedding Guest' },
  'reception2026': { type: 'reception', name: 'Reception Guest' },
  'keerthibravean': { type: 'reception', name: 'Guest' },
};

const PasswordGate = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setGuestAccess } = useGuest();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const match = PASSWORDS[password.toLowerCase().trim()];
    if (match) {
      setGuestAccess(match.type, match.name);
      setError('');
    } else {
      setError('Invalid password. Please check your invitation.');
    }
  };

  return (
    <div className="text-center max-w-sm mx-auto">
      <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">Welcome</p>
      <h3 className="font-display text-2xl md:text-3xl text-foreground mb-3">Enter Your Invitation Code</h3>
      <p className="font-sans text-sm text-muted-foreground mb-8 leading-relaxed">
        Please enter the password from your invitation to access the wedding details.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          type="password"
          placeholder="Invitation password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="text-center bg-background border-border font-sans tracking-[0.15em] h-12"
        />
        {error && <p className="text-destructive text-sm font-sans">{error}</p>}
        <Button type="submit" className="bg-foreground text-background hover:bg-foreground/90 font-sans text-[11px] tracking-[0.25em] uppercase h-12">
          Enter
        </Button>
      </form>
    </div>
  );
};

export default PasswordGate;
