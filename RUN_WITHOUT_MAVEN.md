# How to Run Backend Without Installing Maven

You have 3 options to run the Spring Boot backend without installing Maven.

## Option 1: Use Maven Wrapper (Recommended - No Installation Needed)

The project now includes Maven Wrapper which downloads Maven automatically.

### Windows:
```bash
# Just double-click this file:
start-backend.bat

# Or run in PowerShell:
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run
```

### Mac/Linux:
```bash
./mvnw clean install
./mvnw spring-boot:run
```

The first run will download Maven automatically (may take 1-2 minutes).

## Option 2: Use IntelliJ IDEA

1. Open IntelliJ IDEA
2. Click "Open" and select your project folder
3. Wait for IntelliJ to import the project (bottom right corner)
4. Find `MedicareApplication.java` in:
   ```
   src/main/java/com/medicare/MedicareApplication.java
   ```
5. Right-click on the file
6. Select "Run 'MedicareApplication'"

Backend will start automatically!

## Option 3: Use Eclipse/STS

1. Open Eclipse or Spring Tool Suite
2. File → Import → Maven → Existing Maven Projects
3. Select your project folder
4. Click Finish
5. Wait for dependencies to download
6. Right-click on project → Run As → Spring Boot App

Backend will start automatically!

## Option 4: Use VS Code

1. Install "Extension Pack for Java" in VS Code
2. Install "Spring Boot Extension Pack"
3. Open your project folder
4. Open `MedicareApplication.java`
5. Click "Run" button above the main method

Or use terminal in VS Code:
```bash
.\mvnw.cmd spring-boot:run
```

## Verify Backend is Running

Open browser and go to:
```
http://localhost:8080/api/doctors/search
```

You should see JSON with 5 doctors.

## Troubleshooting

### Error: "JAVA_HOME not found"

Set JAVA_HOME environment variable:

**Windows:**
1. Search "Environment Variables" in Start Menu
2. Click "Environment Variables"
3. Under System Variables, click "New"
4. Variable name: `JAVA_HOME`
5. Variable value: `C:\Program Files\Java\jdk-21` (your Java path)
6. Click OK
7. Restart PowerShell/Command Prompt

**Check Java Installation:**
```bash
java -version
```

Should show Java 21.

### Error: "Port 8080 already in use"

Another application is using port 8080.

**Find and kill the process:**

Windows:
```bash
netstat -ano | findstr :8080
taskkill /PID <process_id> /F
```

Or change port in `application.properties`:
```properties
server.port=8081
```

Then update frontend API URL to `http://localhost:8081/api`

### Maven Wrapper Download Fails

If behind a proxy or firewall:

1. Download Maven manually: https://maven.apache.org/download.cgi
2. Extract to: `C:\Program Files\Apache\maven`
3. Add to PATH (see INSTALL_MAVEN.md)
4. Use `mvn` instead of `mvnw`

## Quick Commands Reference

### Using Maven Wrapper (No Maven Installation):
```bash
# Windows
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run

# Mac/Linux
./mvnw clean install
./mvnw spring-boot:run
```

### Using Installed Maven:
```bash
mvn clean install
mvn spring-boot:run
```

### Using IDE:
Just click the Run button!

## What Each Command Does

- `clean` - Deletes old build files
- `install` - Downloads dependencies and builds the project
- `spring-boot:run` - Starts the Spring Boot application

## Next Steps

Once backend is running:
1. Open new terminal
2. Navigate to frontend folder
3. Run: `npm install`
4. Run: `npm run dev`
5. Open: http://localhost:5173

Your application is now fully connected!
