-- Seed Data for Smart City Catalog

-- Insert Users
INSERT INTO users (email, password, name, created_at) VALUES
('admin@smartcity.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeqY5Q9k5qY5Q9k5q', 'Admin User', datetime('now')),
('john@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeqY5Q9k5qY5Q9k5q', 'John Doe', datetime('now')),
('jane@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeqY5Q9k5qY5Q9k5q', 'Jane Smith', datetime('now'));

-- Password for all users: "password123"

-- Insert Items (Traffic)
INSERT INTO items (title, category, year, description, rating, tags, is_public, author_id, created_at) VALUES
('Smart Traffic Lights', 'traffic', 2024, 'AI-powered traffic light system that adapts to real-time traffic flow, reducing congestion by 40%.', 5, '["AI", "IoT", "Traffic Management"]', true, 1, datetime('now')),
('Intelligent Parking System', 'traffic', 2023, 'Real-time parking availability monitoring with mobile app integration. Reduces search time by 60%.', 4, '["IoT", "Parking", "Mobile App"]', true, 1, datetime('now')),
('Traffic Flow Prediction', 'traffic', 2024, 'Machine learning system predicting traffic patterns with 85% accuracy for better route planning.', 5, '["AI", "ML", "Analytics"]', true, 2, datetime('now'));

-- Insert Items (Energy)
INSERT INTO items (title, category, year, description, rating, tags, is_public, author_id, created_at) VALUES
('Solar Panel Network', 'energy', 2023, 'City-wide solar panel installation generating 30% of total energy needs from renewable sources.', 5, '["Solar", "Renewable", "Sustainability"]', true, 1, datetime('now')),
('Smart Grid Management', 'energy', 2024, 'Intelligent energy distribution system optimizing power usage and reducing waste by 25%.', 4, '["Grid", "IoT", "Efficiency"]', true, 2, datetime('now')),
('Energy Consumption Monitor', 'energy', 2023, 'Real-time energy usage tracking for buildings with automated optimization suggestions.', 4, '["Monitoring", "Analytics", "IoT"]', true, 3, datetime('now'));

-- Insert Items (IoT)
INSERT INTO items (title, category, year, description, rating, tags, is_public, author_id, created_at) VALUES
('Environmental Sensors Network', 'iot', 2024, 'Citywide network of 500+ sensors monitoring air quality, temperature, humidity, and noise levels.', 5, '["Sensors", "Environment", "Monitoring"]', true, 1, datetime('now')),
('Smart Streetlights', 'iot', 2023, 'LED streetlights with motion sensors, reducing energy consumption by 70% during low traffic hours.', 4, '["LED", "Sensors", "Energy Saving"]', true, 2, datetime('now')),
('Connected Waste Bins', 'iot', 2024, 'IoT-enabled waste bins signaling when full, optimizing collection routes and reducing costs by 30%.', 4, '["Waste", "Optimization", "IoT"]', true, 1, datetime('now'));

-- Insert Items (Ecology)
INSERT INTO items (title, category, year, description, rating, tags, is_public, author_id, created_at) VALUES
('Air Quality Monitoring', 'ecology', 2024, 'Real-time air quality index tracking with public alerts and pollution source identification.', 5, '["Air Quality", "Environment", "Health"]', true, 3, datetime('now')),
('Urban Green Spaces', 'ecology', 2023, 'Initiative to increase green spaces by 40%, improving air quality and citizen wellbeing.', 5, '["Green Spaces", "Parks", "Sustainability"]', true, 1, datetime('now')),
('Water Quality System', 'ecology', 2024, 'Automated water quality testing system ensuring safe drinking water across the city.', 5, '["Water", "Safety", "Monitoring"]', true, 2, datetime('now'));

