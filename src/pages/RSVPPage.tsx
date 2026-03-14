import { useState, useEffect } from 'react';
import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Check, Users, Pencil } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

type MemberRsvp = {
  guest_id: string;
  name: string;
  attending_ceremony: string;
  attending_reception: string;
  dietary_restrictions: string;
};

const RSVPPage = () => {
  const { household, isInvitedToCeremony, isInvitedToReception } = useGuest();
  const { toast } = useToast();
  const [step, setStep] = useState<'respond' | 'done'>('respond');
  const [submitting, setSubmitting] = useState(false);
  const [loadingExisting, setLoadingExisting] = useState(true);
  const [existingRsvpId, setExistingRsvpId] = useState<string | null>(null);
  const [contactEmail, setContactEmail] = useState(household?.primaryContactEmail || '');
  const [contactPhone, setContactPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [memberRsvps, setMemberRsvps] = useState<MemberRsvp[]>([]);

  useEffect(() => {
    if (!household) return;

    // Initialize member RSVPs from household guests
    const initial = household.guests.map(g => ({
      guest_id: g.id,
      name: `${g.first_name} ${g.last_name}`,
      attending_ceremony: '',
      attending_reception: '',
      dietary_restrictions: '',
    }));
    setMemberRsvps(initial);

    // Check for existing RSVP
    loadExistingRsvp(initial);
  }, [household]);

  const loadExistingRsvp = async (initial: MemberRsvp[]) => {
    if (!household) return;
    setLoadingExisting(true);
    try {
      // Find existing RSVP by matching household name
      const { data: rsvps } = await supabase
        .from('rsvps')
        .select('*')
        .eq('first_name', household.householdName)
        .order('submitted_at', { ascending: false })
        .limit(1);

      if (rsvps && rsvps.length > 0) {
        const rsvp = rsvps[0];
        setExistingRsvpId(rsvp.id);
        setContactEmail(rsvp.email);
        setContactPhone((rsvp as any).phone || '');
        setNotes(rsvp.notes || '');

        // Load member responses
        const { data: members } = await supabase
          .from('rsvp_members')
          .select('*')
          .eq('rsvp_id', rsvp.id);

        if (members && members.length > 0) {
          setMemberRsvps(initial.map(m => {
            const existing = members.find(em => em.guest_id === m.guest_id || em.name === m.name);
            if (existing) {
              return {
                ...m,
                attending_ceremony: existing.attending_ceremony || '',
                attending_reception: existing.attending_reception || '',
                dietary_restrictions: existing.dietary_restrictions || '',
              };
            }
            return m;
          }));
        }

        setStep('done');
      }
    } catch {
      // No existing RSVP, show form
    } finally {
      setLoadingExisting(false);
    }
  };

  const updateMember = (index: number, field: keyof MemberRsvp, value: string) => {
    setMemberRsvps(prev => prev.map((m, i) => i === index ? { ...m, [field]: value } : m));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!household) return;
    setSubmitting(true);

    try {
      const attendingCount = memberRsvps.filter(m =>
        m.attending_ceremony === 'Attending' || m.attending_reception === 'Attending'
      ).length;

      if (existingRsvpId) {
        // Update existing RSVP
        await supabase.from('rsvps').update({
          email: contactEmail,
          phone: contactPhone || null,
          guest_count: attendingCount,
          attending_ceremony: memberRsvps.some(m => m.attending_ceremony === 'Attending') ? 'Attending' : 'Not Attending',
          attending_reception: memberRsvps.some(m => m.attending_reception === 'Attending') ? 'Attending' : 'Not Attending',
          notes,
        } as any).eq('id', existingRsvpId);

        // Delete old members and re-insert
        await supabase.from('rsvp_members').delete().eq('rsvp_id', existingRsvpId);

        await supabase.from('rsvp_members').insert(memberRsvps.map(m => ({
          rsvp_id: existingRsvpId,
          guest_id: m.guest_id,
          name: m.name,
          attending_ceremony: m.attending_ceremony || null,
          attending_reception: m.attending_reception || null,
          dietary_restrictions: m.dietary_restrictions || null,
        })));
      } else {
        // Create new RSVP
        const { data: rsvp, error } = await supabase.from('rsvps').insert({
          first_name: household.householdName,
          last_name: '',
          email: contactEmail,
          phone: contactPhone || null,
          guest_count: attendingCount,
          attending_ceremony: memberRsvps.some(m => m.attending_ceremony === 'Attending') ? 'Attending' : 'Not Attending',
          attending_reception: memberRsvps.some(m => m.attending_reception === 'Attending') ? 'Attending' : 'Not Attending',
          notes,
        } as any).select().single();

        if (error) throw error;

        await supabase.from('rsvp_members').insert(memberRsvps.map(m => ({
          rsvp_id: rsvp.id,
          guest_id: m.guest_id,
          name: m.name,
          attending_ceremony: m.attending_ceremony || null,
          attending_reception: m.attending_reception || null,
          dietary_restrictions: m.dietary_restrictions || null,
        })));

        setExistingRsvpId(rsvp.id);
      }

      setStep('done');
      toast({ title: 'RSVP submitted successfully!' });
    } catch (err: any) {
      toast({ title: 'Error', description: err.message, variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  if (!household) {
    return (
      <div className="pt-16">
        <section className="py-24 md:py-32 px-6 bg-background min-h-[60vh] flex items-center">
          <AnimatedSection className="max-w-lg mx-auto text-center">
            <h2 className="font-display text-3xl text-foreground mb-4">Please verify your identity first</h2>
            <p className="font-sans text-sm text-muted-foreground">Go to the home page and enter your name to access RSVP.</p>
          </AnimatedSection>
        </section>
        <Footer />
      </div>
    );
  }

  if (loadingExisting) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground font-sans text-sm">Loading your RSVP...</p>
      </div>
    );
  }

  if (step === 'done') {
    return (
      <div className="pt-16">
        <section className="py-24 md:py-32 px-6 bg-background min-h-[60vh] flex items-center">
          <AnimatedSection className="max-w-lg mx-auto text-center">
            <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
              <Check className="text-accent" size={28} />
            </div>
            <h2 className="font-display text-4xl text-foreground mb-4">Thank You</h2>
            <p className="font-sans text-sm text-muted-foreground max-w-md mx-auto leading-relaxed mb-2">
              Your RSVP has been received. Thank you!
            </p>
            <div className="mt-4 space-y-1">
              {memberRsvps.map(m => (
                <p key={m.guest_id} className="font-sans text-xs text-muted-foreground">
                  {m.name} — {
                    (m.attending_ceremony === 'Attending' || m.attending_reception === 'Attending')
                      ? <span className="text-accent">Attending</span>
                      : <span>Not Attending</span>
                  }
                </p>
              ))}
            </div>
            <div className="w-12 h-px bg-primary mx-auto my-8" />
            <Button
              variant="outline"
              onClick={() => setStep('respond')}
              className="font-sans text-xs tracking-[0.2em] uppercase font-medium"
            >
              <Pencil size={14} className="mr-2" /> Update Responses
            </Button>
            <p className="font-display text-lg italic text-primary mt-8">Bravean & Keerthi</p>
          </AnimatedSection>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="pt-16">
      <section className="py-24 md:py-32 px-6 bg-background">
        <AnimatedSection className="max-w-2xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-sans text-xs tracking-[0.5em] uppercase text-muted-foreground mb-4 font-medium">Respond</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">RSVP</h2>
            <p className="font-sans text-sm text-muted-foreground">
              Kindly respond by 15th July 2026
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">

            <div>
              <label className="font-sans text-xs tracking-[0.2em] uppercase text-foreground mb-2 block font-medium">Contact Email</label>
              <Input type="email" required value={contactEmail} onChange={e => setContactEmail(e.target.value)} placeholder="For confirmation" className="bg-card border-border h-11" />
            </div>

            <div>
              <label className="font-sans text-xs tracking-[0.2em] uppercase text-foreground mb-2 block font-medium">Phone Number <span className="normal-case tracking-normal text-muted-foreground">(optional)</span></label>
              <Input type="tel" value={contactPhone} onChange={e => setContactPhone(e.target.value)} placeholder="Your phone number" className="bg-card border-border h-11" />
            </div>

            {memberRsvps.map((member, i) => (
              <div key={member.guest_id} className="border border-border p-6 space-y-5">
                <h4 className="font-display text-lg text-foreground">{member.name}</h4>

                {isInvitedToCeremony && (
                  <div>
                    <label className="font-sans text-xs tracking-[0.2em] uppercase text-foreground mb-2 block font-medium">Wedding Ceremony</label>
                    <div className="flex gap-2">
                      {['Attending', 'Not Attending'].map(opt => (
                        <button key={opt} type="button" onClick={() => updateMember(i, 'attending_ceremony', opt)}
                           className={`flex-1 py-2.5 border font-sans text-xs tracking-[0.1em] uppercase transition-all duration-300 font-medium ${
                            member.attending_ceremony === opt ? 'bg-foreground text-background border-foreground' : 'bg-card border-border text-foreground hover:border-foreground'
                          }`}>{opt}</button>
                      ))}
                    </div>
                  </div>
                )}

                {isInvitedToReception && (
                  <div>
                    <label className="font-sans text-xs tracking-[0.2em] uppercase text-foreground mb-2 block font-medium">Wedding Reception</label>
                    <div className="flex gap-2">
                      {['Attending', 'Not Attending'].map(opt => (
                        <button key={opt} type="button" onClick={() => updateMember(i, 'attending_reception', opt)}
                          className={`flex-1 py-2.5 border font-sans text-xs tracking-[0.1em] uppercase transition-all duration-300 font-medium ${
                            member.attending_reception === opt ? 'bg-foreground text-background border-foreground' : 'bg-card border-border text-foreground hover:border-foreground'
                          }`}>{opt}</button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="font-sans text-xs tracking-[0.2em] uppercase text-foreground mb-2 block font-medium">Dietary Requirements</label>
                  <Textarea value={member.dietary_restrictions} onChange={e => updateMember(i, 'dietary_restrictions', e.target.value)}
                    placeholder="Allergies or dietary requirements" className="bg-card border-border" rows={2} />
                </div>
              </div>
            ))}

            <div>
              <label className="font-sans text-xs tracking-[0.2em] uppercase text-foreground mb-2 block font-medium">Additional Notes</label>
              <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any other information you'd like us to know" className="bg-card border-border" rows={3} />
            </div>

            <Button type="submit" disabled={submitting}
              className="w-full py-6 bg-foreground text-background hover:bg-foreground/90 font-sans text-xs tracking-[0.3em] uppercase font-medium">
              {submitting ? 'Submitting...' : existingRsvpId ? 'Update RSVP' : `Submit RSVP for ${household.guests.length} ${household.guests.length === 1 ? 'Guest' : 'Guests'}`}
            </Button>
          </form>
        </AnimatedSection>
      </section>
      <Footer />
    </div>
  );
};

export default RSVPPage;
