# How to Connect Backend and Frontend - Step by Step

Follow these exact steps to connect your Medicare backend and frontend.

## Step 1: Prepare Database (2 minutes)

1. Open MySQL Command Line or MySQL Workbench

2. Run this command:
```sql
CREATE DATABASE medicare_db;
```

3. Verify database created:
```sql
SHOW DATABASES;
```
You should see `medicare_db` in the list.

## Step 2: Configure Backend (1 minute)

1. Open file: `src/main/resources/application.properties`

2. Update these two lines with YOUR MySQL credentials:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD_HERE
```

3. Update JWT secret (make it at least 32 characters):
```properties
jwt.secret=my-super-secret-key-for-jwt-tokens-minimum-32-characters
```

4. Save the file

## Step 3: Start Backend (3 minutes)

### Option A: Using Command Line

1. Open terminal/command prompt in project root

2. Run:
```bash
mvn clean install
```
Wait for "BUILD SUCCESS"

3. Run:
```bash
mvn spring-boot:run
```

4. Wait for this message:
```
Started MedicareApplication in X.XXX seconds
```

### Option B: Using Windows Batch File

1. Double-click `start-backend.bat`
2. Wait for "Started MedicareApplication"

### Verify Backend is Running:

Open browser and go to:
```
http://localhost:8080/api/doctors/search
```

You should see JSON with 5 doctors. If you see this, backend is working! ✅

## Step 4: Start Frontend (2 minutes)

### Option A: Using Command Line

1. Open NEW terminal/command prompt

2. Navigate to frontend:
```bash
cd frontend
```

3. Install dependencies (first time only):
```bash
npm install
```
Wait for completion (may take 1-2 minutes)

4. Start development server:
```bash
npm run dev
```

5. You should see:
```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
```

### Option B: Using Windows Batch File

1. Navigate to frontend folder
2. Double-click `start-frontend.bat`

### Verify Frontend is Running:

Browser should auto-open, or manually go to:
```
http://localhost:5173
```

You should see the MediCare login page. If you see this, frontend is working! ✅

## Step 5: Test the Connection (5 minutes)

### Test 1: Register a Patient

1. Go to: http://localhost:5173/register

2. Fill in the form:
   - Full Name: `John Doe`
   - Email: `john@example.com`
   - Password: `password123`
   - Phone: `1234567890`
   - Address: `123 Main Street`

3. Click "Register Now"

4. **Expected Result:**
   - You should be redirected to dashboard
   - You should see "Welcome back, John Doe"
   - No errors in browser console (F12)

5. **Check Backend Console:**
   - You should see SQL INSERT statement for patient

### Test 2: Search for Doctors

1. In dashboard, click "Book Appointment" in sidebar

2. In search section:
   - Select "By Specialization"
   - Type: `Cardiologist`
   - Click "Search"

3. **Expected Result:**
   - You should see Dr. Sarah Johnson
   - Card shows: Cardiologist, 15 years experience, $150 fee

4. **Check Backend Console:**
   - You should see SQL SELECT query for doctors

### Test 3: Book an Appointment

1. Click on Dr. Sarah Johnson's card
   - Card should highlight with blue border
   - "Selected" badge appears

2. Scroll down to booking form

3. Fill in:
   - Date & Time: Select tomorrow at 10:00 AM
   - Symptoms: `Regular checkup`

4. Click "Confirm Booking"

5. **Expected Result:**
   - Green success message: "Appointment booked successfully!"
   - Form resets

6. **Check Backend Console:**
   - SQL SELECT to check slot availability
   - SQL INSERT for appointment
   - Email sending log (if email configured)

7. **Check Database:**
```sql
USE medicare_db;
SELECT * FROM appointments;
```
You should see your appointment!

### Test 4: View Appointment History

1. Click "My Appointments" in sidebar

2. **Expected Result:**
   - You should see your appointment card
   - Shows: Dr. Sarah Johnson, Cardiologist
   - Status badge: "CONFIRMED" (green)
   - Date and time displayed
   - Reschedule and Cancel buttons visible

### Test 5: Reschedule Appointment

1. Click "Reschedule" button

2. Modal opens

3. Select new date/time (tomorrow at 2:00 PM)

4. Click "Confirm Reschedule"

5. **Expected Result:**
   - Success message appears
   - Status changes to "RESCHEDULED" (yellow)
   - Date/time updated

6. **Check Database:**
```sql
SELECT * FROM appointments;
```
Status should be 'RESCHEDULED' and time updated

### Test 6: Test Double Booking Prevention

1. Click "Book Appointment"

2. Select Dr. Sarah Johnson again

3. Try to book the SAME date/time as your existing appointment

4. Click "Confirm Booking"

5. **Expected Result:**
   - Error message: "This slot is already booked. Please choose another time."
   - Appointment NOT created

This proves the double-booking prevention works! ✅

## Verification Checklist

✅ Backend running on port 8080
✅ Frontend running on port 5173
✅ Can register new patient
✅ Can login with credentials
✅ Can search doctors
✅ Can book appointment
✅ Can view appointments
✅ Can reschedule appointment
✅ Double booking prevented
✅ No console errors

## If Something Doesn't Work

### Backend Issues:

**Error: "Access denied for user"**
- Fix: Check MySQL username/password in application.properties

**Error: "Port 8080 already in use"**
- Fix: Stop other application using port 8080, or change port in application.properties

**Error: "Table doesn't exist"**
- Fix: Check spring.jpa.hibernate.ddl-auto=update in application.properties

### Frontend Issues:

**Error: "CORS policy"**
- Fix: Ensure backend is running first
- Check CorsConfig.java includes http://localhost:5173

**Error: "Network Error" or "ERR_CONNECTION_REFUSED"**
- Fix: Backend is not running, start backend first

**Error: "npm install fails"**
- Fix: Delete node_modules folder and package-lock.json, run npm install again

### Connection Issues:

**Registration works but can't book appointment:**
- Check JWT token in browser console: `localStorage.getItem('token')`
- If null, login again
- Check Authorization header is sent in API requests (F12 → Network tab)

**Can't see doctors:**
- Check data.sql file loaded
- Run: `SELECT * FROM doctors;` in MySQL
- If empty, manually insert doctors or restart backend

## Architecture Overview

```
┌─────────────────┐         HTTP/REST API        ┌──────────────────┐
│                 │◄──────────────────────────────┤                  │
│   React         │         (Port 5173)           │   Spring Boot    │
│   Frontend      │                               │   Backend        │
│                 ├──────────────────────────────►│                  │
└─────────────────┘    JSON + JWT Token          └────────┬─────────┘
                                                           │
                                                           │ JDBC
                                                           │
                                                  ┌────────▼─────────┐
                                                  │                  │
                                                  │   MySQL          │
                                                  │   Database       │
                                                  │                  │
                                                  └──────────────────┘
