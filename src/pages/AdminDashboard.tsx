import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { LogOut, Upload, Download, Trash2, Search } from 'lucide-react';

type Guest = {
  id: string;
  first_name: string;
  last_name: string;
  email: string | null;
  guest_type: 'wedding' | 'reception';
  plus_one_allowed: boolean;
  invitation_code: string | null;
};

type RSVP = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  invitation_code: string | null;
  attending_ceremony: string | null;
  attending_reception: string | null;
  guest_count: number;
  meal_preference: string | null;
  dietary_restrictions: string | null;
  submitted_at: string;
};

const AdminDashboard = () => {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [tab, setTab] = useState<'guests' | 'rsvps'>('rsvps');
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'wedding' | 'reception'>('all');
  const [loading, setLoading] = useState(true);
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
    const [guestsRes, rsvpsRes] = await Promise.all([
      supabase.from('guests').select('*').order('last_name'),
      supabase.from('rsvps').select('*').order('submitted_at', { ascending: false }),
    ]);
    if (guestsRes.data) setGuests(guestsRes.data);
    if (rsvpsRes.data) setRsvps(rsvpsRes.data);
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
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());

    const rows = lines.slice(1).map(line => {
      const values = line.split(',').map(v => v.trim());
      const row: any = {};
      headers.forEach((h, i) => { row[h] = values[i] || ''; });
      return {
        first_name: row['first_name'] || row['first name'] || '',
        last_name: row['last_name'] || row['last name'] || '',
        email: row['email'] || null,
        guest_type: (row['guest_type'] || row['type'] || 'wedding').toLowerCase() as 'wedding' | 'reception',
        plus_one_allowed: row['plus_one'] === 'true' || row['plus_one_allowed'] === 'true',
        invitation_code: row['invitation_code'] || row['code'] || null,
      };
    }).filter(r => r.first_name && r.last_name);

    if (rows.length === 0) {
      toast({ title: 'Error', description: 'No valid rows found in CSV', variant: 'destructive' });
      return;
    }

    const { error } = await supabase.from('guests').insert(rows);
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

  const deleteRsvp = async (id: string) => {
    await supabase.from('rsvps').delete().eq('id', id);
    fetchData();
  };

  const filteredGuests = guests.filter(g => {
    const matchesSearch = `${g.first_name} ${g.last_name} ${g.email || ''}`.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'all' || g.guest_type === filterType;
    return matchesSearch && matchesType;
  });

  const filteredRsvps = rsvps.filter(r =>
    `${r.first_name} ${r.last_name} ${r.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    totalGuests: guests.length,
    weddingGuests: guests.filter(g => g.guest_type === 'wedding').length,
    receptionGuests: guests.filter(g => g.guest_type === 'reception').length,
    totalRsvps: rsvps.length,
    ceremonyAccepted: rsvps.filter(r => r.attending_ceremony === 'Joyfully Accept').length,
    receptionAccepted: rsvps.filter(r => r.attending_reception === 'Joyfully Accept').length,
    totalAttending: rsvps.reduce((sum, r) => sum + (r.attending_ceremony === 'Joyfully Accept' ? r.guest_count : 0), 0),
  };

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center"><p className="text-muted-foreground">Loading...</p></div>;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <h1 className="font-display text-xl text-foreground">Admin Dashboard</h1>
        <Button variant="ghost" size="sm" onClick={handleLogout}><LogOut size={16} className="mr-2" /> Logout</Button>
      </header>

      <div className="max-w-6xl mx-auto p-6 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Guests', value: stats.totalGuests },
            { label: 'RSVPs Received', value: stats.totalRsvps },
            { label: 'Ceremony Accepted', value: stats.ceremonyAccepted },
            { label: 'Total Attending', value: stats.totalAttending },
          ].map(s => (
            <div key={s.label} className="bg-card border border-border p-5 text-center">
              <p className="font-display text-3xl text-foreground">{s.value}</p>
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-border">
          {(['rsvps', 'guests'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`pb-3 font-sans text-[11px] tracking-[0.2em] uppercase transition-colors border-b-2 ${
                tab === t ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}>
              {t === 'rsvps' ? 'RSVP Responses' : 'Guest List'}
            </button>
          ))}
        </div>

        {/* Search & Actions */}
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="pl-9 h-10 bg-card border-border" />
          </div>
          <div className="flex gap-2">
            {tab === 'guests' && (
              <>
                <select value={filterType} onChange={e => setFilterType(e.target.value as any)}
                  className="h-10 px-3 border border-border bg-card text-foreground font-sans text-xs rounded">
                  <option value="all">All Types</option>
                  <option value="wedding">Wedding</option>
                  <option value="reception">Reception</option>
                </select>
                <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                  <Upload size={14} className="mr-1" /> Import CSV
                </Button>
                <input ref={fileInputRef} type="file" accept=".csv" className="hidden" onChange={handleCSVUpload} />
                <Button variant="outline" size="sm" onClick={() => exportCSV(guests, 'guests.csv')}>
                  <Download size={14} className="mr-1" /> Export
                </Button>
              </>
            )}
            {tab === 'rsvps' && (
              <Button variant="outline" size="sm" onClick={() => exportCSV(rsvps, 'rsvps.csv')}>
                <Download size={14} className="mr-1" /> Export
              </Button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-border rounded">
          {tab === 'rsvps' ? (
            <table className="w-full text-left">
              <thead className="bg-card">
                <tr className="font-sans text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Ceremony</th>
                  <th className="p-3">Reception</th>
                  <th className="p-3">Guests</th>
                  <th className="p-3">Meal</th>
                  <th className="p-3">Dietary</th>
                  <th className="p-3">Date</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {filteredRsvps.map(r => (
                  <tr key={r.id} className="border-t border-border font-sans text-sm">
                    <td className="p-3 font-medium">{r.first_name} {r.last_name}</td>
                    <td className="p-3 text-muted-foreground">{r.email}</td>
                    <td className="p-3"><span className={r.attending_ceremony === 'Joyfully Accept' ? 'text-accent' : 'text-muted-foreground'}>{r.attending_ceremony || '—'}</span></td>
                    <td className="p-3"><span className={r.attending_reception === 'Joyfully Accept' ? 'text-accent' : 'text-muted-foreground'}>{r.attending_reception || '—'}</span></td>
                    <td className="p-3">{r.guest_count}</td>
                    <td className="p-3">{r.meal_preference || '—'}</td>
                    <td className="p-3 text-muted-foreground">{r.dietary_restrictions || '—'}</td>
                    <td className="p-3 text-muted-foreground text-xs">{new Date(r.submitted_at).toLocaleDateString()}</td>
                    <td className="p-3"><button onClick={() => deleteRsvp(r.id)} className="text-muted-foreground hover:text-destructive"><Trash2 size={14} /></button></td>
                  </tr>
                ))}
                {filteredRsvps.length === 0 && (
                  <tr><td colSpan={9} className="p-8 text-center text-muted-foreground font-sans text-sm">No RSVPs yet</td></tr>
                )}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-card">
                <tr className="font-sans text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Plus One</th>
                  <th className="p-3">Code</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {filteredGuests.map(g => (
                  <tr key={g.id} className="border-t border-border font-sans text-sm">
                    <td className="p-3 font-medium">{g.first_name} {g.last_name}</td>
                    <td className="p-3 text-muted-foreground">{g.email || '—'}</td>
                    <td className="p-3"><span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded">{g.guest_type}</span></td>
                    <td className="p-3">{g.plus_one_allowed ? 'Yes' : 'No'}</td>
                    <td className="p-3 text-muted-foreground font-mono text-xs">{g.invitation_code || '—'}</td>
                    <td className="p-3"><button onClick={() => deleteGuest(g.id)} className="text-muted-foreground hover:text-destructive"><Trash2 size={14} /></button></td>
                  </tr>
                ))}
                {filteredGuests.length === 0 && (
                  <tr><td colSpan={6} className="p-8 text-center text-muted-foreground font-sans text-sm">No guests yet. Import a CSV to get started.</td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
