-- Create database
CREATE DATABASE appointmentDB;

-- Use database
USE appointmentDB;

-- Create appointments table
CREATE TABLE appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patientName VARCHAR(100),
  doctorName VARCHAR(100),
  date VARCHAR(20),
  time VARCHAR(20)
);

-- Insert appointment (used in backend)
INSERT INTO appointments (patientName, doctorName, date, time)
VALUES ('Akshay', 'Dr. Meera (Pediatrician)', '2025-01-10', '10:30 AM');

-- View all appointments
SELECT * FROM appointments
ORDER BY date, time;

-- Delete appointment by ID
DELETE FROM appointments
WHERE id = 1;
