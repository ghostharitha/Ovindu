# Medicare Appointment System - Setup Guide

Complete guide to connect and run the backend and frontend together.

## Prerequisites

- Java 21
- Maven
- Node.js (v16 or higher)
- MySQL Server
- Git

## Step 1: Database Setup

1. Start MySQL server

2. Create the database:
```sql
CREATE DATABASE medicare_db;
```

3. Create a MySQL user (optional):
```sql
CREATE USER 'medicare_user'@'localhost' IDENTIFIED BY 'medicare_password';
GRANT ALL PRIVILEGES ON medicare_db.* TO 'medicare_user'@'localhost';
FLUSH PRIVILEGES;
```

## Step 2: Backend Configuration

1. Update `src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/medicare_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# JWT Configuration (Change in production!)
jwt.secret=your-secret-key-change-this-in-production-minimum-256-bits-long-for-security
jwt.expiration=86400000

# Email Configuration (Optional - for notifications)
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true

# Server Configuration
server.port=8080
```

2. For Gmail, create an App Password:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
   - Use this password in application.properties

## Step 3: Start Backend

1. Navigate to project root:
```bash
cd medicare-appointment-system
```

2. Build the project:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

4. Verify backend is running:
   - Open browser: http://localhost:8080/api/doctors/search
   - You should see sample doctors data

## Step 4: Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Verify `frontend/src/services/api.js` has correct backend URL:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

4. Start frontend development server:
```bash
npm run dev
```

5. Open browser: http://localhost:5173

## Step 5: Test the Application

### Test Registration
1. Go to http://localhost:5173/register
2. Fill in the form:
   - Full Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Phone: 1234567890
   - Address: 123 Main St
3. Click "Register Now"
4. You should be redirected to the dashboard

### Test Login
1. Go to http://localhost:5173/login
2. Enter credentials:
   - Email: john@example.com
   - Password: password123
3. Click "Sign In"
4. You should see the patient dashboard

### Test Doctor Search
1. In dashboard, click "Book Appointment"
2. Search by specialization: "Cardiologist"
3. You should see Dr. Sarah Johnson

### Test Appointment Booking
1. Click on a doctor card to select
2. Choose date and time (must be in future)
3. Enter symptoms
4. Click "Confirm Booking"
5. Check email for confirmation (if configured)

### Test Appointment Management
1. Click "My Appointments" in sidebar
2. View your booked appointment
3. Try rescheduling (select new date/time)
4. Try cancelling an appointment

## Troubleshooting

### Backend Issues

**Problem: Database connection error**
```
Solution: 
- Verify MySQL is running
- Check username/password in application.properties
- Ensure database exists
```

**Problem: Port 8080 already in use**
```
Solution: Change port in application.properties
server.port=8081
Also update frontend/src/services/api.js
```

**Problem: JWT token errors**
```
Solution: Ensure jwt.secret is at least 256 bits (32 characters)
```

### Frontend Issues

**Problem: CORS errors**
```
Solution: Backend CORS is configured for localhost:5173
If using different port, update CorsConfig.java
```

**Problem: API connection refused**
```
Solution: 
- Verify backend is running on port 8080
- Check API_BASE_URL in frontend/src/services/api.js
```

**Problem: npm install fails**
```
Solution: 
- Clear npm cache: npm cache clean --force
- Delete node_modules and package-lock.json
- Run npm install again
```

### Email Issues

**Problem: Email not sending**
```
Solution: 
- Email is optional for testing
- Use Gmail App Password, not regular password
- Enable "Less secure app access" if needed
- Check spam folder
```

## Production Deployment

### Backend
1. Update application.properties for production
2. Change jwt.secret to strong random value
3. Set spring.jpa.hibernate.ddl-auto=validate
4. Use environment variables for sensitive data
5. Build: `mvn clean package`
6. Run: `java -jar target/appointment-system-1.0.0.jar`

### Frontend
1. Update API_BASE_URL to production backend URL
2. Build: `npm run build`
3. Deploy `dist/` folder to web server (Nginx, Apache, etc.)

## API Endpoints Reference

### Public Endpoints
- POST /api/auth/register - Register patient
- POST /api/auth/login - Login patient
- GET /api/doctors/search - Search doctors

### Protected Endpoints (Require JWT Token)
- POST /api/appointments/book - Book appointment
- GET /api/appointments/my-appointments - Get patient appointments
- PUT /api/appointments/{id}/reschedule - Reschedule appointment
- DELETE /api/appointments/{id}/cancel - Cancel appointment

## Default Test Data

The system includes 5 sample doctors:
1. Dr. Sarah Johnson - Cardiologist
2. Dr. Michael Chen - Dermatologist
3. Dr. Emily Williams - Pediatrician
4. Dr. Robert Brown - Orthopedic
5. Dr. Lisa Anderson - General Physician

## Support

For issues or questions:
1. Check console logs (browser and backend)
2. Verify all services are running
3. Check database connections
4. Review error messages carefully

## Next Steps

- Add more doctors via database
- Customize email templates
- Add patient profile management
- Implement doctor availability schedules
- Add payment integration
- Create admin panel