-- Insert Items (Transport)
INSERT INTO items (title, category, year, description, rating, tags, is_public, author_id, created_at) VALUES
('Electric Bus Fleet', 'transport', 2023, 'Fleet of 100 electric buses reducing carbon emissions by 60% compared to diesel buses.', 5, '["Electric", "Public Transport", "Sustainability"]', true, 1, datetime('now')),
('Bike Sharing Program', 'transport', 2024, 'City-wide bike sharing with 1000+ bikes and 200 stations, promoting eco-friendly transportation.', 4, '["Bikes", "Sharing", "Eco-friendly"]', true, 2, datetime('now')),
('Metro Expansion Project', 'transport', 2024, 'New metro lines connecting suburbs to city center, expected to reduce car traffic by 35%.', 5, '["Metro", "Public Transport", "Infrastructure"]', true, 1, datetime('now'));

-- Insert Items (Safety)
INSERT INTO items (title, category, year, description, rating, tags, is_public, author_id, created_at) VALUES
('Smart CCTV Network', 'safety', 2023, 'AI-powered surveillance system with facial recognition and anomaly detection capabilities.', 4, '["CCTV", "AI", "Security"]', true, 3, datetime('now')),
('Emergency Alert System', 'safety', 2024, 'City-wide alert system for emergencies with multi-channel notifications (SMS, app, sirens).', 5, '["Emergency", "Alerts", "Safety"]', true, 1, datetime('now')),
('Fire Detection IoT', 'safety', 2024, 'Network of fire sensors providing early detection and automatic emergency service notification.', 5, '["Fire Safety", "IoT", "Emergency"]', true, 2, datetime('now'));

-- Insert Items (Health)
INSERT INTO items (title, category, year, description, rating, tags, is_public, author_id, created_at) VALUES
('Telemedicine Platform', 'health', 2024, 'Online healthcare platform connecting citizens with doctors, reducing hospital visits by 40%.', 5, '["Telemedicine", "Digital Health", "Accessibility"]', true, 1, datetime('now')),
('Health Data Analytics', 'health', 2023, 'Big data platform analyzing health trends and predicting disease outbreaks.', 4, '["Analytics", "Big Data", "Prevention"]', true, 3, datetime('now'));

-- Insert Items (Education)
INSERT INTO items (title, category, year, description, rating, tags, is_public, author_id, created_at) VALUES
('Smart Classroom Tech', 'education', 2024, 'Interactive digital whiteboards and tablets in all schools, improving learning outcomes by 30%.', 5, '["EdTech", "Digital Learning", "Innovation"]', true, 2, datetime('now')),
('Online Learning Portal', 'education', 2023, 'Free online courses for citizens covering technology, languages, and professional skills.', 4, '["E-learning", "Accessibility", "Skills"]', true, 1, datetime('now'));

-- Insert Items (Housing)
INSERT INTO items (title, category, year, description, rating, tags, is_public, author_id, created_at) VALUES
('Smart Home Integration', 'housing', 2024, 'IoT platform for home automation including lighting, heating, and security systems.', 4, '["Smart Home", "IoT", "Automation"]', true, 1, datetime('now')),
('Affordable Housing Initiative', 'housing', 2023, 'Program to build 5000 affordable smart homes with energy-efficient technology.', 5, '["Affordable Housing", "Sustainability", "Social"]', true, 3, datetime('now'));

-- Insert Items (Future)
INSERT INTO items (title, category, year, description, rating, tags, is_public, author_id, created_at) VALUES
('Autonomous Vehicle Pilot', 'future', 2025, 'Testing autonomous electric shuttles on designated routes, preparing for full deployment by 2027.', 5, '["Autonomous", "AI", "Transportation"]', true, 1, datetime('now')),
('5G City Network', 'future', 2024, '100% 5G coverage enabling ultra-fast connectivity for IoT devices and citizens.', 5, '["5G", "Connectivity", "Infrastructure"]', true, 2, datetime('now')),
('AI City Management', 'future', 2025, 'Central AI system coordinating traffic, energy, waste, and emergency services in real-time.', 5, '["AI", "Automation", "Smart City"]', true, 1, datetime('now'));
