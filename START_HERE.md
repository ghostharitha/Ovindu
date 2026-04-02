# START HERE - Quick Fix for Maven Error

## Your Error:
```
mvn : The term 'mvn' is not recognized as the name of a cmdlet, function, script file, or operable program.
```

## Quick Solution (Choose ONE):

### ✅ Solution 1: Use Maven Wrapper (EASIEST - No Installation)

I've added Maven Wrapper to your project. Just run:

```bash
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run
```

Or simply double-click: `start-backend.bat`

The first time will download Maven automatically (takes 1-2 minutes).

### ✅ Solution 2: Use IntelliJ IDEA (If you have it)

1. Open IntelliJ IDEA
2. Open your project folder
3. Find: `src/main/java/com/medicare/MedicareApplication.java`
4. Right-click → Run 'MedicareApplication'

Done! Backend starts automatically.

### ✅ Solution 3: Install Maven (If you want to)

See: `INSTALL_MAVEN.md` for installation steps.

## Complete Startup Steps

### Step 1: Create Database
```sql
CREATE DATABASE medicare_db;
```

### Step 2: Configure Backend
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### Step 3: Start Backend

**Option A - Using Maven Wrapper:**
```bash
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run
```

**Option B - Using Batch File:**
```bash
start-backend.bat
```

**Option C - Using IDE:**
Run `MedicareApplication.java` from your IDE

### Step 4: Verify Backend
Open: http://localhost:8080/api/doctors/search

Should see 5 doctors in JSON format.

### Step 5: Start Frontend
Open NEW terminal:
```bash
cd frontend
npm install
npm run dev
```

### Step 6: Open Application
Browser: http://localhost:5173

## Test Everything

1. Register: http://localhost:5173/register
2. Login with your credentials
3. Book appointment with a doctor
4. View in "My Appointments"

## Need More Help?

- Maven Wrapper not working? → See `RUN_WITHOUT_MAVEN.md`
- Want to install Maven? → See `INSTALL_MAVEN.md`
- Connection issues? → See `CONNECT_STEPS.md`
- Complete setup? → See `SETUP_GUIDE.md`

## Quick Troubleshooting

**Backend won't start:**
- Check Java is installed: `java -version`
- Check MySQL is running
- Check database credentials in application.properties

**Frontend won't start:**
- Check Node.js is installed: `node -version`
- Delete node_modules and run `npm install` again

**Can't connect:**
- Ensure backend is running on port 8080
- Ensure frontend is running on port 5173
- Check browser console for errors (F12)

## Success Checklist

✅ Backend running (http://localhost:8080/api/doctors/search shows doctors)
✅ Frontend running (http://localhost:5173 shows login page)
✅ Can register new patient
✅ Can book appointment
✅ Can view appointments

If all checked → You're done! 🎉
