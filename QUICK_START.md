# Quick Start Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Java 21 installed (`java -version`)
- ✅ Maven installed (`mvn -version`)
- ✅ Node.js installed (`node -version`)
- ✅ MySQL Server running

## Quick Setup (5 Minutes)

### 1. Database Setup (1 minute)
```sql
CREATE DATABASE medicare_db;
```

### 2. Configure Backend (1 minute)
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### 3. Start Backend (2 minutes)

**Windows:**
```bash
start-backend.bat
```

**Mac/Linux:**
```bash
mvn clean install
mvn spring-boot:run
```

Wait for: "Started MedicareApplication"

### 4. Start Frontend (1 minute)

Open a NEW terminal:

**Windows:**
```bash
cd frontend
start-frontend.bat
```

**Mac/Linux:**
```bash
cd frontend
npm install
npm run dev
```

### 5. Open Application
Browser will auto-open or go to: http://localhost:5173

## Test the System

### Quick Test Flow:
1. **Register** → http://localhost:5173/register
   - Name: Test User
   - Email: test@example.com
   - Password: test123
   - Phone: 1234567890

2. **Login** → Automatic redirect after registration

3. **Book Appointment**:
   - Click "Book Appointment"
   - Search "Cardiologist"
   - Select Dr. Sarah Johnson
   - Choose future date/time
   - Click "Confirm Booking"

4. **View Appointments**:
   - Click "My Appointments"
   - See your booking
   - Try Reschedule or Cancel

## Verify Everything Works

### Backend Health Check:
```bash
curl http://localhost:8080/api/doctors/search
```
Should return list of 5 doctors

### Frontend Check:
Open http://localhost:5173 - Should see login page

## Common Issues & Quick Fixes

### Backend won't start:
```bash
# Check if port 8080 is in use
netstat -ano | findstr :8080

# Kill process if needed (Windows)
taskkill /PID <process_id> /F
```

### Frontend won't start:
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Database connection error:
- Verify MySQL is running
- Check username/password in application.properties
- Ensure database 'medicare_db' exists

### CORS errors:
- Ensure backend is running on port 8080
- Ensure frontend is running on port 5173
- Check browser console for specific error

## URLs Reference

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:5173 | Patient Portal |
| Backend API | http://localhost:8080/api | REST API |
| Register | http://localhost:5173/register | New Patient |
| Login | http://localhost:5173/login | Existing Patient |
| Dashboard | http://localhost:5173/patient-dashboard | After Login |

## Default Test Doctors

The system includes 5 doctors:
1. Dr. Sarah Johnson - Cardiologist ($150)
2. Dr. Michael Chen - Dermatologist ($100)
3. Dr. Emily Williams - Pediatrician ($120)
4. Dr. Robert Brown - Orthopedic ($180)
5. Dr. Lisa Anderson - General Physician ($80)

## Stop Services

### Stop Backend:
Press `Ctrl + C` in backend terminal

### Stop Frontend:
Press `Ctrl + C` in frontend terminal

## Next Steps

✅ System is running!

Now you can:
- Register multiple patients
- Book appointments
- Test reschedule/cancel
- Configure email notifications (optional)
- Customize the UI
- Add more doctors

## Need Help?

Check the detailed SETUP_GUIDE.md for:
- Email configuration
- Production deployment
- Troubleshooting
- API documentation
