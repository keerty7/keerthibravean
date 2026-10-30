import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ReceptionFloorPlan from '@/components/wedding/ReceptionFloorPlan';
import { HEAD_TABLE_NUMBER, SEATING_ACCESS_KEY, tableMeaning, tableName, tableTamil } from '@/lib/reception-seating';

type Match = { guest_name: string; table_number: number };
const ReceptionSeatingPage = () => {
  const { accessKey } = useParams();
  const [name, setName] = useState('');
  const [matches, setMatches] = useState<Match[]>([]);
  const [message, setMessage] = useState('');
  const [searching, setSearching] = useState(false);
  useEffect(() => {
    const oldTitle = document.title;
    document.title = 'Find Your Table | Bravean & Keerthi';
    const robots = document.createElement('meta');
    robots.name = 'robots'; robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    return () => { document.title = oldTitle; robots.remove(); };
  }, []);

  const search = async (event: React.FormEvent) => {
    event.preventDefault();
    setSearching(true); setMatches([]); setMessage('');
    try {
      const { data, error } = await supabase.functions.invoke('reception-seating', { body: { access_key: accessKey, name: name.trim() } });
      if (error || data?.error) { setMessage('We couldn’t check your table just now. Please try again.'); return; }
      setMatches(data?.matches || []);
      if (!data?.matches?.length) setMessage('No table found for that name. Please check your full name or ask our reception team.');
    } catch { setMessage('We couldn’t check your table just now. Please try again.'); }
    finally { setSearching(false); }
  };

  if (accessKey !== SEATING_ACCESS_KEY) return <main className="min-h-screen flex items-center justify-center px-6 text-center"><p>Please scan the reception QR code to find your table.</p></main>;
  return (
    <main className="min-h-screen bg-background px-5 py-10 md:py-16">
      <div className="max-w-4xl mx-auto">
        <header className="text-center border-b border-gold-light/60 pb-8">
          <p className="font-display text-2xl text-gold mb-5">Bravean & Keerthi</p>
          <p className="text-xs uppercase text-muted-foreground mb-3">31 October 2026 · Warbrook House</p>
          <h1 className="font-display text-4xl md:text-5xl">Find Your Table</h1>
        </header>
        <form onSubmit={search} className="max-w-md mx-auto mt-8 space-y-3">
          <label htmlFor="seating-name" className="font-sans text-sm block">Your full name</label>
          <Input id="seating-name" placeholder="First and last name" autoComplete="name" value={name} maxLength={200} onChange={e => { setName(e.target.value); setMatches([]); setMessage(''); }} required minLength={2} className="h-12 bg-card" />
          <Button type="submit" disabled={searching || name.trim().length < 2} className="w-full h-12 bg-foreground text-background hover:bg-foreground/90"><Search size={16} />{searching ? 'Finding your table…' : 'Find my table'}</Button>
        </form>
        <div aria-live="polite" className="max-w-md mx-auto text-center">
          {message && <p className="text-sm text-muted-foreground mt-5">{message}</p>}
          {matches.length > 1 && <p className="text-sm text-muted-foreground mt-5">More than one guest shares this name. Please confirm your table with our reception team.</p>}
          {matches.map((match, i) => <div key={i} className="mt-6 border-y border-gold-light py-6">
            <p className="text-sm mb-2">{match.guest_name}</p>
            <p className="text-xs uppercase text-muted-foreground">{match.table_number === HEAD_TABLE_NUMBER ? 'Head table' : `Table ${match.table_number}`}</p>
            <p className="font-tamil text-3xl text-gold mt-2">{tableTamil(match.table_number)}</p>
            <h2 className="font-display text-4xl text-gold mt-1">{match.table_number === HEAD_TABLE_NUMBER ? 'Bride, groom & parents' : <>{tableName(match.table_number)} <span className="text-2xl text-muted-foreground">({tableMeaning(match.table_number)})</span></>}</h2>
          </div>)}
        </div>
      </div>
      <div className="mx-auto max-w-[1040px]">
        <ReceptionFloorPlan selectedTables={matches.map(m => m.table_number)} />
      </div>
    </main>
  );
};
export default ReceptionSeatingPage;
