
-- =====================================================
-- TRAVORA - SAMPLE DATA
-- 25 sample users and 30 sample trips
-- Run travora_queries.sql BEFORE running this file.
-- =====================================================

USE travora;

-- -----------------------------------------------------
-- 1. INSERT 25 SAMPLE USERS
-- -----------------------------------------------------

INSERT INTO users (name, email, password_hash)
VALUES
('Aarav Sharma', 'aarav@example.com', 'sample_hash_1'),
('Simran Kaur', 'simran@example.com', 'sample_hash_2'),
('Rahul Verma', 'rahul@example.com', 'sample_hash_3'),
('Priya Mehta', 'priya@example.com', 'sample_hash_4'),
('Arjun Singh', 'arjun@example.com', 'sample_hash_5'),
('Ananya Gupta', 'ananya@example.com', 'sample_hash_6'),
('Kabir Malhotra', 'kabir@example.com', 'sample_hash_7'),
('Isha Kapoor', 'isha@example.com', 'sample_hash_8'),
('Rohan Patel', 'rohan@example.com', 'sample_hash_9'),
('Mehak Gill', 'mehak@example.com', 'sample_hash_10'),
('Aditya Joshi', 'aditya@example.com', 'sample_hash_11'),
('Sana Khan', 'sana@example.com', 'sample_hash_12'),
('Vivaan Rao', 'vivaan@example.com', 'sample_hash_13'),
('Aditi Saini', 'aditi@example.com', 'sample_hash_14'),
('Karan Bhatia', 'karan@example.com', 'sample_hash_15'),
('Neha Sharma', 'neha@example.com', 'sample_hash_16'),
('Yash Thakur', 'yash@example.com', 'sample_hash_17'),
('Tanya Arora', 'tanya@example.com', 'sample_hash_18'),
('Manav Khanna', 'manav@example.com', 'sample_hash_19'),
('Riya Das', 'riya@example.com', 'sample_hash_20'),
('Dev Patel', 'dev@example.com', 'sample_hash_21'),
('Navya Reddy', 'navya@example.com', 'sample_hash_22'),
('Ishaan Roy', 'ishaan@example.com', 'sample_hash_23'),
('Pihu Chawla', 'pihu@example.com', 'sample_hash_24'),
('Sahil Kumar', 'sahil@example.com', 'sample_hash_25');

-- -----------------------------------------------------
-- 2. INSERT 30 SAMPLE TRIPS
-- Each trip is linked to its user using their email.
-- -----------------------------------------------------

INSERT INTO trips
(title, destination, start_date, end_date, budget, notes, user_id)

SELECT
    s.title,
    s.destination,
    s.start_date,
    s.end_date,
    s.budget,
    s.notes,
    u.id
