
-- Add invitation permission columns to guests
ALTER TABLE public.guests ADD COLUMN IF NOT EXISTS invited_to_ceremony boolean NOT NULL DEFAULT true;
ALTER TABLE public.guests ADD COLUMN IF NOT EXISTS invited_to_reception boolean NOT NULL DEFAULT false;
ALTER TABLE public.guests ADD COLUMN IF NOT EXISTS notes text;

-- Remove plus_one_allowed column
ALTER TABLE public.guests DROP COLUMN IF EXISTS plus_one_allowed;

-- Add notes to rsvps table
ALTER TABLE public.rsvps ADD COLUMN IF NOT EXISTS notes text;

-- Allow anon to update rsvp_members (for editable RSVPs)
CREATE POLICY "Anyone can update RSVP members" ON public.rsvp_members FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

-- Allow anon to update rsvps
CREATE POLICY "Anyone can update RSVPs" ON public.rsvps FOR UPDATE TO anon USING (true) WITH CHECK (true);

-- Allow anon to read rsvps (for loading existing responses)
CREATE POLICY "Anyone can read own RSVP" ON public.rsvps FOR SELECT TO anon USING (true);

-- Allow anon to read rsvp_members
CREATE POLICY "Anyone can read RSVP members" ON public.rsvp_members FOR SELECT TO anon USING (true);
