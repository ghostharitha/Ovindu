# Medicare Frontend - Patient Portal

React-based frontend for the Medicare appointment booking system.

## Features

- Patient Registration & Login
- Doctor Search (by name or specialization)
- Appointment Booking with real-time slot validation
- Appointment History with status tracking
- Reschedule & Cancel appointments
- Responsive design for mobile and desktop

## Tech Stack

- React 18
- React Router v6
- Axios for API calls
- Vite for build tooling
- CSS3 for styling

## Setup Instructions

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open browser at `http://localhost:5173`

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Register.jsx          # Patient registration
│   │   ├── Login.jsx             # Patient login
│   │   ├── PatientDashboard.jsx  # Main dashboard
│   │   ├── AppointmentBooking.jsx # Book appointments
│   │   ├── AppointmentHistory.jsx # View/manage appointments
│   │   └── *.css                 # Component styles
│   ├── services/
│   │   └── api.js                # API service layer
│   ├── App.jsx                   # Main app component
│   └── main.jsx                  # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## API Integration

The frontend connects to the Spring Boot backend at `http://localhost:8080/api`

Endpoints used:
- `POST /auth/register` - Register new patient
- `POST /auth/login` - Patient login
- `GET /doctors/search` - Search doctors
- `POST /appointments/book` - Book appointment
- `GET /appointments/my-appointments` - Get patient appointments
- `PUT /appointments/{id}/reschedule` - Reschedule appointment
- `DELETE /appointments/{id}/cancel` - Cancel appointment

## Authentication

JWT token is stored in localStorage and automatically included in API requests via Axios interceptor.

## Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.
