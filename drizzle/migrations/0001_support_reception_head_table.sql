ALTER TABLE public.reception_seating DROP CONSTRAINT reception_seating_table_number_check;
ALTER TABLE public.reception_seating ADD CONSTRAINT reception_seating_table_number_check CHECK (table_number BETWEEN 0 AND 20);
COMMENT ON COLUMN public.reception_seating.table_number IS '0 represents the head table; 1–20 are numbered guest tables.';