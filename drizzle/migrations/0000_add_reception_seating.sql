CREATE TABLE public.reception_seating (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 source_key text NOT NULL UNIQUE,
 guest_name text NOT NULL,
 normalized_name text NOT NULL,
 table_number integer NOT NULL CHECK (table_number BETWEEN 1 AND 20),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reception_seating TO authenticated;
GRANT ALL ON public.reception_seating TO service_role;
ALTER TABLE public.reception_seating ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage reception seating" ON public.reception_seating FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role)) WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE INDEX reception_seating_name_idx ON public.reception_seating(normalized_name);