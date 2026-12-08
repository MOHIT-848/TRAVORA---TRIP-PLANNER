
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

    FOREIGN KEY (user_id)
        REFERENCES users(id)
);

SHOW TABLES;

DESCRIBE users;

DESCRIBE trips;

SELECT * FROM users;

SELECT * FROM trips;


-- ============================================
-- 8. VIEW TRIPS WITH USER DETAILS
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
-- 9. VIEW TRIPS OF A PARTICULAR USER
-- ============================================

SELECT *
FROM trips
WHERE user_id = 1;


-- ============================================
-- 10. SEARCH TRIPS BY DESTINATION
-- ============================================

SELECT *
FROM trips
WHERE destination LIKE '%Manali%';


-- ============================================
-- 11. SEARCH TRIPS BY TITLE
-- ============================================

SELECT *
FROM trips
WHERE title LIKE '%Vacation%';


-- ============================================
-- 12. COUNT TOTAL USERS
-- ============================================

SELECT COUNT(*) AS total_users
FROM users;


-- ============================================
-- 13. COUNT TOTAL TRIPS
-- ============================================

SELECT COUNT(*) AS total_trips
FROM trips;


-- ============================================
-- 14. COUNT TRIPS PER USER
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
-- 15. TOTAL BUDGET OF ALL TRIPS
-- ============================================

SELECT SUM(budget) AS total_budget
FROM trips;


-- ============================================
-- 16. TOTAL BUDGET OF A PARTICULAR USER
-- ============================================

SELECT SUM(budget) AS user_total_budget
FROM trips
WHERE user_id = 1;


-- ============================================
-- 17. AVERAGE TRIP BUDGET
-- ============================================

SELECT AVG(budget) AS average_budget
FROM trips;


-- ============================================
-- 18. TRIPS SORTED BY BUDGET
-- HIGHEST FIRST
-- ============================================

SELECT *
FROM trips
ORDER BY budget DESC;


-- ============================================
-- 19. UPCOMING TRIPS
-- ============================================

SELECT *
FROM trips
WHERE start_date >= CURDATE()
ORDER BY start_date ASC;


-- ============================================
-- 20. PAST TRIPS
-- ============================================

SELECT *
FROM trips
WHERE end_date < CURDATE()
ORDER BY end_date DESC;


-- ============================================
-- 21. UPDATE TRIP DESTINATION
-- ============================================

UPDATE trips
SET destination = 'Shimla'
WHERE id = 1;


-- ============================================
-- 22. UPDATE TRIP BUDGET
-- ============================================

UPDATE trips
SET budget = 25000
WHERE id = 1;


-- ============================================
-- 23. UPDATE TRIP NOTES
-- ============================================

UPDATE trips
SET notes = 'Family vacation planned'
WHERE id = 1;


-- ============================================
-- 24. UPDATE TRIP TITLE
-- ============================================

UPDATE trips
SET title = 'Summer Vacation'
WHERE id = 1;


-- ============================================
-- 25. DELETE A PARTICULAR TRIP
-- ============================================

DELETE FROM trips
WHERE id = 1;


-- ============================================
-- 26. VERIFY USER-TRIP RELATIONSHIP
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


-- ============================================
-- 27. CHECK DATABASE
-- ============================================

SELECT DATABASE();