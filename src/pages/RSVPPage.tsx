import { useState } from 'react';
import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Check, Users } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

type GuestMember = {
  id: string;
  first_name: string;
  last_name: string;
  guest_type: 'wedding' | 'reception';
};

type MemberRsvp = {
  guest_id: string;
  name: string;
  attending_ceremony: string;
  attending_reception: string;
  meal_preference: string;
  dietary_restrictions: string;
};

const RSVPPage = () => {
  const { isReceptionGuest } = useGuest();
  const { toast } = useToast();
  const [step, setStep] = useState<'lookup' | 'respond' | 'done'>('lookup');
  const [lookupCode, setLookupCode] = useState('');
  const [lookupName, setLookupName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [searching, setSearching] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [members, setMembers] = useState<GuestMember[]>([]);
  const [memberRsvps, setMemberRsvps] = useState<MemberRsvp[]>([]);
  const [contactEmail, setContactEmail] = useState('');

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    try {
      let query = supabase.from('guests').select('*');

      if (lookupCode.trim()) {
        query = query.eq('invitation_code', lookupCode.trim());
      } else if (lookupName.trim()) {
        const parts = lookupName.trim().split(' ');
        if (parts.length >= 2) {
          query = query.ilike('first_name', parts[0]).ilike('last_name', parts.slice(1).join(' '));
        } else {
          query = query.ilike('last_name', `%${parts[0]}%`);
        }
      } else {
        toast({ title: 'Please enter your name or invitation code', variant: 'destructive' });
        setSearching(false);
        return;
      }

      const { data: foundGuests, error } = await query;
      if (error) throw error;

      if (!foundGuests || foundGuests.length === 0) {
        toast({ title: 'Not found', description: 'We couldn\'t find your invitation. Please check your details.', variant: 'destructive' });
        setSearching(false);
        return;
      }

      // Find group members
      const guest = foundGuests[0];
      let groupMembers: GuestMember[] = [];

      if (guest.group_name) {
        const { data: group } = await supabase
          .from('guests')
          .select('id, first_name, last_name, guest_type')
          .eq('group_name', guest.group_name);
        groupMembers = (group || []) as GuestMember[];
        setGroupName(guest.group_name);
      } else {
        groupMembers = [{ id: guest.id, first_name: guest.first_name, last_name: guest.last_name, guest_type: guest.guest_type }];
        setGroupName(`${guest.first_name} ${guest.last_name}`);
      }

      setMembers(groupMembers);
      setMemberRsvps(groupMembers.map(m => ({
        guest_id: m.id,
        name: `${m.first_name} ${m.last_name}`,
        attending_ceremony: '',
        attending_reception: '',
        meal_preference: '',
        dietary_restrictions: '',
      })));
      setStep('respond');
    } catch (err: any) {
      toast({ title: 'Error', description: err.message, variant: 'destructive' });
    } finally {
      setSearching(false);
    }
  };

  const updateMember = (index: number, field: keyof MemberRsvp, value: string) => {
    setMemberRsvps(prev => prev.map((m, i) => i === index ? { ...m, [field]: value } : m));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Create the main RSVP record
      const { data: rsvp, error: rsvpError } = await supabase.from('rsvps').insert({
        first_name: groupName,
        last_name: '',
        email: contactEmail,
        guest_count: memberRsvps.filter(m => m.attending_ceremony === 'Joyfully Accept' || m.attending_reception === 'Joyfully Accept').length,
        attending_ceremony: memberRsvps.some(m => m.attending_ceremony === 'Joyfully Accept') ? 'Joyfully Accept' : 'Regretfully Decline',
        attending_reception: memberRsvps.some(m => m.attending_reception === 'Joyfully Accept') ? 'Joyfully Accept' : 'Regretfully Decline',
      }).select().single();

      if (rsvpError) throw rsvpError;

      // Insert individual member responses
      const memberInserts = memberRsvps.map(m => ({
        rsvp_id: rsvp.id,
        guest_id: m.guest_id,
        name: m.name,
        attending_ceremony: m.attending_ceremony || null,
        attending_reception: m.attending_reception || null,
        meal_preference: m.meal_preference || null,
        dietary_restrictions: m.dietary_restrictions || null,
      }));

      const { error: membersError } = await supabase.from('rsvp_members').insert(memberInserts);
      if (membersError) throw membersError;

      setStep('done');
    } catch (err: any) {
      toast({ title: 'Error', description: err.message, variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 'done') {
    return (
      <div className="pt-16">
        <section className="py-24 md:py-32 px-6 bg-background min-h-[60vh] flex items-center">
          <AnimatedSection className="max-w-lg mx-auto text-center">
            <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
              <Check className="text-accent" size={28} />
            </div>
            <h2 className="font-display text-4xl text-foreground mb-4">Thank You</h2>
            <p className="font-sans text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              Your RSVP for the {groupName} family has been received. We can't wait to celebrate with you!
            </p>
            <div className="w-12 h-px bg-primary mx-auto my-8" />
            <p className="font-display text-lg italic text-primary">Bravean & Keerthi</p>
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
            <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">Respond</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">RSVP</h2>
            <p className="font-sans text-sm text-muted-foreground">
              Kindly respond by 1st September 2026
            </p>
          </div>

          {step === 'lookup' && (
            <form onSubmit={handleLookup} className="max-w-sm mx-auto space-y-6">
              <div className="text-center mb-2">
                <p className="font-sans text-sm text-muted-foreground">Find your invitation by name or code</p>
              </div>
              <div>
                <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">Full Name</label>
                <Input value={lookupName} onChange={e => setLookupName(e.target.value)} placeholder="e.g. Priya Kumar" className="bg-card border-border h-11" />
              </div>
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground">or</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div>
                <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">Invitation Code</label>
                <Input value={lookupCode} onChange={e => setLookupCode(e.target.value)} placeholder="e.g. KUMAR2026" className="bg-card border-border h-11" />
              </div>
              <Button type="submit" disabled={searching}
                className="w-full h-11 bg-foreground text-background hover:bg-foreground/90 font-sans text-[10px] tracking-[0.25em] uppercase">
                {searching ? 'Searching...' : 'Find My Invitation'}
              </Button>
            </form>
          )}

          {step === 'respond' && (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="bg-card border border-border p-6 text-center">
                <Users size={20} className="mx-auto text-primary mb-2" />
                <h3 className="font-display text-xl text-foreground">{groupName}</h3>
                <p className="font-sans text-xs text-muted-foreground mt-1">{members.length} {members.length === 1 ? 'guest' : 'guests'} in your party</p>
              </div>

              <div>
                <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">Contact Email</label>
                <Input type="email" required value={contactEmail} onChange={e => setContactEmail(e.target.value)} placeholder="For confirmation" className="bg-card border-border h-11" />
              </div>

              {memberRsvps.map((member, i) => {
                const guestData = members[i];
                const showReception = isReceptionGuest || guestData?.guest_type === 'reception';

                return (
                  <div key={member.guest_id} className="border border-border p-6 space-y-5">
                    <h4 className="font-display text-lg text-foreground">{member.name}</h4>

                    <div>
                      <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">Wedding Ceremony</label>
                      <div className="flex gap-2">
                        {['Joyfully Accept', 'Regretfully Decline'].map(opt => (
                          <button key={opt} type="button" onClick={() => updateMember(i, 'attending_ceremony', opt)}
                            className={`flex-1 py-2.5 border font-sans text-[10px] tracking-[0.1em] uppercase transition-all duration-300 ${
                              member.attending_ceremony === opt ? 'bg-foreground text-background border-foreground' : 'bg-card border-border text-foreground hover:border-foreground'
                            }`}>{opt}</button>
                        ))}
                      </div>
                    </div>

                    {showReception && (
                      <div>
                        <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">Wedding Reception</label>
                        <div className="flex gap-2">
                          {['Joyfully Accept', 'Regretfully Decline'].map(opt => (
                            <button key={opt} type="button" onClick={() => updateMember(i, 'attending_reception', opt)}
                              className={`flex-1 py-2.5 border font-sans text-[10px] tracking-[0.1em] uppercase transition-all duration-300 ${
                                member.attending_reception === opt ? 'bg-foreground text-background border-foreground' : 'bg-card border-border text-foreground hover:border-foreground'
                              }`}>{opt}</button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">Meal Preference</label>
                      <div className="flex flex-wrap gap-2">
                        {['Vegetarian', 'Non-Vegetarian', 'Vegan'].map(opt => (
                          <button key={opt} type="button" onClick={() => updateMember(i, 'meal_preference', opt)}
                            className={`px-4 py-2 border font-sans text-[10px] tracking-[0.1em] uppercase transition-all duration-300 ${
                              member.meal_preference === opt ? 'bg-foreground text-background border-foreground' : 'bg-card border-border text-foreground hover:border-foreground'
                            }`}>{opt}</button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">Dietary Restrictions</label>
                      <Textarea value={member.dietary_restrictions} onChange={e => updateMember(i, 'dietary_restrictions', e.target.value)}
                        placeholder="Allergies or requirements" className="bg-card border-border" rows={2} />
                    </div>
                  </div>
                );
              })}

              <Button type="submit" disabled={submitting}
                className="w-full py-6 bg-foreground text-background hover:bg-foreground/90 font-sans text-[10px] tracking-[0.3em] uppercase">
                {submitting ? 'Submitting...' : `Submit RSVP for ${members.length} ${members.length === 1 ? 'Guest' : 'Guests'}`}
              </Button>
            </form>
          )}
        </AnimatedSection>
      </section>
      <Footer />
    </div>
  );
};

export default RSVPPage;