FROM (
    SELECT 'aarav@example.com' AS email, 'Summer in Manali' AS title, 'Manali' AS destination,
           '2027-05-10' AS start_date, '2027-05-15' AS end_date, 25000.00 AS budget,
           'Summer vacation with friends' AS notes
    UNION ALL
    SELECT 'simran@example.com', 'Shimla Family Trip', 'Shimla', '2027-06-05', '2027-06-09', 30000.00,
           'Family holiday and sightseeing'
    UNION ALL
    SELECT 'rahul@example.com', 'Jaipur Weekend', 'Jaipur', '2027-07-15', '2027-07-18', 18000.00,
           'Explore forts and local markets'
    UNION ALL
    SELECT 'priya@example.com', 'Goa Beach Holiday', 'Goa', '2027-04-10', '2027-04-16', 35000.00,
           'Beach vacation and relaxation'
    UNION ALL
    SELECT 'arjun@example.com', 'Rishikesh Adventure', 'Rishikesh', '2027-05-20', '2027-05-23', 12000.00,
           'River rafting and camping'
    UNION ALL
    SELECT 'ananya@example.com', 'Kerala Escape', 'Munnar', '2027-08-02', '2027-08-08', 40000.00,
           'Tea gardens and nature exploration'
    UNION ALL
    SELECT 'kabir@example.com', 'Delhi City Tour', 'New Delhi', '2027-03-12', '2027-03-15', 15000.00,
           'Museums and historical places'
    UNION ALL
    SELECT 'isha@example.com', 'Udaipur Getaway', 'Udaipur', '2027-09-10', '2027-09-14', 22000.00,
           'Lakes and palace visits'
    UNION ALL
    SELECT 'rohan@example.com', 'Ladakh Road Trip', 'Leh', '2027-06-15', '2027-06-24', 55000.00,
           'Mountain road trip'
    UNION ALL
    SELECT 'mehak@example.com', 'Amritsar Heritage Trip', 'Amritsar', '2027-02-10', '2027-02-12', 9000.00,
           'Visit Golden Temple and local food places'
    UNION ALL
    SELECT 'aditya@example.com', 'Mumbai Exploration', 'Mumbai', '2027-04-05', '2027-04-09', 28000.00,
           'Explore the city and coastline'
    UNION ALL
    SELECT 'sana@example.com', 'Agra Historical Tour', 'Agra', '2027-03-20', '2027-03-22', 11000.00,
           'Visit the Taj Mahal and Agra Fort'
    UNION ALL
    SELECT 'vivaan@example.com', 'Darjeeling Holiday', 'Darjeeling', '2027-10-01', '2027-10-06', 27000.00,
           'Tea gardens and mountain views'
    UNION ALL
    SELECT 'aditi@example.com', 'Ooty Vacation', 'Ooty', '2027-05-01', '2027-05-05', 24000.00,
           'Relaxing hill station trip'
    UNION ALL
    SELECT 'karan@example.com', 'Varanasi Experience', 'Varanasi', '2027-11-10', '2027-11-13', 13000.00,
           'Explore ghats and temples'
    UNION ALL
    SELECT 'neha@example.com', 'Coorg Nature Trip', 'Coorg', '2027-07-01', '2027-07-05', 26000.00,
           'Coffee plantations and waterfalls'
    UNION ALL
    SELECT 'yash@example.com', 'Srinagar Holiday', 'Srinagar', '2027-06-01', '2027-06-06', 38000.00,
           'Dal Lake and garden visits'
    UNION ALL
    SELECT 'tanya@example.com', 'Pondicherry Escape', 'Pondicherry', '2027-08-15', '2027-08-19', 20000.00,
           'French Quarter and beaches'
    UNION ALL
    SELECT 'manav@example.com', 'Kashmir Adventure', 'Gulmarg', '2027-12-05', '2027-12-10', 42000.00,
           'Snow and mountain activities'
    UNION ALL
    SELECT 'riya@example.com', 'Kolkata City Break', 'Kolkata', '2027-09-01', '2027-09-04', 16000.00,
           'Food, culture and sightseeing'
    UNION ALL
    SELECT 'dev@example.com', 'Hampi Heritage Tour', 'Hampi', '2027-04-20', '2027-04-23', 14000.00,
           'Explore historical ruins'
    UNION ALL
    SELECT 'navya@example.com', 'Andaman Holiday', 'Andaman Islands', '2027-10-10', '2027-10-16', 60000.00,
           'Island holiday and water activities'
    UNION ALL
    SELECT 'ishaan@example.com', 'Mussoorie Weekend', 'Mussoorie', '2027-05-25', '2027-05-28', 17000.00,
           'Weekend in the hills'
    UNION ALL
    SELECT 'pihu@example.com', 'Jaisalmer Desert Trip', 'Jaisalmer', '2027-11-15', '2027-11-19', 23000.00,
           'Desert safari and cultural experience'
    UNION ALL
    SELECT 'sahil@example.com', 'Chandigarh City Tour', 'Chandigarh', '2027-03-05', '2027-03-07', 10000.00,
           'Gardens, museums and local attractions'
    UNION ALL
    SELECT 'aarav@example.com', 'Rishikesh Weekend', 'Rishikesh', '2027-09-18', '2027-09-20', 8000.00,
           'Short weekend adventure'
    UNION ALL
    SELECT 'simran@example.com', 'Amritsar Food Tour', 'Amritsar', '2027-10-20', '2027-10-22', 7000.00,
           'Food and heritage exploration'
    UNION ALL
    SELECT 'priya@example.com', 'Bengaluru Workcation', 'Bengaluru', '2027-12-01', '2027-12-05', 32000.00,
           'City break and cafes'
    UNION ALL
    SELECT 'kabir@example.com', 'Nainital Holiday', 'Nainital', '2027-08-20', '2027-08-24', 21000.00,
           'Lake views and sightseeing'
    UNION ALL
    SELECT 'mehak@example.com', 'Dharamshala Retreat', 'Dharamshala', '2027-09-05', '2027-09-09', 19000.00,
           'Mountain views and peaceful stay'
) AS s
INNER JOIN users u ON u.email = s.email;

-- -----------------------------------------------------
-- 3. VERIFY SAMPLE DATA
-- -----------------------------------------------------

SELECT COUNT(*) AS total_sample_users FROM users;

SELECT COUNT(*) AS total_sample_trips FROM trips;

SELECT
    u.name,
    u.email,
    t.title,
    t.destination,
    t.start_date,
    t.end_date,
    t.budget
FROM users u
INNER JOIN trips t ON u.id = t.user_id
ORDER BY u.name;

-- Check users who have no trips
SELECT u.id, u.name, u.email
FROM users u
LEFT JOIN trips t ON u.id = t.user_id
WHERE t.id IS NULL;
