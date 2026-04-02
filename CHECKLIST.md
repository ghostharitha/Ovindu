# Medicare System - Connection Checklist

Use this checklist to ensure backend and frontend are properly connected.

## Pre-Flight Checks

### System Requirements
- [ ] Java 21 installed and in PATH
- [ ] Maven installed and in PATH
- [ ] Node.js (v16+) installed and in PATH
- [ ] MySQL Server installed and running
- [ ] Git installed (optional)

### Database Setup
- [ ] MySQL server is running
- [ ] Database `medicare_db` created
- [ ] MySQL credentials updated in `application.properties`
- [ ] Can connect to MySQL using credentials

### Backend Configuration
- [ ] `application.properties` updated with correct database credentials
- [ ] JWT secret is at least 32 characters long
- [ ] Email settings configured (optional for testing)
- [ ] Port 8080 is available

### Frontend Configuration
- [ ] Node modules can be installed
- [ ] Port 5173 is available
- [ ] API_BASE_URL points to `http://localhost:8080/api`

## Backend Startup Checklist

### Build Phase
- [ ] Run `mvn clean install`
- [ ] Build completes without errors
- [ ] JAR file created in target directory

### Startup Phase
- [ ] Run `mvn spring-boot:run`
- [ ] See "Started MedicareApplication" message
- [ ] No error messages in console
- [ ] Application runs on port 8080

### Backend Verification
- [ ] Open http://localhost:8080/api/doctors/search in browser
- [ ] See JSON response with 5 doctors
- [ ] No CORS errors in browser console
- [ ] Database tables created automatically

### Database Verification
```sql
USE medicare_db;
SHOW TABLES;
-- Should see: patients, doctors, appointments
SELECT * FROM doctors;
-- Should see 5 doctors
```

## Frontend Startup Checklist

### Installation Phase
- [ ] Navigate to `frontend` directory
- [ ] Run `npm install`
- [ ] All dependencies installed successfully
- [ ] No error messages

### Startup Phase
- [ ] Run `npm run dev`
- [ ] See "Local: http://localhost:5173" message
- [ ] No compilation errors
- [ ] Browser opens automatically or manually open URL

### Frontend Verification
- [ ] Login page loads at http://localhost:5173
- [ ] No console errors in browser
- [ ] Page styling loads correctly
- [ ] MediCare logo visible

## Connection Testing

### Test 1: Registration
- [ ] Go to http://localhost:5173/register
- [ ] Fill in registration form
- [ ] Click "Register Now"
- [ ] No errors in browser console
- [ ] No errors in backend console
- [ ] Redirected to dashboard
- [ ] Token stored in localStorage

**Check Backend Console:**
```
Should see SQL INSERT into patients table
```

**Check Browser Console:**
```javascript
localStorage.getItem('token') // Should return JWT token
localStorage.getItem('email') // Should return your email
```

### Test 2: Login
- [ ] Logout and go to http://localhost:5173/login
- [ ] Enter registered email and password
- [ ] Click "Sign In"
- [ ] No errors in console
- [ ] Redirected to dashboard
- [ ] Welcome message shows your name

### Test 3: Doctor Search
- [ ] Click "Book Appointment" in sidebar
- [ ] See search section
- [ ] Select "By Specialization"
- [ ] Type "Cardiologist"
- [ ] Click "Search"
- [ ] See Dr. Sarah Johnson in results
- [ ] No errors in console

**Check Backend Console:**
```
Should see SQL SELECT query for doctors
```

### Test 4: Book Appointment
- [ ] Click on a doctor card
- [ ] Card shows "Selected" badge
- [ ] Booking form appears below
- [ ] Select future date and time
- [ ] Enter symptoms (optional)
- [ ] Click "Confirm Booking"
- [ ] See success message
- [ ] Email sent (if configured)

**Check Backend Console:**
```
Should see:
- SQL SELECT to check slot availability
- SQL INSERT into appointments table
- Email sending log (if configured)
```

