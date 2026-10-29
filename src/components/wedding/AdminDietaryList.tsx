import { useMemo, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type RsvpRow = {
  id: string;
  first_name: string;
  last_name: string;
  attending_reception: string | null;
  dietary_restrictions: string | null;
};

type MemberRow = {
  id: string;
  rsvp_id: string;
  name: string;
  corrected_name: string | null;
  attending_reception: string | null;
  dietary_restrictions: string | null;
};

type DietaryEntry = { name: string; household: string; dietary: string };

const PLACEHOLDERS = new Set(['n/a', 'na', 'nil', 'none', 'no', '-', '—', 'n.a.', 'n/a.', 'no allergies', 'none.', 'nil.']);
const hasDietary = (value: string | null | undefined) => {
  const v = value?.trim();
  return !!v && !PLACEHOLDERS.has(v.toLowerCase());
};

const AdminDietaryList = ({ rsvps, rsvpMembers }: { rsvps: RsvpRow[]; rsvpMembers: MemberRow[] }) => {
  const [search, setSearch] = useState('');

  const { entries, attendingCount } = useMemo(() => {
    const list: DietaryEntry[] = [];
    let attending = 0;
    for (const r of rsvps) {
      if (r.attending_reception !== 'Attending') continue;
      const household = r.first_name;
      const members = rsvpMembers.filter(m => m.rsvp_id === r.id && m.attending_reception === 'Attending');
      attending += members.length || 1;
      const withDietary = members.filter(m => hasDietary(m.dietary_restrictions));
      for (const m of withDietary) {
        list.push({ name: m.corrected_name || m.name, household, dietary: m.dietary_restrictions!.trim() });
      }
      if (withDietary.length === 0 && hasDietary(r.dietary_restrictions)) {
        list.push({ name: `${r.first_name} ${r.last_name}`.trim(), household, dietary: r.dietary_restrictions!.trim() });
      }
    }
    list.sort((a, b) => a.dietary.localeCompare(b.dietary) || a.name.localeCompare(b.name));
    return { entries: list, attendingCount: attending };
  }, [rsvps, rsvpMembers]);

  const visible = entries.filter(e => `${e.name} ${e.household} ${e.dietary}`.toLowerCase().includes(search.toLowerCase()));

  const exportCsv = () => {
    const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = [['Name', 'Household', 'Dietary Requirements'].map(escape).join(','),
      ...visible.map(e => [e.name, e.household, e.dietary].map(escape).join(','))];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'reception-dietary-requirements.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col md:flex-row justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className="font-display text-2xl mb-1">Reception Dietary Requirements</h2>
          <p className="text-sm text-muted-foreground">
            {entries.length} guest{entries.length === 1 ? '' : 's'} with dietary needs · {attendingCount} attending the reception
          </p>
        </div>
        <div className="flex gap-2 items-start">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="pl-9 h-10 bg-card border-border w-56" />
          </div>
          <Button variant="outline" size="sm" onClick={exportCsv} disabled={!visible.length}>
            <Download size={14} className="mr-1" /> Export CSV
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto border border-border rounded">
        <table className="w-full text-left">
          <thead className="bg-card">
            <tr className="font-sans text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
              <th className="p-3">Guest</th>
              <th className="p-3">Household</th>
              <th className="p-3">Dietary Requirements / Allergies</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((e, i) => (
              <tr key={`${e.name}-${i}`} className="border-t border-border font-sans text-sm">
                <td className="p-3 font-medium">{e.name}</td>
                <td className="p-3 text-muted-foreground">{e.household}</td>
                <td className="p-3">{e.dietary}</td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr><td colSpan={3} className="p-8 text-center text-muted-foreground font-sans text-sm">
                {entries.length === 0 ? 'No dietary requirements recorded for reception guests yet.' : 'No matches found.'}
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminDietaryList;
