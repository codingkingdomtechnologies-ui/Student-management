CREATE DATABASE IF NOT EXISTS coding_kingdom_auth
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE coding_kingdom_auth;

CREATE TABLE IF NOT EXISTS countries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    iso2 CHAR(2) NOT NULL UNIQUE,
    UNIQUE KEY uq_country_name (name)
);

CREATE TABLE IF NOT EXISTS states (
    id INT AUTO_INCREMENT PRIMARY KEY,
    country_id INT NOT NULL,
    name VARCHAR(120) NOT NULL,
    CONSTRAINT fk_states_country FOREIGN KEY (country_id)
      REFERENCES countries(id) ON DELETE CASCADE,
    UNIQUE KEY uq_state_country_name (country_id, name)
);

CREATE TABLE IF NOT EXISTS cities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    state_id INT NOT NULL,
    name VARCHAR(120) NOT NULL,
    CONSTRAINT fk_cities_state FOREIGN KEY (state_id)
      REFERENCES states(id) ON DELETE CASCADE,
    UNIQUE KEY uq_city_state_name (state_id, name)
);

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    country_id INT NOT NULL,
    state_id INT NOT NULL,
    city_id INT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_users_country FOREIGN KEY (country_id)
      REFERENCES countries(id),
    CONSTRAINT fk_users_state FOREIGN KEY (state_id)
      REFERENCES states(id),
    CONSTRAINT fk_users_city FOREIGN KEY (city_id)
      REFERENCES cities(id)
);

INSERT IGNORE INTO countries (name, iso2) VALUES
('India', 'IN'),
('United States', 'US');

INSERT IGNORE INTO states (country_id, name)
SELECT c.id, seed.name FROM countries c
JOIN (
  SELECT 'IN' AS iso2, 'Uttar Pradesh' AS name UNION ALL
  SELECT 'IN', 'Delhi' UNION ALL
  SELECT 'IN', 'Maharashtra' UNION ALL
  SELECT 'US', 'California' UNION ALL
  SELECT 'US', 'New York'
) seed ON seed.iso2 = c.iso2;

INSERT IGNORE INTO cities (state_id, name)
SELECT s.id, seed.name FROM states s
JOIN countries c ON c.id = s.country_id
JOIN (
  SELECT 'IN' AS iso2, 'Uttar Pradesh' AS state_name, 'Agra' AS city_name UNION ALL
  SELECT 'IN', 'Uttar Pradesh', 'Lucknow' UNION ALL
  SELECT 'IN', 'Delhi', 'New Delhi' UNION ALL
  SELECT 'IN', 'Maharashtra', 'Mumbai' UNION ALL
  SELECT 'US', 'California', 'Los Angeles' UNION ALL
  SELECT 'US', 'California', 'San Francisco' UNION ALL
  SELECT 'US', 'New York', 'New York City'
) seed ON seed.iso2 = c.iso2 AND seed.state_name = s.name;
