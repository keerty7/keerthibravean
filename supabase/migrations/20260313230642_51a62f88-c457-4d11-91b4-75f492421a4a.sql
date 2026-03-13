
-- Add family/group support to guests
ALTER TABLE public.guests ADD COLUMN group_name TEXT;
ALTER TABLE public.guests ADD COLUMN is_primary_contact BOOLEAN NOT NULL DEFAULT false;

-- Update RSVPs to link to a group and store per-member responses
CREATE TABLE public.rsvp_members (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  rsvp_id UUID REFERENCES public.rsvps(id) ON DELETE CASCADE NOT NULL,
  guest_id UUID REFERENCES public.guests(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  attending_ceremony TEXT,
  attending_reception TEXT,
  meal_preference TEXT,
  dietary_restrictions TEXT
);

ALTER TABLE public.rsvp_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit RSVP members" ON public.rsvp_members
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view RSVP members" ON public.rsvp_members
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete RSVP members" ON public.rsvp_members
  FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
