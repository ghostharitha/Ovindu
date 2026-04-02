# Quick Command Reference

## ✅ Your Project is Now Fixed!

All files are in the correct location. Here's how to run everything:

## Step 1: Navigate to Project Root

```bash
cd C:\Users\USER\OneDrive\Desktop\appoinment
```

**Important:** Always run commands from this directory (where `pom.xml` is located)!

## Step 2: Setup Database (One Time Only)

Open MySQL and run:
```sql
CREATE DATABASE medicare_db;
```

## Step 3: Configure Database Credentials

Edit: `src\main\resources\application.properties`

Change these lines:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD_HERE
```

## Step 4: Start Backend

Choose ONE of these methods:

### Method 1: Double-Click (Easiest)
```
Double-click: start-backend.bat
```

### Method 2: Maven Wrapper (No Maven Installation)
```bash
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run
```

### Method 3: Maven (If Installed)
```bash
mvn clean install
mvn spring-boot:run
```

### Method 4: IDE
- Open project in IntelliJ/Eclipse
- Run `MedicareApplication.java`

## Step 5: Verify Backend

Open browser: http://localhost:8080/api/doctors/search

You should see JSON with 5 doctors. ✅

## Step 6: Start Frontend

Open NEW terminal/PowerShell:

```bash
cd C:\Users\USER\OneDrive\Desktop\appoinment\frontend
npm install
npm run dev
```

## Step 7: Open Application

Browser: http://localhost:5173

## Common Commands

### Backend Commands (from root directory):

```bash
# Build project
mvn clean install

# Run application
mvn spring-boot:run

# Build without tests
mvn clean install -DskipTests

# Using Maven Wrapper (no Maven needed)
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run
```

### Frontend Commands (from frontend directory):

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Database Commands:

```sql
-- Create database
CREATE DATABASE medicare_db;

-- Check tables
USE medicare_db;
SHOW TABLES;

-- View doctors
SELECT * FROM doctors;

-- View appointments
SELECT * FROM appointments;

-- View patients
SELECT * FROM patients;
```

## Troubleshooting Commands

### Check if ports are in use:

```bash
# Check port 8080 (backend)
netstat -ano | findstr :8080

# Check port 5173 (frontend)
netstat -ano | findstr :5173
```

### Kill process on port:

```bash
# Find process ID
netstat -ano | findstr :8080

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Check Java version:

```bash
java -version
```

Should show Java 21.

### Check Node version:

```bash
node -version
npm -version
```

### Check Maven:

```bash
mvn -version
```

## Directory Structure Reference

```
C:\Users\USER\OneDrive\Desktop\appoinment\
├── pom.xml                    ← Maven config (must be here!)
├── mvnw.cmd                   ← Maven wrapper
├── start-backend.bat          ← Easy start
├── src\
│   └── main\
│       ├── java\              ← Java source files
│       └── resources\         ← Config files
└── frontend\                  ← React app
```

## Quick Test Flow

1. Start backend: `mvn spring-boot:run`
2. Wait for: "Started MedicareApplication"
3. Test: http://localhost:8080/api/doctors/search
4. Start frontend: `cd frontend && npm run dev`
5. Open: http://localhost:5173
6. Register new patient
7. Book appointment
8. View appointments

## Error Solutions

### "no POM in this directory"
**Solution:** You're in wrong directory. Go to root:
```bash
cd C:\Users\USER\OneDrive\Desktop\appoinment
```

### "mvn not recognized"
**Solution:** Use Maven Wrapper:
```bash
.\mvnw.cmd spring-boot:run
```

### "Port 8080 already in use"
**Solution:** Kill the process or change port in application.properties

### "Cannot connect to database"
**Solution:** 
- Check MySQL is running
- Verify credentials in application.properties
- Ensure database exists

### "CORS error"
**Solution:**
- Ensure backend is running first
- Check backend console for errors
- Verify frontend is on port 5173

## Success Indicators

✅ Backend running: See "Started MedicareApplication" in console
✅ Backend working: http://localhost:8080/api/doctors/search shows doctors
✅ Frontend running: See "Local: http://localhost:5173" in console
✅ Frontend working: Login page loads without errors
✅ Connected: Can register, login, and book appointments

## Need Help?

- Project structure fixed: See `FIX_APPLIED.md`
- Complete setup: See `SETUP_GUIDE.md`
- Step-by-step: See `CONNECT_STEPS.md`
- Quick start: See `START_HERE.md`