```

## Data Flow Example: Booking Appointment

1. **User Action:** Click "Confirm Booking" in React frontend

2. **Frontend:** 
   - Sends POST request to `http://localhost:8080/api/appointments/book`
   - Includes JWT token in Authorization header
   - Sends JSON: `{ doctorId: 1, appointmentDateTime: "2026-04-10T10:00:00", symptoms: "..." }`

3. **Backend:**
   - JwtAuthenticationFilter validates token
   - Extracts patient email from token
   - AppointmentController receives request
   - AppointmentService checks if slot is available
   - If available, creates appointment in database
   - Sends confirmation email (if configured)
   - Returns success response

4. **Frontend:**
   - Receives success response
   - Shows success message
   - Resets form

5. **Database:**
   - New row inserted in appointments table
   - Unique constraint prevents double booking

## Success! 🎉

If you completed all tests successfully, your backend and frontend are fully connected!

You now have a working appointment booking system with:
- ✅ Patient registration and authentication
- ✅ Doctor search functionality
- ✅ Appointment booking with validation
- ✅ Appointment management (view, reschedule, cancel)
- ✅ Double booking prevention
- ✅ Email notifications (if configured)

## Next Steps

1. **Add More Doctors:**
```sql
INSERT INTO doctors (full_name, specialization, email, phone_number, qualification, experience_years, clinic_address, consultation_fee)
VALUES ('Dr. Your Name', 'Specialty', 'email@example.com', '1234567890', 'MD', 10, 'Address', 100.00);
```

2. **Configure Email Notifications:**
   - Use Gmail App Password
   - Update application.properties
   - Test email sending

3. **Customize UI:**
   - Edit CSS files in frontend/src/components/
   - Change colors, fonts, layout

4. **Add Features:**
   - Patient profile management
   - Doctor availability schedules
   - Appointment reminders
   - Payment integration
   - Admin panel

Enjoy your Medicare Appointment System! 🏥
