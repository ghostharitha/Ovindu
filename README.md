# Medicare Appointment System - Backend

A Spring Boot backend application for managing patient appointments with doctors.

## Features

- Patient Registration & Login with JWT authentication
- Doctor Search by name or specialization
- Appointment Booking with double-booking prevention
- Appointment Rescheduling
- Appointment Cancellation
- Email notifications for all appointment actions

## Tech Stack

- Java 21
- Spring Boot 3.2.0
- Spring Security with JWT
- Spring Data JPA
- MySQL Database
- JavaMailSender for email notifications
- Lombok

## Prerequisites

- Java 21
- Maven
- MySQL Server

## Setup Instructions

1. Create MySQL database:
```sql
CREATE DATABASE medicare_db;
```

2. Update `application.properties` with your database credentials:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

3. Configure email settings in `application.properties`:
```properties
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
```

4. Build and run:
```bash
mvn clean install
mvn spring-boot:run
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new patient
- `POST /api/auth/login` - Patient login

### Doctors
- `GET /api/doctors/search?specialization={spec}` - Search doctors by specialization
- `GET /api/doctors/search?name={name}` - Search doctors by name
- `GET /api/doctors/{id}` - Get doctor details

### Appointments (Requires Authentication)
- `POST /api/appointments/book` - Book new appointment
- `PUT /api/appointments/{id}/reschedule?newDateTime={datetime}` - Reschedule appointment
- `DELETE /api/appointments/{id}/cancel` - Cancel appointment
- `GET /api/appointments/my-appointments` - Get patient's appointments

## Request Examples

### Register Patient
```json
POST /api/auth/register
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phoneNumber": "1234567890",
  "address": "123 Main St",
  "dateOfBirth": "1990-01-01T00:00:00"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Book Appointment
```json
POST /api/appointments/book
Authorization: Bearer {token}
{
  "doctorId": 1,
  "appointmentDateTime": "2026-04-10T10:00:00",
  "symptoms": "Fever and headache"
}
```

## Security

- JWT-based authentication
- Password encryption using BCrypt
- Stateless session management
- Protected endpoints require valid JWT token

## Database Schema

The application automatically creates the following tables:
- `patients` - Patient information
- `doctors` - Doctor information
- `appointments` - Appointment bookings with unique constraint on doctor_id and appointment_date_time

## Notes

- Appointments cannot be double-booked (enforced at database and application level)
- Email notifications are sent for booking, rescheduling, and cancellation
- Only patients can manage their own appointments
- Cancelled appointments free up the time slot for other patients
