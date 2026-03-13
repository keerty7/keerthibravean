import { useState } from 'react';
import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Check } from 'lucide-react';

const RSVPPage = () => {
  const { isReceptionGuest } = useGuest();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    invitationCode: '',
    attendingCeremony: '',
    attendingReception: '',
    guestCount: '1',
    mealPreference: '',
    dietaryRestrictions: '',
  });

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-16">
        <section className="py-24 md:py-32 px-6 bg-background min-h-[60vh] flex items-center">
          <AnimatedSection className="max-w-lg mx-auto text-center">
            <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
              <Check className="text-accent" size={28} />
            </div>
            <h2 className="font-display text-4xl text-foreground mb-4">Thank You</h2>
            <p className="font-sans text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              Your RSVP has been received. We can't wait to celebrate with you!
              A confirmation email will be sent shortly.
            </p>
            <div className="w-12 h-px bg-primary mx-auto my-8" />
            <p className="font-display text-lg italic text-primary">Keerthi & Bravean</p>
          </AnimatedSection>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="pt-16">
      <section className="py-24 md:py-32 px-6 bg-background">
        <AnimatedSection className="max-w-xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">Respond</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">RSVP</h2>
            <p className="font-sans text-sm text-muted-foreground">
              Kindly respond by 1st September 2026
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">First Name</label>
                <Input
                  required
                  value={form.firstName}
                  onChange={e => handleChange('firstName', e.target.value)}
                  className="bg-card border-border h-11"
                />
              </div>
              <div>
                <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">Last Name</label>
                <Input
                  required
                  value={form.lastName}
                  onChange={e => handleChange('lastName', e.target.value)}
                  className="bg-card border-border h-11"
                />
              </div>
            </div>

            <div>
              <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">Email</label>
              <Input
                type="email"
                required
                value={form.email}
                onChange={e => handleChange('email', e.target.value)}
                className="bg-card border-border h-11"
              />
            </div>

            <div>
              <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">Invitation Code</label>
              <Input
                value={form.invitationCode}
                onChange={e => handleChange('invitationCode', e.target.value)}
                placeholder="Optional"
                className="bg-card border-border h-11"
              />
            </div>

            <div className="border-t border-border pt-6">
              <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-3 block">
                Will you be attending the Hindu Wedding Ceremony?
              </label>
              <div className="flex gap-3">
                {['Joyfully Accept', 'Regretfully Decline'].map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleChange('attendingCeremony', option)}
                    className={`flex-1 py-3 border font-sans text-[10px] tracking-[0.15em] uppercase transition-all duration-300 ${
                      form.attendingCeremony === option
                        ? 'bg-foreground text-background border-foreground'
                        : 'bg-card border-border text-foreground hover:border-foreground'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {isReceptionGuest && (
              <div className="border-t border-border pt-6">
                <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-3 block">
                  Will you be attending the Wedding Reception?
                </label>
                <div className="flex gap-3">
                  {['Joyfully Accept', 'Regretfully Decline'].map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleChange('attendingReception', option)}
                      className={`flex-1 py-3 border font-sans text-[10px] tracking-[0.15em] uppercase transition-all duration-300 ${
                        form.attendingReception === option
                          ? 'bg-foreground text-background border-foreground'
                          : 'bg-card border-border text-foreground hover:border-foreground'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">
                Number of Guests
              </label>
              <Input
                type="number"
                min="1"
                max="5"
                value={form.guestCount}
                onChange={e => handleChange('guestCount', e.target.value)}
                className="bg-card border-border w-24 h-11"
              />
            </div>

            <div>
              <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-3 block">
                Meal Preference
              </label>
              <div className="flex flex-wrap gap-3">
                {['Vegetarian', 'Non-Vegetarian', 'Vegan'].map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleChange('mealPreference', option)}
                    className={`px-5 py-2.5 border font-sans text-[10px] tracking-[0.15em] uppercase transition-all duration-300 ${
                      form.mealPreference === option
                        ? 'bg-foreground text-background border-foreground'
                        : 'bg-card border-border text-foreground hover:border-foreground'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground mb-2 block">
                Dietary Restrictions
              </label>
              <Textarea
                value={form.dietaryRestrictions}
                onChange={e => handleChange('dietaryRestrictions', e.target.value)}
                placeholder="Please let us know of any allergies or dietary requirements"
                className="bg-card border-border"
                rows={3}
              />
            </div>

            <Button
              type="submit"
              className="w-full py-6 bg-foreground text-background hover:bg-foreground/90 font-sans text-[10px] tracking-[0.3em] uppercase"
            >
              Send RSVP
            </Button>
          </form>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
};

export default RSVPPage;
