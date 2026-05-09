import { useState } from 'react';
import { useGuest } from '@/contexts/GuestContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';

const HouseholdLookup = () => {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchMode, setSearchMode] = useState<'name' | 'phone'>('name');
  const { setHousehold } = useGuest();

  const resolveHousehold = (members: any[], primaryEmail: string | null) => {
    const primary = members.find(g => g.is_primary_contact) || members[0];
    setHousehold({
      householdName: primary.group_name || `${primary.first_name} ${primary.last_name}`,
      guests: members.map(g => ({
        id: g.id,
        first_name: g.first_name,
        last_name: g.last_name,
        guest_type: g.guest_type,
        invited_to_ceremony: g.invited_to_ceremony,
        invited_to_reception: g.invited_to_reception,
        max_additional_guests: g.max_additional_guests || 0,
      })),
      invitedToCeremony: members.some(g => g.invited_to_ceremony),
      invitedToReception: members.some(g => g.invited_to_reception),
      primaryContactEmail: primaryEmail,
      maxAdditionalGuests: members.reduce((sum, g) => sum + (g.max_additional_guests || 0), 0),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setError('');

    try {
      const value = searchMode === 'phone' ? code.trim() : name.trim();
      if (!value) { setSearching(false); return; }

      const { data, error: fnErr } = await supabase.functions.invoke('guest-portal', {
        body: { action: 'lookup', mode: searchMode, value },
      });

      if (fnErr || !data || data.error) {
        const code = data?.error;
        if (code === 'ambiguous') {
          setError('Multiple guests match that name. Please enter your full name (first and last) to find the right invitation.');
        } else if (code === 'not_found' && searchMode === 'phone') {
          setError("We couldn't find a guest with that phone number. Please check and try again.");
        } else if (code === 'not_found') {
          setError("We couldn't find your name on our guest list. This is an invitation-only event. If you believe this is an error, please contact us at keerthibravean@gmail.com");
        } else {
          setError('Something went wrong. Please try again.');
        }
        setSearching(false);
        return;
      }

      resolveHousehold(data.members, data.primary_email ?? null);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="text-center max-w-sm mx-auto">
      <p className="font-sans text-xs tracking-[0.5em] uppercase text-gold mb-4 font-medium">Welcome</p>
      <h3 className="font-display text-2xl md:text-3xl text-foreground mb-3">Find Your Invitation</h3>
      <p className="font-sans text-sm text-muted-foreground mb-6 leading-relaxed font-normal">
        Enter your name or mobile phone number to unlock your personalised wedding details.
      </p>

      <div className="flex justify-center gap-4 mb-6">
        <button
          type="button"
          onClick={() => { setSearchMode('name'); setError(''); }}
          className={`font-sans text-[11px] tracking-[0.2em] uppercase pb-1 border-b-2 transition-colors ${
            searchMode === 'name' ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          By Name
        </button>
        <button
          type="button"
          onClick={() => { setSearchMode('phone'); setError(''); }}
          className={`font-sans text-[11px] tracking-[0.2em] uppercase pb-1 border-b-2 transition-colors ${
            searchMode === 'phone' ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          By Phone
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {searchMode === 'name' ? (
          <Input
            type="text"
            placeholder="e.g. Smith Family or John Smith"
            value={name}
            onChange={e => setName(e.target.value)}
            className="text-center bg-background border-gold-light/40 focus:border-gold font-sans tracking-[0.1em] h-12"
          />
        ) : (
          <Input
            type="tel"
            placeholder="e.g. 07911 123456"
            value={code}
            onChange={e => setCode(e.target.value)}
            className="text-center bg-background border-gold-light/40 focus:border-gold font-sans tracking-[0.1em] h-12"
          />
        )}
        {error && <p className="text-destructive text-sm font-sans leading-relaxed">{error}</p>}
        <Button
          type="submit"
          disabled={searching}
          className="bg-foreground text-background hover:bg-foreground/90 font-sans text-xs tracking-[0.25em] uppercase h-12 font-medium"
        >
          {searching ? 'Searching...' : 'Find My Invitation'}
        </Button>
      </form>
    </div>
  );
};

export default HouseholdLookup;
