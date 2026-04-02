# How to Install Maven on Windows

## Quick Install Using Chocolatey (Easiest)

If you have Chocolatey package manager:
```powershell
choco install maven
```

## Manual Installation

### Step 1: Download Maven
1. Go to: https://maven.apache.org/download.cgi
2. Download: `apache-maven-3.9.x-bin.zip` (Binary zip archive)

### Step 2: Extract Maven
1. Extract the zip file to: `C:\Program Files\Apache\maven`
2. You should have: `C:\Program Files\Apache\maven\bin\mvn.cmd`

### Step 3: Set Environment Variables

1. Open System Properties:
   - Press `Win + X`
   - Click "System"
   - Click "Advanced system settings"
   - Click "Environment Variables"

2. Add MAVEN_HOME:
   - Under "System variables", click "New"
   - Variable name: `MAVEN_HOME`
   - Variable value: `C:\Program Files\Apache\maven`
   - Click "OK"

3. Update PATH:
   - Under "System variables", find "Path"
   - Click "Edit"
   - Click "New"
   - Add: `%MAVEN_HOME%\bin`
   - Click "OK" on all windows

### Step 4: Verify Installation

1. Close and reopen PowerShell/Command Prompt

2. Run:
```bash
mvn --version
```

You should see Maven version information.

## After Installing Maven

Run these commands in your project directory:
```bash
mvn clean install
mvn spring-boot:run
```
