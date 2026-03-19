
CREATE TYPE public.guest_side AS ENUM ('bride', 'groom');
ALTER TABLE public.guests ADD COLUMN side guest_side;
