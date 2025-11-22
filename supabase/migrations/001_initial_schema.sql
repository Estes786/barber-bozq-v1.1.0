-- Initial Database Schema for Barber BOZQ
-- Run this when you're ready to add backend functionality

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Services Table
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  price_note TEXT,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  category TEXT DEFAULT 'haircut',
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews Table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  author TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  text TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Gallery Table
CREATE TABLE IF NOT EXISTS gallery (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  alt_text TEXT,
  category TEXT DEFAULT 'haircut',
  is_featured BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bookings Table (future feature)
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  service_id UUID REFERENCES services(id),
  booking_date TIMESTAMP WITH TIME ZONE NOT NULL,
  notes TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Staff Table (future feature)
CREATE TABLE IF NOT EXISTS staff (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  role TEXT DEFAULT 'barber',
  photo_url TEXT,
  bio TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Working Hours Table
CREATE TABLE IF NOT EXISTS working_hours (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  day_of_week INTEGER CHECK (day_of_week >= 0 AND day_of_week <= 6), -- 0 = Sunday, 6 = Saturday
  open_time TIME NOT NULL,
  close_time TIME NOT NULL,
  is_closed BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default working hours (09:00 - 21:00, every day)
INSERT INTO working_hours (day_of_week, open_time, close_time, is_closed) VALUES
  (0, '09:00', '21:00', false), -- Sunday
  (1, '09:00', '21:00', false), -- Monday
  (2, '09:00', '21:00', false), -- Tuesday
  (3, '09:00', '21:00', false), -- Wednesday
  (4, '09:00', '21:00', false), -- Thursday
  (5, '09:00', '21:00', false), -- Friday
  (6, '09:00', '21:00', false); -- Saturday

-- Insert initial services from current data
INSERT INTO services (name, price, price_note, description, icon, display_order) VALUES
  ('Cukur Dewasa & Remaja', 18000, NULL, 'Potong rambut untuk dewasa dan remaja', 'fa-scissors', 1),
  ('Cukur Balita (1-5 Tahun)', 18000, NULL, 'Potong rambut khusus balita usia 1-5 tahun', 'fa-child', 2),
  ('Cukur Anak (6-10 Tahun)', 25000, NULL, 'Potong rambut untuk anak usia 6-10 tahun', 'fa-user', 3),
  ('Cukur & Keramas (Lengkap)', 25000, NULL, 'Paket lengkap potong rambut dan keramas', 'fa-shower', 4),
  ('Keramas & Tonic/Pomade', 10000, NULL, 'Keramas dengan tonic atau pomade', 'fa-spray-can', 5),
  ('Kumis dan Jenggot', 10000, NULL, 'Rapikan kumis dan jenggot', 'fa-mustache', 6),
  ('Semir Rambut', 50000, NULL, 'Pewarnaan rambut profesional', 'fa-palette', 7),
  ('Semir & Bleaching Rambut', 150000, 'Mulai dari', 'Pewarnaan dan bleaching rambut', 'fa-magic', 8),
  ('Hairlight Rambut', 150000, 'Mulai dari', 'Highlight rambut untuk tampilan modern', 'fa-star', 9);

-- Insert sample reviews
INSERT INTO reviews (author, rating, text, is_approved) VALUES
  ('Customer 1', 5, 'Pelayanan sangat memuaskan, hasil potongan rapi dan sesuai keinginan!', true),
  ('Customer 2', 5, 'Harga terjangkau, pelayanan ramah, tempat bersih. Recommended!', true),
  ('Customer 3', 5, 'Barbernya skilled, hasil selalu memuaskan. Langganan di sini!', true);

-- Create indexes for performance
CREATE INDEX idx_services_active ON services(is_active);
CREATE INDEX idx_services_order ON services(display_order);
CREATE INDEX idx_reviews_approved ON reviews(is_approved);
CREATE INDEX idx_reviews_created ON reviews(created_at DESC);
CREATE INDEX idx_bookings_date ON bookings(booking_date);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_gallery_featured ON gallery(is_featured);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS)
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE working_hours ENABLE ROW LEVEL SECURITY;

-- Public read access for services, reviews, gallery, staff, working_hours
CREATE POLICY "Public read access for services" ON services FOR SELECT TO anon USING (is_active = true);
CREATE POLICY "Public read access for approved reviews" ON reviews FOR SELECT TO anon USING (is_approved = true);
CREATE POLICY "Public read access for gallery" ON gallery FOR SELECT TO anon USING (true);
CREATE POLICY "Public read access for staff" ON staff FOR SELECT TO anon USING (is_active = true);
CREATE POLICY "Public read access for working hours" ON working_hours FOR SELECT TO anon USING (true);

-- Public can insert bookings (customer booking)
CREATE POLICY "Public can create bookings" ON bookings FOR INSERT TO anon WITH CHECK (true);

-- Public can insert reviews (pending approval)
CREATE POLICY "Public can create reviews" ON reviews FOR INSERT TO anon WITH CHECK (true);

-- Comments
COMMENT ON TABLE services IS 'Barbershop services with pricing';
COMMENT ON TABLE reviews IS 'Customer reviews and testimonials';
COMMENT ON TABLE gallery IS 'Gallery images of haircuts and barbershop';
COMMENT ON TABLE bookings IS 'Customer booking appointments';
COMMENT ON TABLE staff IS 'Barbershop staff members';
COMMENT ON TABLE working_hours IS 'Operating hours for each day of the week';