**Check Database:**
```sql
SELECT * FROM appointments;
-- Should see your appointment
```

### Test 5: View Appointments
- [ ] Click "My Appointments" in sidebar
- [ ] See your booked appointment
- [ ] Appointment shows correct doctor
- [ ] Date/time displayed correctly
- [ ] Status badge shows "CONFIRMED"
- [ ] Reschedule and Cancel buttons visible

### Test 6: Reschedule Appointment
- [ ] Click "Reschedule" button
- [ ] Modal opens
- [ ] Select new date/time
- [ ] Click "Confirm Reschedule"
- [ ] Success message appears
- [ ] Status changes to "RESCHEDULED"
- [ ] Email sent (if configured)

**Check Database:**
```sql
SELECT * FROM appointments;
-- Status should be 'RESCHEDULED'
-- appointmentDateTime should be updated
```

### Test 7: Cancel Appointment
- [ ] Click "Cancel" button
- [ ] Confirmation dialog appears
- [ ] Click "OK"
- [ ] Success message appears
- [ ] Status changes to "CANCELLED"
- [ ] Reschedule/Cancel buttons hidden
- [ ] Email sent (if configured)

**Check Database:**
```sql
SELECT * FROM appointments;
-- Status should be 'CANCELLED'
```

### Test 8: Double Booking Prevention
- [ ] Book an appointment for specific date/time
- [ ] Try to book same doctor at same time
- [ ] Should see error: "This slot is already booked"
- [ ] Appointment not created

## API Testing (Optional)

### Using curl or Postman:

**1. Register:**
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "phoneNumber": "1234567890"
  }'
```

**2. Login:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }'
```

**3. Search Doctors:**
```bash
curl http://localhost:8080/api/doctors/search?specialization=Cardiologist
```

**4. Book Appointment (replace TOKEN):**
```bash
curl -X POST http://localhost:8080/api/appointments/book \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "doctorId": 1,
    "appointmentDateTime": "2026-04-10T10:00:00",
    "symptoms": "Test symptoms"
  }'
```

## Troubleshooting Checklist

### If Backend Won't Start:
- [ ] Check MySQL is running
- [ ] Verify database credentials
- [ ] Check port 8080 is free
- [ ] Review error messages in console
- [ ] Check Java version is 21

### If Frontend Won't Start:
- [ ] Delete node_modules and reinstall
- [ ] Check port 5173 is free
- [ ] Clear npm cache
- [ ] Check Node.js version

### If Connection Fails:
- [ ] Backend is running on port 8080
- [ ] Frontend is running on port 5173
- [ ] CORS configuration is correct
- [ ] API_BASE_URL is correct in api.js
- [ ] Check browser console for errors
- [ ] Check backend console for errors

### If Authentication Fails:
- [ ] JWT secret is configured
- [ ] Token is stored in localStorage
- [ ] Token is sent in Authorization header
- [ ] Token is not expired

### If Appointments Don't Work:
- [ ] User is logged in
- [ ] Token is valid
- [ ] Date/time is in future
- [ ] Doctor exists in database
- [ ] Slot is not already booked

## Success Criteria

✅ All checks passed when:
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can register new patient
- [ ] Can login with credentials
- [ ] Can search doctors
- [ ] Can book appointment
- [ ] Can view appointments
- [ ] Can reschedule appointment
- [ ] Can cancel appointment
- [ ] Double booking is prevented
- [ ] No console errors
- [ ] Database updates correctly

## Final Verification

Run this complete flow without errors:
1. Start backend
2. Start frontend
3. Register new patient
4. Search for doctor
5. Book appointment
6. View in appointment history
7. Reschedule appointment
8. Cancel appointment

If all steps work → ✅ System is fully connected and working!

## Notes

- Email notifications are optional for testing
- Sample doctors are auto-loaded from data.sql
- JWT tokens expire after 24 hours (configurable)
- All passwords are encrypted with BCrypt
- Appointments can only be managed by the patient who booked them
