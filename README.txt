PROJECT TITLE

Online Doctor Appointment Booking System

PROJECT DESCRIPTION

This project is a DBMS-based web application developed to demonstrate how a relational database is used to store and manage doctor appointment information.

The system allows patients to book appointments by selecting a doctor, date, and time through a web interface. The backend is developed using Node.js with Express, and MySQL is used as the relational database to store appointment records securely and efficiently.

This project focuses on database connectivity, CRUD operations, and real-time data retrieval using a web-based frontend.

TECHNOLOGIES USED

Frontend : HTML, CSS, JavaScript
Backend : Node.js (Express)
Database : MySQL

PROJECT MODULES
1. Patient Module

Allows users to enter patient details

Patients can book appointments with doctors

2. Doctor Module

Stores doctor information such as name and specialization

Allows selection of doctors for appointments

3. Appointment Module

Stores appointment details

Links patient and doctor information

Prevents data inconsistency using structured database design
4. appointment deletion also can be possible in this project


DATABASE DESIGN
Table: appointments
Field Name	Description
id	Primary Key
patientName	Name of patient
doctorName	Name of doctor
date	Appointment date
time	Appointment time
FUNCTIONALITIES

Book doctor appointments through a web form

Store appointment details in MySQL database

View all booked appointments on the webpage

Backend-database connectivity using Node.js

Maintain data integrity using relational database concepts

HOW TO RUN THE PROJECT

Create a MySQL database named appointmentDB

Create the appointments table using the provided SQL script

Open terminal inside the backend folder

Run the command:

npm install
node server.js


Open the frontend file index.html in a browser

Access backend APIs at:

http://localhost:3000

PROJECT STRUCTURE
Online-Doctor-Appointment/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   └── index.html
├── README.md

LEARNING OUTCOMES

Understanding DBMS concepts using MySQL

Practical use of CRUD operations

Backend and database integration

REST API development using Node.js

Separation of frontend and backend architecture

CONCLUSION

This project successfully demonstrates the use of MySQL with Node.js to manage doctor appointment data using a relational database approach. It provides a simple and effective solution for booking and viewing appointments while reinforcing core DBMS and full-stack development concepts.

👨‍💻 Developed By


Akshay Rajesh
