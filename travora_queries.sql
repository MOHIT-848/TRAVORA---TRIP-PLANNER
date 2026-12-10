
CREATE DATABASE IF NOT EXISTS travora;

USE travora;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS trips (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    destination VARCHAR(255) NOT NULL,
    start_date DATE,
    end_date DATE,
    budget DECIMAL(12,2) DEFAULT 0,
    notes VARCHAR(3000),
    user_id BIGINT NOT NULL,

    CONSTRAINT fk_trips_users
        FOREIGN KEY (user_id)
        REFERENCES users(id)
);

-- =====================================================
--  NEW: VALIDATION CONSTRAINTS
-- =====================================================

-- Prevent negative trip budgets
ALTER TABLE trips
ADD CONSTRAINT chk_trip_budget
CHECK (budget >= 0);

-- Ensure end date is not before start date
ALTER TABLE trips
ADD CONSTRAINT chk_trip_dates
CHECK (
    start_date IS NULL
    OR end_date IS NULL
    OR end_date >= start_date
);

-- =====================================================
--  NEW: INDEXES FOR FASTER SEARCHING
-- =====================================================

CREATE INDEX idx_trips_user_id
ON trips(user_id);

CREATE INDEX idx_trips_destination
ON trips(destination);

CREATE INDEX idx_trips_start_date
ON trips(start_date);

-- =====================================================
--  VIEW DATABASE STRUCTURE
-- =====================================================

SHOW DATABASES;

SELECT DATABASE();

SHOW TABLES;

DESCRIBE users;

DESCRIBE trips;


-- =====================================================
--  VIEW ALL USERS AND TRIPS
-- =====================================================

SELECT * FROM users;

SELECT * FROM trips;


-- ============================================
--  VIEW TRIPS WITH USER DETAILS
-- ============================================

SELECT
    t.id AS trip_id,
    t.title,
    t.destination,
    t.start_date,
    t.end_date,
    t.budget,
    t.notes,
    u.id AS user_id,
    u.name AS user_name,
    u.email
FROM trips t
JOIN users u ON t.user_id = u.id;


-- ============================================
--  VIEW TRIPS OF A PARTICULAR USER
-- ============================================

SELECT *
FROM trips
WHERE user_id = 1;


-- ============================================
--  SEARCH TRIPS BY DESTINATION
-- ============================================

SELECT *
FROM trips
WHERE destination LIKE '%Manali%';


-- ============================================
--  SEARCH TRIPS BY TITLE
-- ============================================

SELECT *
FROM trips
WHERE title LIKE '%Vacation%';


-- ============================================
--  COUNT TOTAL USERS
-- ============================================

SELECT COUNT(*) AS total_users
FROM users;


-- ============================================
--  COUNT TOTAL TRIPS
-- ============================================

SELECT COUNT(*) AS total_trips
FROM trips;


-- ============================================
--  COUNT TRIPS PER USER
-- ============================================

SELECT
    u.id,
    u.name,
    u.email,
    COUNT(t.id) AS total_trips
FROM users u
LEFT JOIN trips t ON u.id = t.user_id
GROUP BY u.id, u.name, u.email;


-- ============================================
--  TOTAL BUDGET OF ALL TRIPS
-- ============================================

SELECT SUM(budget) AS total_budget
FROM trips;


-- ============================================
--  TOTAL BUDGET OF A PARTICULAR USER
-- ============================================

SELECT SUM(budget) AS user_total_budget
FROM trips
WHERE user_id = 1;


-- ============================================
--  AVERAGE TRIP BUDGET
-- ============================================

SELECT AVG(budget) AS average_budget
FROM trips;


-- ============================================
--  TRIPS SORTED BY BUDGET
-- HIGHEST FIRST
-- ============================================

SELECT *
FROM trips
ORDER BY budget DESC;


-- ============================================
--  UPCOMING TRIPS
-- ============================================

SELECT *
FROM trips
WHERE start_date >= CURDATE()
ORDER BY start_date ASC;


-- ============================================
--  PAST TRIPS
-- ============================================

SELECT *
FROM trips
WHERE end_date < CURDATE()
ORDER BY end_date DESC;


-- ============================================
--  UPDATE TRIP DESTINATION
-- ============================================

UPDATE trips
SET destination = 'Shimla'
WHERE id = 1;


-- ============================================
--  UPDATE TRIP BUDGET
-- ============================================

UPDATE trips
SET budget = 25000
WHERE id = 1;


-- ============================================
--  UPDATE TRIP NOTES
-- ============================================

UPDATE trips
SET notes = 'Family vacation planned'
WHERE id = 1;


-- ============================================
--  UPDATE TRIP TITLE
-- ============================================

UPDATE trips
SET title = 'Summer Vacation'
WHERE id = 1;


-- ============================================
--  DELETE A PARTICULAR TRIP
-- ============================================

DELETE FROM trips
WHERE id = 1;


-- ============================================
--  VERIFY USER-TRIP RELATIONSHIP
-- ============================================

SELECT
    t.id AS trip_id,
    t.title,
    t.destination,
    t.user_id,
    u.name AS user_name
FROM trips t
INNER JOIN users u
ON t.user_id = u.id;

-- =====================================================
--  NEW: CHECK TABLE CREATION DETAILS
-- =====================================================

SHOW CREATE TABLE users;

SHOW CREATE TABLE trips;


-- =====================================================
--  NEW: CHECK INDEXES
-- =====================================================

SHOW INDEX FROM users;

SHOW INDEX FROM trips;

-- =====================================================
--  FINAL DATABASE VERIFICATION
-- =====================================================

SELECT DATABASE();

SHOW TABLES;

SELECT COUNT(*) AS total_users FROM users;

SELECT COUNT(*) AS total_trips FROM trips;
