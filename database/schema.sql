-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Countries table for FSI rankings
CREATE TABLE IF NOT EXISTS countries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  code TEXT UNIQUE NOT NULL,
  rank INTEGER NOT NULL,
  secrecy_score REAL NOT NULL,
  global_scale_weight REAL NOT NULL,
  fsi_value REAL NOT NULL,
  description TEXT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- News/Updates table
CREATE TABLE IF NOT EXISTS news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  link TEXT,
  published_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Country indicators table
CREATE TABLE IF NOT EXISTS country_indicators (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  country_id INTEGER NOT NULL,
  indicator_name TEXT NOT NULL,
  indicator_value TEXT NOT NULL,
  indicator_score REAL,
  FOREIGN KEY (country_id) REFERENCES countries (id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_countries_rank ON countries(rank);
CREATE INDEX IF NOT EXISTS idx_countries_code ON countries(code);
CREATE INDEX IF NOT EXISTS idx_news_published ON news(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Insert sample countries data
INSERT OR IGNORE INTO countries (name, code, rank, secrecy_score, global_scale_weight, fsi_value, description) VALUES
('United States', 'US', 1, 59.8, 24.5, 1464, 'The United States is the world''s largest enabler of financial secrecy.'),
('Switzerland', 'CH', 2, 76.5, 5.8, 444, 'Switzerland maintains strong banking secrecy laws.'),
('Singapore', 'SG', 3, 69.2, 5.4, 374, 'Singapore is a major financial hub in Asia.'),
('Luxembourg', 'LU', 4, 55.4, 4.2, 233, 'Luxembourg is known for its favorable tax regime.'),
('Hong Kong', 'HK', 5, 65.1, 3.8, 247, 'Hong Kong is a major international financial center.'),
('Cayman Islands', 'KY', 6, 76.8, 2.9, 223, 'The Cayman Islands is a popular offshore jurisdiction.'),
('United Kingdom', 'GB', 7, 46.2, 4.8, 222, 'The UK with its network of overseas territories and crown dependencies.'),
('United Arab Emirates', 'AE', 8, 79.5, 2.4, 191, 'UAE has emerged as a major financial center.'),
('Germany', 'DE', 9, 50.8, 3.5, 178, 'Germany is Europe''s largest economy.'),
('Netherlands', 'NL', 10, 48.3, 3.2, 155, 'The Netherlands is a major European financial hub.'),
('Japan', 'JP', 11, 54.2, 2.8, 152, 'Japan is Asia''s second-largest economy.'),
('Panama', 'PA', 12, 72.4, 1.9, 138, 'Panama is known for its offshore financial services.'),
('British Virgin Islands', 'VG', 13, 70.1, 1.8, 126, 'BVI is a popular offshore incorporation jurisdiction.'),
('Ireland', 'IE', 14, 52.9, 2.1, 111, 'Ireland has attracted many multinational corporations.'),
('France', 'FR', 15, 48.6, 2.3, 112, 'France is a major European economy.');

-- Insert sample news/updates
INSERT OR IGNORE INTO news (title, excerpt, content, link) VALUES
('Financial Secrecy Rocks Democracies', 
 'Countries supplying the most financial secrecy are shifting towards autocracy, our ranking of the world''s biggest enablers of dark and dirty money reveals...',
 'Countries supplying the most financial secrecy are shifting towards autocracy, our ranking of the world''s biggest enablers of dark and dirty money reveals. The Financial Secrecy Index 2025 shows a concerning trend where nations enabling financial opacity are increasingly undermining democratic institutions.',
 'https://taxjustice.net/press/financial-secrecy-rocks-democracies-financial-secrecy-index-finds'),

('FSI Data in Action',
 'The Financial Secrecy Index contributes to a wider understanding of the impact of financial secrecy on society, as experts around the world use it to enrich their work...',
 'The Financial Secrecy Index has become an essential tool for researchers, policymakers, and civil society organizations worldwide. From academic papers to policy recommendations, the FSI data helps illuminate the dark corners of global finance.',
 'https://taxjustice.net/?p=19509'),

('Transforming Our Flagship Indexes',
 'We''ve pivoted the Financial Secrecy Index to a new & exciting rolling-update approach. Read our blog from 2023 announcing the planned changes...',
 'In 2023, we announced a major transformation of the Financial Secrecy Index to adopt a rolling-update approach. This allows us to keep the data more current and responsive to changes in financial secrecy regulations worldwide.',
 'https://taxjustice.net/2023/06/13/transforming-our-flagship-indexes-to-be-even-more-responsive-and-timely/');

-- Insert sample country indicators
INSERT OR IGNORE INTO country_indicators (country_id, indicator_name, indicator_value, indicator_score) VALUES
(1, 'Banking Secrecy', 'Medium', 50),
(1, 'Trusts and Foundations', 'High Risk', 75),
(1, 'Public Company Ownership', 'Partial', 50),
(2, 'Banking Secrecy', 'High', 75),
(2, 'Trusts and Foundations', 'High Risk', 75),
(2, 'Public Company Ownership', 'Limited', 25),
(3, 'Banking Secrecy', 'High', 75),
(3, 'Trusts and Foundations', 'Medium', 50),
(3, 'Public Company Ownership', 'Partial', 50);
