-- Lock down guests table: no anon reads
DROP POLICY IF EXISTS "Public can read guests by invitation code" ON public.guests;

-- Lock down rsvps: no anon read/insert/update
DROP POLICY IF EXISTS "Anyone can read own RSVP" ON public.rsvps;
DROP POLICY IF EXISTS "Anyone can submit RSVP" ON public.rsvps;
DROP POLICY IF EXISTS "Anyone can update RSVPs" ON public.rsvps;

-- Lock down rsvp_members: no anon read/insert/update
DROP POLICY IF EXISTS "Anyone can read RSVP members" ON public.rsvp_members;
DROP POLICY IF EXISTS "Anyone can submit RSVP members" ON public.rsvp_members;
DROP POLICY IF EXISTS "Anyone can update RSVP members" ON public.rsvp_members;