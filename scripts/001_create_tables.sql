-- Create cities table
CREATE TABLE IF NOT EXISTS public.cities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.cities ENABLE ROW LEVEL SECURITY;

-- Everyone can read cities
CREATE POLICY "cities_select_all" ON public.cities
  FOR SELECT USING (true);

-- Create gas_stations table
CREATE TABLE IF NOT EXISTS public.gas_stations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_name TEXT NOT NULL,
  branch_code TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  city_id UUID NOT NULL REFERENCES public.cities(id) ON DELETE CASCADE,
  benzene_available BOOLEAN DEFAULT false,
  gas_available BOOLEAN DEFAULT false,
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.gas_stations ENABLE ROW LEVEL SECURITY;

-- Everyone can read gas stations
CREATE POLICY "gas_stations_select_all" ON public.gas_stations
  FOR SELECT USING (true);

-- Allow updates via service role (API routes use service role key)
CREATE POLICY "gas_stations_update_service" ON public.gas_stations
  FOR UPDATE USING (true);
