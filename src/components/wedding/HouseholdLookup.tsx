import { useState } from 'react';
import { useGuest } from '@/contexts/GuestContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';

const HouseholdLookup = () => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [searching, setSearching] = useState(false);
  const { setHousehold } = useGuest();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = name.trim();
    if (!query) return;

    setSearching(true);
    setError('');

    try {
      let { data: byGroup } = await supabase
        .from('guests')
        .select('*')
        .ilike('group_name', `%${query}%`);

      if (!byGroup || byGroup.length === 0) {
        const parts = query.split(' ');
        let nameQuery = supabase.from('guests').select('*');

        if (parts.length >= 2) {
          nameQuery = nameQuery.ilike('first_name', `%${parts[0]}%`).ilike('last_name', `%${parts.slice(1).join(' ')}%`);
        } else {
          nameQuery = nameQuery.or(`first_name.ilike.%${parts[0]}%,last_name.ilike.%${parts[0]}%`);
        }

        const { data: byName } = await nameQuery;

        if (!byName || byName.length === 0) {
          setError('We couldn\'t find your name on our guest list. This is an invitation-only event. If you believe this is an error, please contact us at keerthibravean@gmail.com');
          setSearching(false);
          return;
        }

        const foundGuest = byName[0];
        if (foundGuest.group_name) {
          const { data: group } = await supabase
            .from('guests')
            .select('*')
            .eq('group_name', foundGuest.group_name);
          byGroup = group || [foundGuest];
        } else {
          byGroup = [foundGuest];
        }
      }

      const members = byGroup!;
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
        })),
        invitedToCeremony: members.some(g => g.invited_to_ceremony),
        invitedToReception: members.some(g => g.invited_to_reception),
        primaryContactEmail: primary.email,
        maxAdditionalGuests: (primary as any).max_additional_guests || 0,
      });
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
      <p className="font-sans text-sm text-muted-foreground mb-8 leading-relaxed font-normal">
        Enter your name or household name to unlock your personalised wedding details.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          type="text"
          placeholder="e.g. Smith Family or John Smith"
          value={name}
          onChange={e => setName(e.target.value)}
          className="text-center bg-background border-gold-light/40 focus:border-gold font-sans tracking-[0.1em] h-12"
        />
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
