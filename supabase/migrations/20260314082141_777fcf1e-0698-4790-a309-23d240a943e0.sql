INSERT INTO storage.buckets (id, name, public) VALUES ('audio', 'audio', true) ON CONFLICT DO NOTHING;

CREATE POLICY "Public audio access" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'audio');