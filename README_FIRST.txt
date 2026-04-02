================================================================================
                    MEDICARE APPOINTMENT SYSTEM
                         QUICK START GUIDE
================================================================================

✅ PROJECT STRUCTURE HAS BEEN FIXED!

The error you encountered was because files were in the wrong location.
Everything is now in the correct place.

================================================================================
                         HOW TO RUN THE PROJECT
================================================================================

STEP 1: Open PowerShell in Project Root
----------------------------------------
cd C:\Users\USER\OneDrive\Desktop\appoinment

IMPORTANT: Always run commands from this directory (where pom.xml is)!


STEP 2: Setup Database (One Time Only)
---------------------------------------
Open MySQL and run:
    CREATE DATABASE medicare_db;


STEP 3: Configure Database Password
------------------------------------
Edit this file: src\main\resources\application.properties

Change this line:
    spring.datasource.password=YOUR_MYSQL_PASSWORD_HERE


STEP 4: Start Backend
---------------------
Choose ONE method:

A) Double-click: start-backend.bat

B) Or run in PowerShell:
   .\mvnw.cmd spring-boot:run

Wait for: "Started MedicareApplication"


STEP 5: Verify Backend Works
-----------------------------
Open browser: http://localhost:8080/api/doctors/search

You should see 5 doctors in JSON format.


STEP 6: Start Frontend (New Terminal)
--------------------------------------
cd C:\Users\USER\OneDrive\Desktop\appoinment\frontend
npm install
npm run dev


STEP 7: Open Application
-------------------------
Browser: http://localhost:5173


STEP 8: Test Everything
------------------------
1. Register new patient
2. Login
3. Search for doctors
4. Book appointment
5. View appointments


================================================================================
                         WHAT WAS FIXED
================================================================================

BEFORE (Wrong):
    backend/main/java/...     ❌
    backend/main/resources/...❌

AFTER (Correct):
    src/main/java/...         ✅
    src/main/resources/...    ✅

Maven needs files in src/main/, not backend/main/


================================================================================
                         TROUBLESHOOTING
================================================================================

Problem: "no POM in this directory"
Solution: Make sure you're in the root directory:
          cd C:\Users\USER\OneDrive\Desktop\appoinment

Problem: "mvn not recognized"
Solution: Use Maven Wrapper: .\mvnw.cmd spring-boot:run

Problem: "Port 8080 already in use"
Solution: Kill the process:
          netstat -ano | findstr :8080
          taskkill /PID <PID> /F

Problem: "Cannot connect to database"
Solution: - Check MySQL is running
          - Verify password in application.properties
          - Ensure database exists


================================================================================
                         DOCUMENTATION FILES
================================================================================

FIX_APPLIED.md      - What was fixed and why
COMMANDS.md         - All commands you need
START_HERE.md       - Quick start guide
CONNECT_STEPS.md    - Detailed connection steps
SETUP_GUIDE.md      - Complete setup guide


================================================================================
                         SUPPORT
================================================================================

Everything is now configured correctly!

If you have issues:
1. Check you're in the root directory
2. Verify MySQL is running
3. Check database credentials
4. Read the error message carefully

Good luck! 🚀

================================================================================
