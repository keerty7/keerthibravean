import { useState } from 'react';
import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Ornament from '@/components/wedding/Ornament';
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
    // In production, this would submit to the database
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-16">
        <section className="section-padding bg-background min-h-[60vh] flex items-center">
          <AnimatedSection className="wedding-container text-center">
            <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-sage-light flex items-center justify-center">
              <Check className="text-accent" size={32} />
            </div>
            <h2 className="font-serif text-4xl text-foreground mb-4">Thank You!</h2>
            <p className="font-sans text-base text-muted-foreground max-w-md mx-auto">
              Your RSVP has been received. We can't wait to celebrate with you!
              A confirmation email will be sent shortly.
            </p>
            <Ornament />
            <p className="font-serif text-lg italic text-primary">Keerthi & Bravean</p>
          </AnimatedSection>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="pt-16">
      <section className="section-padding bg-background">
        <AnimatedSection className="wedding-container max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <Ornament />
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">RSVP</h2>
            <p className="font-sans text-base text-muted-foreground">
              Kindly respond by 1st September 2026
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-sans text-xs tracking-[0.15em] uppercase text-foreground mb-2 block">First Name</label>
                <Input
                  required
                  value={form.firstName}
                  onChange={e => handleChange('firstName', e.target.value)}
                  className="bg-card border-gold-light/50"
                />
              </div>
              <div>
                <label className="font-sans text-xs tracking-[0.15em] uppercase text-foreground mb-2 block">Last Name</label>
                <Input
                  required
                  value={form.lastName}
                  onChange={e => handleChange('lastName', e.target.value)}
                  className="bg-card border-gold-light/50"
                />
              </div>
            </div>

            <div>
              <label className="font-sans text-xs tracking-[0.15em] uppercase text-foreground mb-2 block">Email</label>
              <Input
                type="email"
                required
                value={form.email}
                onChange={e => handleChange('email', e.target.value)}
                className="bg-card border-gold-light/50"
              />
            </div>

            <div>
              <label className="font-sans text-xs tracking-[0.15em] uppercase text-foreground mb-2 block">Invitation Code</label>
              <Input
                value={form.invitationCode}
                onChange={e => handleChange('invitationCode', e.target.value)}
                placeholder="Optional"
                className="bg-card border-gold-light/50"
              />
            </div>

            {/* Ceremony RSVP */}
            <div className="border-t border-gold-light/30 pt-6">
              <label className="font-sans text-xs tracking-[0.15em] uppercase text-foreground mb-3 block">
                Will you be attending the Hindu Wedding Ceremony?
              </label>
              <div className="flex gap-4">
                {['Joyfully Accept', 'Regretfully Decline'].map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleChange('attendingCeremony', option)}
                    className={`flex-1 py-3 border font-sans text-xs tracking-[0.1em] uppercase transition-all ${
                      form.attendingCeremony === option
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card border-gold-light/50 text-foreground hover:border-primary'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Reception RSVP — only for reception guests */}
            {isReceptionGuest && (
              <div className="border-t border-gold-light/30 pt-6">
                <label className="font-sans text-xs tracking-[0.15em] uppercase text-foreground mb-3 block">
                  Will you be attending the Wedding Reception?
                </label>
                <div className="flex gap-4">
                  {['Joyfully Accept', 'Regretfully Decline'].map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleChange('attendingReception', option)}
                      className={`flex-1 py-3 border font-sans text-xs tracking-[0.1em] uppercase transition-all ${
                        form.attendingReception === option
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-card border-gold-light/50 text-foreground hover:border-primary'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="font-sans text-xs tracking-[0.15em] uppercase text-foreground mb-2 block">
                Number of Guests
              </label>
              <Input
                type="number"
                min="1"
                max="5"
                value={form.guestCount}
                onChange={e => handleChange('guestCount', e.target.value)}
                className="bg-card border-gold-light/50 w-24"
              />
            </div>

            <div>
              <label className="font-sans text-xs tracking-[0.15em] uppercase text-foreground mb-3 block">
                Meal Preference
              </label>
              <div className="flex flex-wrap gap-3">
                {['Vegetarian', 'Non-Vegetarian', 'Vegan'].map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleChange('mealPreference', option)}
                    className={`px-5 py-2 border font-sans text-xs tracking-[0.1em] uppercase transition-all ${
                      form.mealPreference === option
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card border-gold-light/50 text-foreground hover:border-primary'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-sans text-xs tracking-[0.15em] uppercase text-foreground mb-2 block">
                Dietary Restrictions
              </label>
              <Textarea
                value={form.dietaryRestrictions}
                onChange={e => handleChange('dietaryRestrictions', e.target.value)}
                placeholder="Please let us know of any allergies or dietary requirements"
                className="bg-card border-gold-light/50"
                rows={3}
              />
            </div>

            <Button
              type="submit"
              className="w-full py-6 bg-primary text-primary-foreground hover:bg-primary/90 font-sans text-xs tracking-[0.3em] uppercase"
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
