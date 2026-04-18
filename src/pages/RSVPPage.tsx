import { useState, useEffect } from 'react';
import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Check, Pencil, Plus, X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

type MemberRsvp = {
  guest_id: string;
  name: string;
  attending_ceremony: string;
  attending_reception: string;
  dietary_restrictions: string;
  is_additional: boolean;
  owner_guest_id?: string | null;
  corrected_name?: string;
  invited_to_ceremony: boolean;
  invited_to_reception: boolean;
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

  const maxAdditional = household?.maxAdditionalGuests || 0;
  const additionalCount = memberRsvps.filter(m => m.is_additional).length;
  const additionalCountByOwner = (ownerId: string) =>
    memberRsvps.filter(m => m.is_additional && m.owner_guest_id === ownerId).length;

  useEffect(() => {
    if (!household) return;

    const initial = household.guests.map(g => ({
      guest_id: g.id,
      name: `${g.first_name} ${g.last_name}`,
      attending_ceremony: '',
      attending_reception: '',
      dietary_restrictions: '',
      is_additional: false,
      corrected_name: '',
      invited_to_ceremony: g.invited_to_ceremony,
      invited_to_reception: g.invited_to_reception,
    }));
    setMemberRsvps(initial);
    loadExistingRsvp(initial);
  }, [household]);

  const loadExistingRsvp = async (initial: MemberRsvp[]) => {
    if (!household) return;
    setLoadingExisting(true);
    try {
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

        const { data: members } = await supabase
          .from('rsvp_members')
          .select('*')
          .eq('rsvp_id', rsvp.id);

        if (members && members.length > 0) {
          const updatedInitial = initial.map(m => {
            const existing = members.find(em => em.guest_id === m.guest_id || em.name === m.name);
            if (existing) {
              return {
                ...m,
                attending_ceremony: existing.attending_ceremony || '',
                attending_reception: existing.attending_reception || '',
                dietary_restrictions: existing.dietary_restrictions || '',
                corrected_name: (existing as any).corrected_name || '',
              };
            }
            return m;
          });

          // Restore additional guests
          const additionalMembers = members.filter(em =>
            !initial.some(m => m.guest_id === em.guest_id || m.name === em.name)
          );
          const additionalRsvps: MemberRsvp[] = additionalMembers.map(em => ({
            guest_id: em.id,
            name: em.name,
            attending_ceremony: em.attending_ceremony || '',
            attending_reception: em.attending_reception || '',
            dietary_restrictions: em.dietary_restrictions || '',
            is_additional: true,
            owner_guest_id: (em as any).owner_guest_id || null,
            invited_to_ceremony: isInvitedToCeremony,
            invited_to_reception: isInvitedToReception,
          }));

          setMemberRsvps([...updatedInitial, ...additionalRsvps]);
        }

        setStep('done');
      }
    } catch {
      // No existing RSVP
    } finally {
      setLoadingExisting(false);
    }
  };

  const updateMember = (index: number, field: keyof MemberRsvp, value: string) => {
    setMemberRsvps(prev => prev.map((m, i) => i === index ? { ...m, [field]: value } : m));
  };

  const addAdditionalGuestFor = (ownerId: string, ownerMax: number) => {
    if (additionalCountByOwner(ownerId) >= ownerMax) return;
    setMemberRsvps(prev => {
      // Insert directly after the owner's last existing card (owner + their additionals)
      const lastIdx = prev.map((m, i) => ({ m, i }))
        .filter(({ m }) => m.guest_id === ownerId || m.owner_guest_id === ownerId)
        .map(({ i }) => i)
        .pop();
      const insertAt = (lastIdx ?? prev.length - 1) + 1;
      const newGuest: MemberRsvp = {
        guest_id: `additional-${Date.now()}`,
        name: '',
        attending_ceremony: '',
        attending_reception: '',
        dietary_restrictions: '',
        is_additional: true,
        owner_guest_id: ownerId,
        invited_to_ceremony: isInvitedToCeremony,
        invited_to_reception: isInvitedToReception,
      };
      return [...prev.slice(0, insertAt), newGuest, ...prev.slice(insertAt)];
    });
  };

  const removeAdditionalGuest = (index: number) => {
    setMemberRsvps(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!household) return;

    // Validate additional guest names
    const invalidAdditional = memberRsvps.filter(m => m.is_additional && !m.name.trim());
    if (invalidAdditional.length > 0) {
      toast({ title: 'Please enter names for all additional guests', variant: 'destructive' });
      return;
    }

    setSubmitting(true);

    try {
      const attendingCount = memberRsvps.filter(m =>
        m.attending_ceremony === 'Attending' || m.attending_reception === 'Attending'
      ).length;

      if (existingRsvpId) {
        await supabase.from('rsvps').update({
          email: contactEmail,
          phone: contactPhone || null,
          guest_count: attendingCount,
          attending_ceremony: memberRsvps.some(m => m.attending_ceremony === 'Attending') ? 'Attending' : 'Not Attending',
          attending_reception: memberRsvps.some(m => m.attending_reception === 'Attending') ? 'Attending' : 'Not Attending',
          notes,
        } as any).eq('id', existingRsvpId);

        await supabase.from('rsvp_members').delete().eq('rsvp_id', existingRsvpId);

        await supabase.from('rsvp_members').insert(memberRsvps.map(m => ({
          rsvp_id: existingRsvpId,
          guest_id: m.is_additional ? null : m.guest_id,
          name: m.corrected_name?.trim() || m.name,
          corrected_name: m.corrected_name?.trim() || null,
          attending_ceremony: m.attending_ceremony || null,
          attending_reception: m.attending_reception || null,
          dietary_restrictions: m.dietary_restrictions || null,
          owner_guest_id: m.is_additional ? m.owner_guest_id || null : null,
        } as any)));
      } else {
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
          guest_id: m.is_additional ? null : m.guest_id,
          name: m.corrected_name?.trim() || m.name,
          corrected_name: m.corrected_name?.trim() || null,
          attending_ceremony: m.attending_ceremony || null,
          attending_reception: m.attending_reception || null,
          dietary_restrictions: m.dietary_restrictions || null,
          owner_guest_id: m.is_additional ? m.owner_guest_id || null : null,
        } as any)));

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
                  {m.corrected_name?.trim() || m.name} — {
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
              Kindly respond by 31st July 2026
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

            {memberRsvps.map((member, i) => {
              const ownerHouseholdGuest = !member.is_additional
                ? household.guests.find(g => g.id === member.guest_id)
                : null;
              const ownerMax = ownerHouseholdGuest?.max_additional_guests || 0;
              const ownerUsed = !member.is_additional ? additionalCountByOwner(member.guest_id) : 0;
              const isLastForOwner =
                !member.is_additional
                  ? (memberRsvps[i + 1]?.owner_guest_id !== member.guest_id)
                  : (memberRsvps[i + 1]?.owner_guest_id !== member.owner_guest_id);

              return (
                <div key={member.guest_id}>
                  <div className="border border-border p-6 space-y-5">
                    <div className="flex items-center justify-between">
                      {member.is_additional ? (
                        <div className="flex-1 mr-4">
                          <label className="font-sans text-xs tracking-[0.2em] uppercase text-foreground mb-2 block font-medium">Guest Full Name</label>
                          <p className="font-sans text-xs text-muted-foreground mb-2">Please enter the full name of this family member</p>
                          <Input
                            value={member.name}
                            onChange={e => updateMember(i, 'name', e.target.value)}
                            placeholder="Full name"
                            className="bg-card border-border h-11"
                            required
                          />
                        </div>
                      ) : (
                        <h4 className="font-display text-lg text-foreground">{member.name}</h4>
                      )}
                      {member.is_additional && (
                        <button type="button" onClick={() => removeAdditionalGuest(i)} className="text-muted-foreground hover:text-destructive mt-5">
                          <X size={18} />
                        </button>
                      )}
                    </div>

                    {/* Name correction for all guests */}
                    {!member.is_additional && (
                      <div>
                        <label className="font-sans text-xs tracking-[0.2em] uppercase text-foreground mb-2 block font-medium">
                          Correct Full Name <span className="normal-case tracking-normal text-muted-foreground">(apologies if we've spelt your name incorrectly!)</span>
                        </label>
                        <p className="font-sans text-xs text-muted-foreground mb-2">Please enter your full name</p>
                        <Input
                          value={member.corrected_name || ''}
                          onChange={e => updateMember(i, 'corrected_name', e.target.value)}
                          placeholder={member.name}
                          className="bg-card border-border h-11"
                        />
                      </div>
                    )}

                    {member.invited_to_ceremony && (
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

                    {member.invited_to_reception && (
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

                  {/* Per-owner add-guest button: shown after the owner's last card (owner or their last additional) */}
                  {!member.is_additional && ownerMax > 0 && ownerUsed < ownerMax && isLastForOwner && (
                    <button
                      type="button"
                      onClick={() => addAdditionalGuestFor(member.guest_id, ownerMax)}
                      className="w-full mt-4 py-4 border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors font-sans text-xs tracking-[0.2em] uppercase font-medium flex items-center justify-center gap-2"
                    >
                      <Plus size={16} /> Add Guest for {member.name} ({ownerUsed}/{ownerMax})
                    </button>
                  )}
                  {member.is_additional && isLastForOwner && member.owner_guest_id && (() => {
                    const owner = household.guests.find(g => g.id === member.owner_guest_id);
                    const ownerMaxA = owner?.max_additional_guests || 0;
                    const used = additionalCountByOwner(member.owner_guest_id);
                    if (!owner || used >= ownerMaxA) return null;
                    return (
                      <button
                        type="button"
                        onClick={() => addAdditionalGuestFor(member.owner_guest_id!, ownerMaxA)}
                        className="w-full mt-4 py-4 border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors font-sans text-xs tracking-[0.2em] uppercase font-medium flex items-center justify-center gap-2"
                      >
                        <Plus size={16} /> Add Guest for {owner.first_name} {owner.last_name} ({used}/{ownerMaxA})
                      </button>
                    );
                  })()}
                </div>
              );
            })}

            <div>
              <label className="font-sans text-xs tracking-[0.2em] uppercase text-foreground mb-2 block font-medium">Additional Notes</label>
              <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any other information you'd like us to know" className="bg-card border-border" rows={3} />
            </div>

            <Button type="submit" disabled={submitting}
              className="w-full py-6 bg-foreground text-background hover:bg-foreground/90 font-sans text-xs tracking-[0.3em] uppercase font-medium">
              {submitting ? 'Submitting...' : existingRsvpId ? 'Update RSVP' : `Submit RSVP for ${memberRsvps.length} ${memberRsvps.length === 1 ? 'Guest' : 'Guests'}`}
            </Button>
          </form>
        </AnimatedSection>
      </section>
      <Footer />
    </div>
  );
};

export default RSVPPage;
