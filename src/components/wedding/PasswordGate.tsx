import { useState } from 'react';
import { useGuest, GuestType } from '@/contexts/GuestContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Ornament from './Ornament';

// Simple password gate - in production, this would validate against the database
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
    <div className="text-center max-w-md mx-auto">
      <h3 className="font-serif text-2xl text-foreground mb-2">Enter Your Invitation Code</h3>
      <p className="font-sans text-sm text-muted-foreground mb-6">
        Please enter the password from your invitation to access the wedding details.
      </p>
      <Ornament />
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
        <Input
          type="password"
          placeholder="Invitation password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="text-center bg-card border-gold-light/50 font-sans tracking-widest"
        />
        {error && <p className="text-destructive text-sm font-sans">{error}</p>}
        <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 font-sans text-xs tracking-[0.2em] uppercase">
          Enter
        </Button>
      </form>
    </div>
  );
};

export default PasswordGate;
