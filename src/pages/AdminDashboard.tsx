import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AdminReceptionSeating from '@/components/wedding/AdminReceptionSeating';
import AdminDietaryList from '@/components/wedding/AdminDietaryList';
import { useToast } from '@/hooks/use-toast';
import { LogOut, Upload, Download, Trash2, Search, ChevronDown, ChevronRight, Plus, Pencil } from 'lucide-react';

type Guest = {
  id: string;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  guest_type: 'wedding' | 'reception';
  invitation_code: string | null;
  group_name: string | null;
  is_primary_contact: boolean;
  invited_to_ceremony: boolean;
  invited_to_reception: boolean;
  invitation_sent: boolean;
  notes: string | null;
  max_additional_guests: number;
  side: 'bride' | 'groom' | null;
};

type RSVP = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  attending_ceremony: string | null;
  attending_reception: string | null;
  dietary_restrictions: string | null;
  guest_count: number;
  submitted_at: string;
  notes: string | null;
};

type RsvpMember = {
  id: string;
  rsvp_id: string;
  name: string;
  corrected_name: string | null;
  attending_ceremony: string | null;
  attending_reception: string | null;
  meal_preference: string | null;
  dietary_restrictions: string | null;
};

const AdminDashboard = () => {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [rsvpMembers, setRsvpMembers] = useState<RsvpMember[]>([]);
  const [tab, setTab] = useState<'rsvps' | 'guests' | 'seating' | 'dietary'>('rsvps');
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'wedding' | 'reception'>('all');
  const [filterSide, setFilterSide] = useState<'all' | 'bride' | 'groom'>('all');
  const [expandedRsvp, setExpandedRsvp] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAddRow, setShowAddRow] = useState(false);
  const [newGuest, setNewGuest] = useState({ first_name: '', last_name: '', email: '', phone: '', group_name: '', guest_type: 'wedding' as 'wedding' | 'reception', invited_to_ceremony: true, invited_to_reception: false, is_primary_contact: false, max_additional_guests: 0, side: '' as '' | 'bride' | 'groom', invitation_code: '' });
  const [editingGuest, setEditingGuest] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<{ first_name: string; last_name: string; group_name: string; max_additional_guests: number; phone: string }>({ first_name: '', last_name: '', group_name: '', max_additional_guests: 0, phone: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    checkAuth();
    fetchData();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { navigate('/admin/login'); return; }
    const { data: roles } = await supabase.from('user_roles').select('role').eq('user_id', user.id).eq('role', 'admin');
    if (!roles || roles.length === 0) { navigate('/admin/login'); }
  };

  const fetchData = async () => {
    setLoading(true);
    const [guestsRes, rsvpsRes, membersRes] = await Promise.all([
      supabase.from('guests').select('*').order('group_name').order('last_name'),
      supabase.from('rsvps').select('*').order('submitted_at', { ascending: false }),
      supabase.from('rsvp_members').select('*'),
    ]);
    if (guestsRes.data) setGuests(guestsRes.data as Guest[]);
    if (rsvpsRes.data) setRsvps(rsvpsRes.data as RSVP[]);
    if (membersRes.data) setRsvpMembers(membersRes.data as RsvpMember[]);
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  const handleCSVUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const lines = text.split('\n').filter(l => l.trim());
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/['"]/g, ''));

    const rows = lines.slice(1).map(line => {
      const values: string[] = [];
      let current = '';
      let inQuotes = false;
      for (const char of line) {
        if (char === '"') { inQuotes = !inQuotes; }
        else if (char === ',' && !inQuotes) { values.push(current.trim()); current = ''; }
        else { current += char; }
      }
      values.push(current.trim());

      const row: Record<string, string> = {};
      headers.forEach((h, i) => { row[h] = values[i] || ''; });
      return {
        first_name: row['first_name'] || row['first name'] || '',
        last_name: row['last_name'] || row['last name'] || '',
        email: row['email'] || null,
        guest_type: (row['guest_type'] || row['type'] || 'wedding').toLowerCase() as 'wedding' | 'reception',
        invitation_code: row['invitation_code'] || row['code'] || null,
        group_name: row['group_name'] || row['group'] || row['household'] || row['family'] || null,
        is_primary_contact: row['primary'] === 'true' || row['is_primary_contact'] === 'true',
        invited_to_ceremony: row['invited_to_ceremony'] !== 'false' && row['ceremony'] !== 'false',
        invited_to_reception: row['invited_to_reception'] === 'true' || row['reception'] === 'true',
        notes: row['notes'] || null,
        side: (row['side'] === 'bride' || row['side'] === 'groom') ? row['side'] : null,
      };
    }).filter(r => r.first_name && r.last_name);

    if (rows.length === 0) {
      toast({ title: 'Error', description: 'No valid rows found', variant: 'destructive' });
      return;
    }

    const { error } = await supabase.from('guests').insert(rows as any);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: `${rows.length} guests imported` });
      fetchData();
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const exportCSV = (data: any[], filename: string) => {
    if (data.length === 0) return;
    const headers = Object.keys(data[0]);
    const csv = [headers.join(','), ...data.map(row => headers.map(h => `"${row[h] ?? ''}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  };

  const deleteGuest = async (id: string) => {
    await supabase.from('guests').delete().eq('id', id);
    fetchData();
  };

  const toggleGuestField = async (id: string, field: 'invited_to_ceremony' | 'invited_to_reception' | 'is_primary_contact' | 'invitation_sent', current: boolean) => {
    const { error } = await supabase.from('guests').update({ [field]: !current } as any).eq('id', id);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      setGuests(prev => prev.map(g => g.id === id ? { ...g, [field]: !current } : g));
    }
  };

  const addGuest = async () => {
    if (!newGuest.first_name.trim() || !newGuest.last_name.trim()) {
      toast({ title: 'Error', description: 'First and last name are required', variant: 'destructive' });
      return;
    }
    const { error } = await supabase.from('guests').insert({
      first_name: newGuest.first_name.trim(),
      last_name: newGuest.last_name.trim(),
      email: newGuest.email.trim() || null,
      phone: newGuest.phone.trim() || null,
      group_name: newGuest.group_name.trim() || null,
      guest_type: newGuest.guest_type,
      invited_to_ceremony: newGuest.invited_to_ceremony,
      invited_to_reception: newGuest.invited_to_reception,
      is_primary_contact: newGuest.is_primary_contact,
      max_additional_guests: newGuest.max_additional_guests,
      side: newGuest.side || null,
      invitation_code: newGuest.invitation_code.trim() || null,
    } as any);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: 'Guest added' });
      setNewGuest({ first_name: '', last_name: '', email: '', phone: '', group_name: '', guest_type: 'wedding', invited_to_ceremony: true, invited_to_reception: false, is_primary_contact: false, max_additional_guests: 0, side: '', invitation_code: '' });
      setShowAddRow(false);
      fetchData();
    }
  };

  const deleteRsvp = async (id: string) => {
    await supabase.from('rsvps').delete().eq('id', id);
    fetchData();
  };




  const startEditGuest = (g: Guest) => {
    setEditingGuest(g.id);
    setEditValues({ first_name: g.first_name, last_name: g.last_name, group_name: g.group_name || '', max_additional_guests: g.max_additional_guests || 0, phone: g.phone || '' });
  };

  const saveEditGuest = async (id: string) => {
    const { error } = await supabase.from('guests').update({
      first_name: editValues.first_name.trim(),
      last_name: editValues.last_name.trim(),
      group_name: editValues.group_name.trim() || null,
      max_additional_guests: editValues.max_additional_guests,
      phone: editValues.phone.trim() || null,
    } as any).eq('id', id);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      setGuests(prev => prev.map(g => g.id === id ? { ...g, first_name: editValues.first_name.trim(), last_name: editValues.last_name.trim(), group_name: editValues.group_name.trim() || null, phone: editValues.phone.trim() || null, max_additional_guests: editValues.max_additional_guests } : g));
      setEditingGuest(null);
    }
  };

  const groupedGuests = guests.reduce<Record<string, Guest[]>>((acc, g) => {
    const key = g.group_name || `${g.first_name} ${g.last_name}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(g);
    return acc;
  }, {});

  const filteredGuests = guests.filter(g => {
    const matchesSearch = `${g.first_name} ${g.last_name} ${g.email || ''} ${g.group_name || ''} ${g.phone || ''}`.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'all' || g.guest_type === filterType;
    const matchesSide = filterSide === 'all' || g.side === filterSide;
    return matchesSearch && matchesType && matchesSide;
  });

  const filteredRsvps = rsvps.filter(r =>
    `${r.first_name} ${r.last_name} ${r.email}`.toLowerCase().includes(search.toLowerCase())
  );

  // Determine side for an RSVP by matching its household to a guest's side
  const rsvpSide = (r: RSVP): 'bride' | 'groom' | null => {
    const fullName = `${r.first_name} ${r.last_name}`.toLowerCase().trim();
    const match = guests.find(g => {
      if (g.group_name && g.group_name.toLowerCase().trim() === fullName) return true;
      if (`${g.first_name} ${g.last_name}`.toLowerCase().trim() === fullName) return true;
      return false;
    });
    return match?.side ?? null;
  };

  const sideMemberCount = (side: 'bride' | 'groom', event: 'ceremony' | 'reception') => {
    const rsvpIds = new Set(rsvps.filter(r => rsvpSide(r) === side).map(r => r.id));
    return rsvpMembers.filter(m =>
      rsvpIds.has(m.rsvp_id) &&
      (event === 'ceremony' ? m.attending_ceremony : m.attending_reception) === 'Attending'
    ).length;
  };

  const stats = {
    brideCeremonyTotal: guests.filter(g => g.side === 'bride' && g.invited_to_ceremony).reduce((sum, g) => sum + 1 + (g.max_additional_guests || 0), 0),
    groomCeremonyTotal: guests.filter(g => g.side === 'groom' && g.invited_to_ceremony).reduce((sum, g) => sum + 1 + (g.max_additional_guests || 0), 0),
    brideReceptionTotal: guests.filter(g => g.side === 'bride' && g.invited_to_reception).reduce((sum, g) => sum + 1 + (g.max_additional_guests || 0), 0),
    groomReceptionTotal: guests.filter(g => g.side === 'groom' && g.invited_to_reception).reduce((sum, g) => sum + 1 + (g.max_additional_guests || 0), 0),
    brideCeremonyInvites: guests.filter(g => g.side === 'bride' && g.invited_to_ceremony && g.invitation_sent).reduce((sum, g) => sum + 1 + (g.max_additional_guests || 0), 0),
    groomCeremonyInvites: guests.filter(g => g.side === 'groom' && g.invited_to_ceremony && g.invitation_sent).reduce((sum, g) => sum + 1 + (g.max_additional_guests || 0), 0),
    brideReceptionInvites: guests.filter(g => g.side === 'bride' && g.invited_to_reception && g.invitation_sent).reduce((sum, g) => sum + 1 + (g.max_additional_guests || 0), 0),
    groomReceptionInvites: guests.filter(g => g.side === 'groom' && g.invited_to_reception && g.invitation_sent).reduce((sum, g) => sum + 1 + (g.max_additional_guests || 0), 0),
    brideCeremonyYes: sideMemberCount('bride', 'ceremony'),
    groomCeremonyYes: sideMemberCount('groom', 'ceremony'),
    brideReceptionYes: sideMemberCount('bride', 'reception'),
    groomReceptionYes: sideMemberCount('groom', 'reception'),
  };

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center"><p className="text-muted-foreground">Loading...</p></div>;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <h1 className="font-display text-xl text-foreground">Admin Dashboard</h1>
        <Button variant="ghost" size="sm" onClick={handleLogout}><LogOut size={16} className="mr-2" /> Logout</Button>
      </header>

      <div className="max-w-6xl mx-auto p-6 space-y-10">
        {([
          {
            title: 'Ceremony',
            date: 'Oct 27, 2026',
            bride: { list: stats.brideCeremonyTotal, sent: stats.brideCeremonyInvites, yes: stats.brideCeremonyYes },
            groom: { list: stats.groomCeremonyTotal, sent: stats.groomCeremonyInvites, yes: stats.groomCeremonyYes },
          },
          {
            title: 'Reception',
            date: 'Oct 31, 2026',
            bride: { list: stats.brideReceptionTotal, sent: stats.brideReceptionInvites, yes: stats.brideReceptionYes },
            groom: { list: stats.groomReceptionTotal, sent: stats.groomReceptionInvites, yes: stats.groomReceptionYes },
          },
        ] as const).map(section => {
          const totalList = section.bride.list + section.groom.list;
          const totalSent = section.bride.sent + section.groom.sent;
          const totalYes = section.bride.yes + section.groom.yes;
          const rows = [
            { label: "Bride's Side", data: section.bride },
            { label: "Groom's Side", data: section.groom },
            { label: 'Total', data: { list: totalList, sent: totalSent, yes: totalYes }, emphasize: true },
          ];
          return (
            <section key={section.title} className="space-y-3">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-2xl text-foreground">{section.title}</h2>
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{section.date}</span>
              </div>
              <div className="bg-card border border-border rounded overflow-hidden">
                <div className="grid grid-cols-4 font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground border-b border-border">
                  <div className="p-3"></div>
                  <div className="p-3 text-center">Guest List</div>
                  <div className="p-3 text-center">Invites Sent</div>
                  <div className="p-3 text-center">RSVP Yes</div>
                </div>
                {rows.map((row, i) => (
                  <div key={row.label} className={`grid grid-cols-4 ${i < rows.length - 1 ? 'border-b border-border' : ''} ${row.emphasize ? 'bg-muted/30' : ''}`}>
                    <div className="p-4 font-sans text-xs tracking-[0.15em] uppercase text-muted-foreground self-center">
                      {row.label}
                    </div>
                    <div className="p-4 text-center">
                      <p className="font-display text-2xl text-foreground">{row.data.list}</p>
                    </div>
                    <div className="p-4 text-center">
                      <p className="font-display text-2xl text-foreground">{row.data.sent}</p>
                      {row.data.list > 0 && (
                        <p className="font-sans text-[10px] text-muted-foreground mt-1">
                          {Math.round((row.data.sent / row.data.list) * 100)}%
                        </p>
                      )}
                    </div>
                    <div className="p-4 text-center">
                      <p className="font-display text-2xl text-foreground">{row.data.yes}</p>
                      {row.data.sent > 0 && (
                        <p className="font-sans text-[10px] text-muted-foreground mt-1">
                          {Math.round((row.data.yes / row.data.sent) * 100)}%
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        <div className="flex gap-4 border-b border-border">
          {(['rsvps', 'guests', 'seating', 'dietary'] as const).map(t => (
            <Button variant="ghost" key={t} onClick={() => setTab(t)}
              className={`pb-3 font-sans text-[11px] tracking-[0.2em] uppercase transition-colors border-b-2 ${
                tab === t ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}>
              {t === 'rsvps' ? 'RSVP Responses' : t === 'guests' ? 'Guest List' : t === 'seating' ? 'Seating' : 'Dietary'}
            </Button>
          ))}
        </div>

        {tab === 'seating' ? <AdminReceptionSeating /> : tab === 'dietary' ? <AdminDietaryList rsvps={rsvps} rsvpMembers={rsvpMembers} /> : <>
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="pl-9 h-10 bg-card border-border" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {tab === 'guests' && (
              <>
                <select value={filterType} onChange={e => setFilterType(e.target.value as any)}
                  className="h-10 px-3 border border-border bg-card text-foreground font-sans text-xs rounded">
                  <option value="all">All Types</option>
                  <option value="wedding">Wedding</option>
                  <option value="reception">Reception</option>
                </select>
                <select value={filterSide} onChange={e => setFilterSide(e.target.value as any)}
                  className="h-10 px-3 border border-border bg-card text-foreground font-sans text-xs rounded">
                  <option value="all">Both Sides</option>
                  <option value="bride">Bride's Side</option>
                  <option value="groom">Groom's Side</option>
                </select>
                <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                  <Upload size={14} className="mr-1" /> Import CSV
                </Button>
                <input ref={fileInputRef} type="file" accept=".csv" className="hidden" onChange={handleCSVUpload} />
                <Button variant="outline" size="sm" onClick={() => setShowAddRow(true)}>
                  <Plus size={14} className="mr-1" /> Add Guest
                </Button>
              </>
            )}
            <Button variant="outline" size="sm" onClick={() => exportCSV(tab === 'guests' ? guests : rsvps, `${tab}.csv`)}>
              <Download size={14} className="mr-1" /> Export
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto border border-border rounded">
          {tab === 'rsvps' ? (
            <table className="w-full table-fixed text-left">
              <colgroup>
                <col className="w-10" />
                <col className="w-32" />
                <col className="w-40" />
                <col className="w-28" />
                <col className="w-24" />
                <col className="w-24" />
                <col className="w-20" />
                <col className="w-32" />
                <col className="w-32" />
                <col className="w-28" />
                <col className="w-10" />
              </colgroup>
              <thead className="bg-card">
                <tr className="font-sans text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
                  <th className="p-3"></th>
                  <th className="p-3">Household</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Ceremony</th>
                  <th className="p-3">Reception</th>
                  <th className="p-3">Attending</th>
                  <th className="p-3">Dietary Req.</th>
                  <th className="p-3">Corrected Name</th>
                  <th className="p-3">Date</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              {filteredRsvps.map(r => {
                const members = rsvpMembers.filter(m => m.rsvp_id === r.id);
                const isExpanded = expandedRsvp === r.id;
                return (
                  <tbody key={r.id}>
                    <tr className="border-t border-border font-sans text-sm cursor-pointer hover:bg-card/50" onClick={() => setExpandedRsvp(isExpanded ? null : r.id)}>
                      <td className="p-3">{members.length > 0 ? (isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />) : null}</td>
                      <td className="p-3 font-medium">{r.first_name}</td>
                      <td className="p-3 text-muted-foreground">{r.email}</td>
                      <td className="p-3 text-muted-foreground">{r.phone || '—'}</td>
                      <td className="p-3"><span className={r.attending_ceremony === 'Attending' ? 'text-accent' : 'text-muted-foreground'}>{r.attending_ceremony || '—'}</span></td>
                      <td className="p-3"><span className={r.attending_reception === 'Attending' ? 'text-accent' : 'text-muted-foreground'}>{r.attending_reception || '—'}</span></td>
                      <td className="p-3">{r.guest_count}</td>
                      <td className="p-3 text-muted-foreground text-xs">{(() => { const members = rsvpMembers.filter(m => m.rsvp_id === r.id); const diets = members.map(m => m.dietary_restrictions).filter(Boolean); return diets.length > 0 ? diets.join(', ') : r.dietary_restrictions || '—'; })()}</td>
                      <td className="p-3 text-muted-foreground text-xs">{(() => { const members = rsvpMembers.filter(m => m.rsvp_id === r.id); const corrected = members.map(m => m.corrected_name).filter(Boolean); return corrected.length > 0 ? corrected.join(', ') : '—'; })()}</td>
                      <td className="p-3 text-muted-foreground text-xs">{new Date(r.submitted_at).toLocaleDateString()}</td>
                      <td className="p-3"><button onClick={(e) => { e.stopPropagation(); deleteRsvp(r.id); }} className="text-muted-foreground hover:text-destructive"><Trash2 size={14} /></button></td>
                    </tr>
                    {isExpanded && members.map(m => (
                      <tr key={m.id} className="bg-muted/30 font-sans text-xs border-t border-border/50">
                        <td className="p-2"></td>
                        <td className="p-2 pl-6 text-foreground">{m.name}</td>
                        <td className="p-2"></td>
                        <td className="p-2"></td>
                        <td className="p-2"><span className={m.attending_ceremony === 'Attending' ? 'text-accent' : 'text-muted-foreground'}>{m.attending_ceremony || '—'}</span></td>
                        <td className="p-2"><span className={m.attending_reception === 'Attending' ? 'text-accent' : 'text-muted-foreground'}>{m.attending_reception || '—'}</span></td>
                        <td className="p-2"></td>
                        <td className="p-2 text-muted-foreground">{m.dietary_restrictions || '—'}</td>
                        <td className="p-2 text-muted-foreground">{m.corrected_name || '—'}</td>
                        <td className="p-2"></td>
                        <td className="p-2"></td>
                      </tr>
                    ))}
                    {isExpanded && r.notes && (
                      <tr className="bg-muted/30 font-sans text-xs border-t border-border/50">
                        <td className="p-2"></td>
                        <td colSpan={10} className="p-2 pl-6 text-muted-foreground italic">Note: {r.notes}</td>
                      </tr>
                    )}
                  </tbody>
                );
              })}
              {filteredRsvps.length === 0 && (
                <tbody>
                  <tr><td colSpan={11} className="p-8 text-center text-muted-foreground font-sans text-sm">No RSVPs yet</td></tr>
                </tbody>
              )}
            </table>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-card">
                <tr className="font-sans text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
                  <th className="p-3">Name</th>
                  <th className="p-3">Household</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Side</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Ceremony</th>
                  <th className="p-3">Reception</th>
                  <th className="p-3">Primary</th>
                  <th className="p-3">Extra Guests</th>
                  <th className="p-3">Invite Sent</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {showAddRow && (
                  <tr className="border-t border-border font-sans text-sm bg-muted/30">
                    <td className="p-2">
                      <div className="flex gap-1">
                        <Input value={newGuest.first_name} onChange={e => setNewGuest(p => ({ ...p, first_name: e.target.value }))} placeholder="First" className="h-8 text-xs bg-card" />
                        <Input value={newGuest.last_name} onChange={e => setNewGuest(p => ({ ...p, last_name: e.target.value }))} placeholder="Last" className="h-8 text-xs bg-card" />
                      </div>
                    </td>
                    <td className="p-2"><Input value={newGuest.group_name} onChange={e => setNewGuest(p => ({ ...p, group_name: e.target.value }))} placeholder="Household" className="h-8 text-xs bg-card" /></td>
                    <td className="p-2"><Input value={newGuest.phone} onChange={e => setNewGuest(p => ({ ...p, phone: e.target.value }))} placeholder="+447911123456" className="h-8 text-xs bg-card" /></td>
                    <td className="p-2">
                      <select value={newGuest.side} onChange={e => setNewGuest(p => ({ ...p, side: e.target.value as any }))} className="h-8 px-2 border border-border bg-card text-foreground font-sans text-xs rounded w-full">
                        <option value="">—</option>
                        <option value="bride">Bride</option>
                        <option value="groom">Groom</option>
                      </select>
                    </td>
                    <td className="p-2"><Input value={newGuest.email} onChange={e => setNewGuest(p => ({ ...p, email: e.target.value }))} placeholder="Email" className="h-8 text-xs bg-card" /></td>
                    <td className="p-2"><button onClick={() => setNewGuest(p => ({ ...p, invited_to_ceremony: !p.invited_to_ceremony }))} className={`px-2 py-1 rounded text-xs font-medium ${newGuest.invited_to_ceremony ? 'bg-accent/20 text-accent' : 'bg-muted text-muted-foreground'}`}>{newGuest.invited_to_ceremony ? '✓ Yes' : '✗ No'}</button></td>
                    <td className="p-2"><button onClick={() => setNewGuest(p => ({ ...p, invited_to_reception: !p.invited_to_reception }))} className={`px-2 py-1 rounded text-xs font-medium ${newGuest.invited_to_reception ? 'bg-accent/20 text-accent' : 'bg-muted text-muted-foreground'}`}>{newGuest.invited_to_reception ? '✓ Yes' : '✗ No'}</button></td>
                    <td className="p-2"><button onClick={() => setNewGuest(p => ({ ...p, is_primary_contact: !p.is_primary_contact }))} className={`px-2 py-1 rounded text-xs font-medium ${newGuest.is_primary_contact ? 'bg-accent/20 text-accent' : 'bg-muted text-muted-foreground'}`}>{newGuest.is_primary_contact ? '✓ Yes' : '✗ No'}</button></td>
                    <td className="p-2"><Input type="number" min={0} max={10} value={newGuest.max_additional_guests} onChange={e => setNewGuest(p => ({ ...p, max_additional_guests: parseInt(e.target.value) || 0 }))} className="h-8 text-xs bg-card w-16" /></td>
                    <td className="p-2"></td>
                    <td className="p-2 flex gap-1">
                      <Button size="sm" variant="default" className="h-7 text-xs" onClick={addGuest}>Save</Button>
                      <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => setShowAddRow(false)}>Cancel</Button>
                    </td>
                  </tr>
                )}
                {filteredGuests.map(g => (
                  <tr key={g.id} className="border-t border-border font-sans text-sm">
                    {editingGuest === g.id ? (
                      <>
                        <td className="p-2">
                          <div className="flex gap-1">
                            <Input value={editValues.first_name} onChange={e => setEditValues(p => ({ ...p, first_name: e.target.value }))} className="h-8 text-xs bg-card" />
                            <Input value={editValues.last_name} onChange={e => setEditValues(p => ({ ...p, last_name: e.target.value }))} className="h-8 text-xs bg-card" />
                          </div>
                        </td>
                        <td className="p-2"><Input value={editValues.group_name} onChange={e => setEditValues(p => ({ ...p, group_name: e.target.value }))} className="h-8 text-xs bg-card" /></td>
                        <td className="p-2"><Input value={editValues.phone} onChange={e => setEditValues(p => ({ ...p, phone: e.target.value }))} placeholder="+447911123456" className="h-8 text-xs bg-card" /></td>
                        <td className="p-2">
                          <select value={g.side || ''} onChange={async e => { const val = e.target.value || null; await supabase.from('guests').update({ side: val } as any).eq('id', g.id); setGuests(prev => prev.map(gg => gg.id === g.id ? { ...gg, side: val as any } : gg)); }} className="h-8 px-2 border border-border bg-card text-foreground font-sans text-xs rounded w-full">
                            <option value="">—</option>
                            <option value="bride">Bride</option>
                            <option value="groom">Groom</option>
                          </select>
                        </td>
                        <td className="p-3 text-muted-foreground">{g.email || '—'}</td>
                        <td className="p-3"><button onClick={() => toggleGuestField(g.id, 'invited_to_ceremony', g.invited_to_ceremony)} className={`cursor-pointer px-2 py-1 rounded text-xs font-medium transition-colors ${g.invited_to_ceremony ? 'bg-accent/20 text-accent hover:bg-destructive/20 hover:text-destructive' : 'bg-muted text-muted-foreground hover:bg-accent/20 hover:text-accent'}`}>{g.invited_to_ceremony ? '✓ Yes' : '✗ No'}</button></td>
                        <td className="p-3"><button onClick={() => toggleGuestField(g.id, 'invited_to_reception', g.invited_to_reception)} className={`cursor-pointer px-2 py-1 rounded text-xs font-medium transition-colors ${g.invited_to_reception ? 'bg-accent/20 text-accent hover:bg-destructive/20 hover:text-destructive' : 'bg-muted text-muted-foreground hover:bg-accent/20 hover:text-accent'}`}>{g.invited_to_reception ? '✓ Yes' : '✗ No'}</button></td>
                        <td className="p-3"><button onClick={() => toggleGuestField(g.id, 'is_primary_contact', g.is_primary_contact)} className={`cursor-pointer px-2 py-1 rounded text-xs font-medium transition-colors ${g.is_primary_contact ? 'bg-accent/20 text-accent hover:bg-destructive/20 hover:text-destructive' : 'bg-muted text-muted-foreground hover:bg-accent/20 hover:text-accent'}`}>{g.is_primary_contact ? '✓ Yes' : '✗ No'}</button></td>
                        <td className="p-2"><Input type="number" min={0} max={10} value={editValues.max_additional_guests} onChange={e => setEditValues(p => ({ ...p, max_additional_guests: parseInt(e.target.value) || 0 }))} className="h-8 text-xs bg-card w-16" /></td>
                        <td className="p-3"><button onClick={() => toggleGuestField(g.id, 'invitation_sent', g.invitation_sent)} className={`cursor-pointer px-2 py-1 rounded text-xs font-medium transition-colors ${g.invitation_sent ? 'bg-accent/20 text-accent hover:bg-destructive/20 hover:text-destructive' : 'bg-muted text-muted-foreground hover:bg-accent/20 hover:text-accent'}`}>{g.invitation_sent ? '✓ Sent' : '✗ No'}</button></td>
                        <td className="p-2 flex gap-1">
                          <Button size="sm" variant="default" className="h-7 text-xs" onClick={() => saveEditGuest(g.id)}>Save</Button>
                          <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => setEditingGuest(null)}>Cancel</Button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="p-3 font-medium cursor-pointer hover:text-accent" onClick={() => startEditGuest(g)}>{g.first_name} {g.last_name} <Pencil size={10} className="inline ml-1 text-muted-foreground" /></td>
                        <td className="p-3 text-muted-foreground cursor-pointer hover:text-accent" onClick={() => startEditGuest(g)}>{g.group_name || '—'}</td>
                        <td className="p-3 text-muted-foreground cursor-pointer hover:text-accent" onClick={() => startEditGuest(g)}>{g.phone || '—'}</td>
                        <td className="p-3">
                          <select value={g.side || ''} onChange={async e => { const val = e.target.value || null; await supabase.from('guests').update({ side: val } as any).eq('id', g.id); setGuests(prev => prev.map(gg => gg.id === g.id ? { ...gg, side: val as any } : gg)); }} className="h-7 px-2 border border-border bg-card text-foreground font-sans text-xs rounded">
                            <option value="">—</option>
                            <option value="bride">Bride</option>
                            <option value="groom">Groom</option>
                          </select>
                        </td>
                        <td className="p-3 text-muted-foreground">{g.email || '—'}</td>
                        
                        <td className="p-3"><button onClick={() => toggleGuestField(g.id, 'invited_to_ceremony', g.invited_to_ceremony)} className={`cursor-pointer px-2 py-1 rounded text-xs font-medium transition-colors ${g.invited_to_ceremony ? 'bg-accent/20 text-accent hover:bg-destructive/20 hover:text-destructive' : 'bg-muted text-muted-foreground hover:bg-accent/20 hover:text-accent'}`}>{g.invited_to_ceremony ? '✓ Yes' : '✗ No'}</button></td>
                        <td className="p-3"><button onClick={() => toggleGuestField(g.id, 'invited_to_reception', g.invited_to_reception)} className={`cursor-pointer px-2 py-1 rounded text-xs font-medium transition-colors ${g.invited_to_reception ? 'bg-accent/20 text-accent hover:bg-destructive/20 hover:text-destructive' : 'bg-muted text-muted-foreground hover:bg-accent/20 hover:text-accent'}`}>{g.invited_to_reception ? '✓ Yes' : '✗ No'}</button></td>
                        <td className="p-3"><button onClick={() => toggleGuestField(g.id, 'is_primary_contact', g.is_primary_contact)} className={`cursor-pointer px-2 py-1 rounded text-xs font-medium transition-colors ${g.is_primary_contact ? 'bg-accent/20 text-accent hover:bg-destructive/20 hover:text-destructive' : 'bg-muted text-muted-foreground hover:bg-accent/20 hover:text-accent'}`}>{g.is_primary_contact ? '✓ Yes' : '✗ No'}</button></td>
                        <td className="p-3 text-muted-foreground">{g.max_additional_guests > 0 ? g.max_additional_guests : '—'}</td>
                        <td className="p-3"><button onClick={() => toggleGuestField(g.id, 'invitation_sent', g.invitation_sent)} className={`cursor-pointer px-2 py-1 rounded text-xs font-medium transition-colors ${g.invitation_sent ? 'bg-accent/20 text-accent hover:bg-destructive/20 hover:text-destructive' : 'bg-muted text-muted-foreground hover:bg-accent/20 hover:text-accent'}`}>{g.invitation_sent ? '✓ Sent' : '✗ No'}</button></td>
                        <td className="p-3"><button onClick={() => deleteGuest(g.id)} className="text-muted-foreground hover:text-destructive"><Trash2 size={14} /></button></td>
                      </>
                    )}
                  </tr>
                ))}
                {filteredGuests.length === 0 && (
                  <tr><td colSpan={11} className="p-8 text-center text-muted-foreground font-sans text-sm">No guests yet. Import a CSV to get started.</td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>
        </>}
      </div>
    </div>
  );
};

export default AdminDashboard;
