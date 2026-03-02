-- Seed cities
INSERT INTO public.cities (id, name, image_url) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'Addis Ababa', 'https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=600&h=400&fit=crop'),
  ('a1000000-0000-0000-0000-000000000002', 'Bahir Dar', 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600&h=400&fit=crop'),
  ('a1000000-0000-0000-0000-000000000003', 'Hawassa', 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&h=400&fit=crop'),
  ('a1000000-0000-0000-0000-000000000004', 'Debre Birhan', 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=600&h=400&fit=crop'),
  ('a1000000-0000-0000-0000-000000000005', 'Gonder', 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&h=400&fit=crop'),
  ('a1000000-0000-0000-0000-000000000006', 'Semera', 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&h=400&fit=crop')
ON CONFLICT (name) DO NOTHING;

-- Seed gas stations (password is 'password123' hashed with bcrypt)
-- We store a simple hash for demo; the app will use bcrypt comparison
INSERT INTO public.gas_stations (id, branch_name, branch_code, password_hash, city_id, benzene_available, gas_available) VALUES
  -- Addis Ababa stations
  ('b1000000-0000-0000-0000-000000000001', 'Laphto', 'AA-LAPHTO', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36zQfRnTr5VQ8GhBhKiKGOi', 'a1000000-0000-0000-0000-000000000001', true, false),
  ('b1000000-0000-0000-0000-000000000002', 'Bole', 'AA-BOLE', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36zQfRnTr5VQ8GhBhKiKGOi', 'a1000000-0000-0000-0000-000000000001', true, true),
  ('b1000000-0000-0000-0000-000000000003', 'Megenagna', 'AA-MEGEN', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36zQfRnTr5VQ8GhBhKiKGOi', 'a1000000-0000-0000-0000-000000000001', false, true),
  -- Bahir Dar stations
  ('b1000000-0000-0000-0000-000000000004', 'Tana', 'BD-TANA', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36zQfRnTr5VQ8GhBhKiKGOi', 'a1000000-0000-0000-0000-000000000002', true, true),
  ('b1000000-0000-0000-0000-000000000005', 'Abay', 'BD-ABAY', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36zQfRnTr5VQ8GhBhKiKGOi', 'a1000000-0000-0000-0000-000000000002', false, false),
  -- Hawassa stations
  ('b1000000-0000-0000-0000-000000000006', 'Tabor', 'HW-TABOR', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36zQfRnTr5VQ8GhBhKiKGOi', 'a1000000-0000-0000-0000-000000000003', true, false),
  ('b1000000-0000-0000-0000-000000000007', 'Sidama', 'HW-SIDAM', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36zQfRnTr5VQ8GhBhKiKGOi', 'a1000000-0000-0000-0000-000000000003', true, true),
  -- Debre Birhan stations
  ('b1000000-0000-0000-0000-000000000008', 'Central', 'DB-CENTR', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36zQfRnTr5VQ8GhBhKiKGOi', 'a1000000-0000-0000-0000-000000000004', false, true),
  -- Gonder stations
  ('b1000000-0000-0000-0000-000000000009', 'Fasil', 'GN-FASIL', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36zQfRnTr5VQ8GhBhKiKGOi', 'a1000000-0000-0000-0000-000000000005', true, true),
  ('b1000000-0000-0000-0000-000000000010', 'Piazza', 'GN-PIAZZ', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36zQfRnTr5VQ8GhBhKiKGOi', 'a1000000-0000-0000-0000-000000000005', false, false),
  -- Semera stations
  ('b1000000-0000-0000-0000-000000000011', 'Afar', 'SM-AFAR', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36zQfRnTr5VQ8GhBhKiKGOi', 'a1000000-0000-0000-0000-000000000006', true, false)
ON CONFLICT (branch_code) DO NOTHING;
