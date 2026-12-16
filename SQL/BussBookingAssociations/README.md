# Bus Booking System API

A RESTful bus booking backend built using Node.js, Express.js, Sequelize ORM and MySQL.

## Features

- User creation
- Bus registration
- Seat booking
- One-to-many Sequelize associations
- Foreign key constraints
- Fetch bookings with associated user and bus details
- Duplicate seat booking prevention
- Transaction-based booking management
- Input validation
- Centralized error handling

## Technologies Used

- JavaScript
- Node.js
- Express.js
- Sequelize ORM
- MySQL
- Postman

## Database Relationships

- User has many Bookings.
- Booking belongs to User.
- Bus has many Bookings.
- Booking belongs to Bus.

The Bookings table contains userId and busId as foreign keys.

## Installation

1. Clone the repository.
2. Run `npm install`.
3. Create a MySQL database named `bus_booking_db`.
4. Copy `.env.example` to `.env`.
5. Configure your MySQL credentials.
6. Run `npm run dev`.

The server runs on http://localhost:3000 by default.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /users | Create a user |
| POST | /buses | Create a bus |
| POST | /bookings | Create a booking |
| GET | /users/:id/bookings | Fetch user bookings with bus details |
| GET | /buses/:id/bookings | Fetch bus bookings with user details |

## Error Handling

The API handles invalid input, duplicate records, missing users or buses, unavailable seats and internal server errors.

Database transactions and row-level locking help maintain consistent booking records and seat availability.

## Project Scope

This project demonstrates relational database management, Sequelize associations and REST API development. It models bookings for a single service per bus and does not yet include authentication, trip schedules, payments or cancellations.