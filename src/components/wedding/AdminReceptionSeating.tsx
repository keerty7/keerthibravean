import { useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, ExternalLink, Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { normalizeGuestName, RECEPTION_TABLES, SEATING_OPTIONS, SEATING_PATH } from '@/lib/reception-seating';
import ReceptionFloorPlan from './ReceptionFloorPlan';

type Assignment = { id: string; source_key: string; guest_name: string; table_number: number; normalized_name: string };
type Person = { key: string; name: string; household: string; side: string | null };
const AdminReceptionSeating = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [manualName, setManualName] = useState('');
  const [manualTable, setManualTable] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const qrRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const url = `https://keerthibravean.site${SEATING_PATH}`;
  const palette = getComputedStyle(document.documentElement);
  const qrBackground = `hsl(${palette.getPropertyValue('--background').trim()})`;
  const qrForeground = `hsl(${palette.getPropertyValue('--foreground').trim()})`;

  useEffect(() => {
    let active = true;
    const load = async () => {
      const [guestRes, memberRes, seatingRes] = await Promise.all([
        supabase.from('guests').select('id, first_name, last_name, group_name, side, invited_to_reception'),
        supabase.from('rsvp_members').select('guest_id, owner_guest_id, name, corrected_name, attending_reception'),
        supabase.from('reception_seating').select('*'),
      ]);
      if (!active) return;
      const error = guestRes.error || memberRes.error || seatingRes.error;
      if (error) toast({ title: 'Could not load reception seating', description: error.message, variant: 'destructive' });
      const guests = guestRes.data || [];
      const members = memberRes.data || [];
      const listed: Person[] = guests.filter(g => g.invited_to_reception).map(g => {
        const member = members.find(m => m.guest_id === g.id);
        return { key: `guest:${g.id}`, name: member?.corrected_name || `${g.first_name} ${g.last_name}`, household: g.group_name || '', side: g.side };
      });
      for (const m of members.filter(m => !m.guest_id && m.attending_reception === 'Attending')) {
        const owner = guests.find(g => g.id === m.owner_guest_id);
        const name = m.corrected_name || m.name;
        listed.push({ key: `additional:${m.owner_guest_id || 'unknown'}:${normalizeGuestName(name)}`, name, household: owner?.group_name || 'Additional guest', side: owner?.side || null });
      }
      setPeople(listed); setAssignments(seatingRes.data || []); setLoading(false);
    };
    load();
    return () => { active = false; };
  }, [toast]);

  const save = async (person: Person, value: string) => {
    setSaving(person.key);
    try {
      if (value === 'unassigned') {
        const { error } = await supabase.from('reception_seating').delete().eq('source_key', person.key);
        if (error) throw error;
        setAssignments(prev => prev.filter(a => a.source_key !== person.key));
      } else {
        const { data, error } = await supabase.from('reception_seating').upsert({ source_key: person.key, guest_name: person.name.trim(), normalized_name: normalizeGuestName(person.name), table_number: Number(value), updated_at: new Date().toISOString() }, { onConflict: 'source_key' }).select().single();
        if (error) throw error;
        setAssignments(prev => [...prev.filter(a => a.source_key !== person.key), data]);
      }
      toast({ title: 'Table assignment saved' });
      return true;
    } catch (error) { toast({ title: 'Could not save table', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' }); return false; }
    finally { setSaving(null); }
  };

  const downloadQr = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;
    const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = objectUrl; link.download = 'reception-seating-qr.svg'; link.click();
    URL.revokeObjectURL(objectUrl);
  };

  const seatedPeople = people.map(person => {
    const imported = assignments.filter(a => a.source_key.startsWith('placecard:') && a.normalized_name === normalizeGuestName(person.name));
    return imported.length === 1 ? { ...person, key: imported[0].source_key, name: imported[0].guest_name } : person;
  });
  const allPeople = [...seatedPeople, ...assignments.filter(a => !seatedPeople.some(p => p.key === a.source_key)).map(a => ({ key: a.source_key, name: a.guest_name, household: a.source_key.startsWith('placecard:') ? 'Place card' : 'Additional / saved guest', side: null }))];
  const visible = allPeople.filter(p => {
    const assignment = assignments.find(a => a.source_key === p.key);
    return `${p.name} ${p.household}`.toLowerCase().includes(search.toLowerCase()) && (filter === 'all' || (filter === 'unassigned' ? !assignment : assignment?.table_number === Number(filter)));
  }).sort((a, b) => a.name.localeCompare(b.name));

  return <section className="space-y-6">
    <div className="flex flex-col md:flex-row justify-between gap-6 border-b border-border pb-6">
      <div><h2 className="font-display text-2xl mb-2">Reception Seating</h2><p className="text-sm text-muted-foreground">{assignments.length} assigned · {allPeople.filter(p => !assignments.some(a => a.source_key === p.key)).length} unassigned</p>
        <div className="flex flex-wrap gap-2 mt-4"><Button variant="outline" onClick={downloadQr}><Download /> Download QR</Button><Button variant="outline" asChild><a href={SEATING_PATH} target="_blank" rel="noopener noreferrer"><ExternalLink /> Open seating page</a></Button></div>
        <p className="text-xs text-muted-foreground mt-3 max-w-sm">The seating page is not linked in the wedding menu. Anyone with the QR link can open it.</p>
      </div>
      <div ref={qrRef} className="shrink-0 self-start"><QRCodeSVG value={url} size={160} marginSize={4} bgColor={qrBackground} fgColor={qrForeground} title="Reception seating QR code" /></div>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
      {RECEPTION_TABLES.map(t => { const count = assignments.filter(a => a.table_number === t.number).length; return <div key={t.number} className="border border-border rounded p-3 bg-card"><p className="font-display text-lg break-words">{t.number}. {t.name} <span className="text-sm text-muted-foreground">({t.meaning})</span></p><p className="font-tamil text-base leading-tight">{t.tamil}</p><p className={`text-xs mt-1 ${count > 12 ? 'text-destructive' : 'text-muted-foreground'}`}>{count} / 10–12 guests{count > 12 ? ' · Over capacity' : ''}</p></div>; })}
    </div>
    <div className="flex flex-col sm:flex-row gap-3"><Input aria-label="Search seating guests" placeholder="Search name or household" value={search} onChange={e => setSearch(e.target.value)} className="sm:max-w-sm" /><Select value={filter} onValueChange={setFilter}><SelectTrigger aria-label="Filter by table" className="sm:w-60"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All tables</SelectItem><SelectItem value="unassigned">Unassigned</SelectItem>{SEATING_OPTIONS.map(t => <SelectItem key={t.number} value={String(t.number)}>{t.number === 0 ? t.name : `${t.number} · ${t.name} ${t.tamil} (${t.meaning})`}</SelectItem>)}</SelectContent></Select></div>
    <div className="overflow-x-auto border border-border rounded"><table className="w-full text-sm text-left"><thead className="bg-muted"><tr><th className="p-3">Guest</th><th className="p-3">Household</th><th className="p-3">Table</th></tr></thead><tbody>
      {visible.map(person => { const a = assignments.find(a => a.source_key === person.key); return <tr key={person.key} className="border-t border-border"><td className="p-3 min-w-40">{person.name}</td><td className="p-3 text-muted-foreground">{person.household || '—'}</td><td className="p-3 min-w-60"><Select value={a ? String(a.table_number) : 'unassigned'} disabled={saving === person.key} onValueChange={v => save(person, v)}><SelectTrigger aria-label={`Table for ${person.name}`}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="unassigned">Unassigned</SelectItem>{SEATING_OPTIONS.map(t => <SelectItem key={t.number} value={String(t.number)}>{t.number === 0 ? t.name : `${t.number} · ${t.name} ${t.tamil} (${t.meaning})`}</SelectItem>)}</SelectContent></Select></td></tr>; })}
      {!visible.length && <tr><td colSpan={3} className="p-8 text-center text-muted-foreground">{loading ? 'Loading seating…' : 'No guests found'}</td></tr>}
    </tbody></table></div>
    <form className="flex flex-col sm:flex-row gap-3" onSubmit={async e => { e.preventDefault(); if (!manualName.trim() || !manualTable) return; const success = await save({ key: `manual:${crypto.randomUUID()}`, name: manualName.trim(), household: '', side: null }, manualTable); if (success) { setManualName(''); setManualTable(''); } }}>
      <Input aria-label="Additional seating guest name" placeholder="Additional guest’s full name" value={manualName} onChange={e => setManualName(e.target.value)} maxLength={200} required className="sm:max-w-sm" /><Select value={manualTable} onValueChange={setManualTable}><SelectTrigger aria-label="Additional guest table" className="sm:w-60"><SelectValue placeholder="Choose table" /></SelectTrigger><SelectContent>{SEATING_OPTIONS.map(t => <SelectItem key={t.number} value={String(t.number)}>{t.number === 0 ? t.name : `${t.number} · ${t.name} ${t.tamil} (${t.meaning})`}</SelectItem>)}</SelectContent></Select><Button type="submit" disabled={!manualName.trim() || !manualTable || !!saving}><Plus /> Add guest</Button>
    </form>
    <ReceptionFloorPlan />
  </section>;
};
export default AdminReceptionSeating;
