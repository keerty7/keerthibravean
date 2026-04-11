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

  const resolveHousehold = async (members: any[]) => {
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
      maxAdditionalGuests: primary.max_additional_guests || 0,
    });
  };

  const fetchGroupMembers = async (guest: any) => {
    if (guest.group_name) {
      const { data: group } = await supabase
        .from('guests')
        .select('*')
        .eq('group_name', guest.group_name);
      return group || [guest];
    }
    return [guest];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setError('');

    try {
      if (searchMode === 'phone') {
        const trimmed = code.trim().replace(/\s+/g, '');
        if (!trimmed) { setSearching(false); return; }

        // Search with +44 prefix and without
        const withCode = trimmed.startsWith('+') ? trimmed : `+44${trimmed.replace(/^0+/, '')}`;
        const { data } = await supabase
          .from('guests')
          .select('*')
          .or(`phone.eq.${withCode},phone.eq.${trimmed},phone.eq.+44${trimmed}`);

        if (!data || data.length === 0) {
          setError('We couldn\'t find a guest with that phone number. Please check and try again.');
          setSearching(false);
          return;
        }

        // Resolve full household from the matched guest
        const members = await fetchGroupMembers(data[0]);
        await resolveHousehold(members);
      } else {
        const query = name.trim();
        if (!query) { setSearching(false); return; }

        // Try exact group_name match first
        let { data: byGroup } = await supabase
          .from('guests')
          .select('*')
          .ilike('group_name', query);

        if (byGroup && byGroup.length > 0) {
          await resolveHousehold(byGroup);
          setSearching(false);
          return;
        }

        // Search by name - require more specific matching
        const parts = query.split(/\s+/);
        let results: any[] | null = null;

        if (parts.length >= 2) {
          // With full name: require exact match on first AND last name
          const { data } = await supabase
            .from('guests')
            .select('*')
            .ilike('first_name', parts[0])
            .ilike('last_name', parts.slice(1).join(' '));
          results = data;
        } else {
          // Single word: try exact first_name or last_name match (not partial)
          const { data } = await supabase
            .from('guests')
            .select('*')
            .or(`first_name.ilike.${parts[0]},last_name.ilike.${parts[0]}`);
          results = data;

          // If multiple results, it's ambiguous - ask for more specificity
          if (results && results.length > 1) {
            // Check if they're all in the same household
            const groups = new Set(results.map(r => r.group_name || r.id));
            if (groups.size > 1) {
              setError('Multiple guests match that name. Please enter your full name (first and last) to find the right invitation.');
              setSearching(false);
              return;
            }
          }
        }

        if (!results || results.length === 0) {
          setError('We couldn\'t find your name on our guest list. This is an invitation-only event. If you believe this is an error, please contact us at keerthibravean@gmail.com');
          setSearching(false);
          return;
        }

        const members = await fetchGroupMembers(results[0]);
        await resolveHousehold(members);
      }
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
        Enter your full name, household name, or mobile phone number to unlock your personalised wedding details.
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
          <div className="flex gap-2">
            <span className="inline-flex items-center px-3 h-12 border border-gold-light/40 bg-background font-sans text-sm tracking-[0.1em] text-muted-foreground rounded-md">+44</span>
            <Input
              type="tel"
              placeholder="7911 123456"
              value={code}
              onChange={e => setCode(e.target.value)}
              className="text-center bg-background border-gold-light/40 focus:border-gold font-sans tracking-[0.1em] h-12 flex-1"
            />
          </div>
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
