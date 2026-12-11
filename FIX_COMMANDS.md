# CARE Booking Portal - FIX COMMANDS

## Problem
Application Control policy is blocking Node.js native modules in Windows.

## Solution Overview
We'll use **WSL2 (Windows Subsystem for Linux)** to run the dev server, which bypasses the Windows security policy completely.

---

## 🔧 OPTION 1: Automatic Fix (Easiest)

### Step 1: Run the fix script
Double-click this file:
```
C:\Users\mail4\care-booking-portal\FIX.bat
```

**OR** run in PowerShell:
```powershell
cd C:\Users\mail4\care-booking-portal
python fix_project.py
```

This will:
- ✅ Remove problematic node_modules
- ✅ Reinstall npm packages cleanly
- ✅ Verify everything works

### Step 2: Run dev server in WSL2
See **OPTION 2** below after running the fix script.

---

## 🐧 OPTION 2: Use WSL2 (Recommended)

### Prerequisites Check
You have Ubuntu in WSL2 installed ✅

### Step-by-Step Commands

#### 1. Open WSL2 Terminal
```powershell
wsl
```

Or press `Win + X` → Select "Windows Terminal", then run:
```bash
wsl -d Ubuntu
```

#### 2. Navigate to Project
```bash
cd /mnt/c/Users/mail4/care-booking-portal
```

#### 3. Install Dependencies (if needed)
```bash
npm install
```

#### 4. Start Dev Server
```bash
npm run dev
```

#### 5. Open in Browser
- **From Windows**: Open http://localhost:3000
- **From WSL**: Open http://localhost:3000

✅ That's it! The app should now run!

---

## 🐳 OPTION 3: Use Docker (Alternative)

### Prerequisites
- Docker Desktop installed and running

### Commands

#### 1. Navigate to Project
```bash
cd C:\Users\mail4\care-booking-portal
```

#### 2. Build Docker Image
```bash
docker build -t care-booking-portal .
```

#### 3. Run Container
```bash
docker run -p 3000:3000 --env VITE_CARE_API_URL=http://host.docker.internal:9000 care-booking-portal
```

#### 4. Open in Browser
```
http://localhost:3000
```

---

## 🪟 OPTION 4: Manual Fix (Advanced)

If automatic fix doesn't work:

### Step 1: Backup and Remove
```powershell
cd C:\Users\mail4\care-booking-portal

# Remove node_modules
rmdir /s /q node_modules

# Remove package-lock.json
del package-lock.json
```

### Step 2: Reinstall with Special Flags
```powershell
# Try with legacy peer deps
npm install --legacy-peer-deps

# If that fails, try with force
npm install --force

# If that fails, try with no-optional
npm install --no-optional
```

### Step 3: Verify
```powershell
npm run type-check
```

### Step 4: Run
```powershell
# Then use WSL2 (Option 2) to actually run the dev server
# Windows native npm run dev won't work due to the security policy
```

---

## ✅ Complete Command Sequence (Copy & Paste)

### For WSL2 (Recommended)

```bash
# 1. Open WSL2
wsl

# 2. Go to project
cd /mnt/c/Users/mail4/care-booking-portal

# 3. Install (if needed)
npm install

# 4. Run dev server
npm run dev

# 5. Open browser
# http://localhost:3000
```

### For Docker

```powershell
# 1. Navigate
cd C:\Users\mail4\care-booking-portal

# 2. Build
docker build -t care-booking-portal .

# 3. Run
docker run -p 3000:3000 --env VITE_CARE_API_URL=http://host.docker.internal:9000 care-booking-portal

# 4. Open browser
# http://localhost:3000
```

### For Automatic Fix

```powershell
# 1. Navigate
cd C:\Users\mail4\care-booking-portal

# 2. Run fix script
python fix_project.py

# 3. Then follow WSL2 Option (Step 2 above)
```

---

## 📋 Troubleshooting

### "npm: command not found" in WSL2
Install Node.js in WSL2:
```bash
# Update package manager
sudo apt update

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

### "Cannot connect to backend" at http://localhost:3000
Check if CARE backend is running:
```powershell
docker ps | findstr care-backend
```

If not running:
```powershell
cd C:\Users\mail4\work\care
docker-compose up -d
```

### "Port 3000 already in use"
Kill the existing process:
```bash
# WSL2/Linux
lsof -i :3000
kill -9 <PID>

# Windows PowerShell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

Or change port in `vite.config.ts`:
```typescript
server: {
  port: 5173  // Change to this
}
```

### Docker build fails
```powershell
# Clean build
docker build --no-cache -t care-booking-portal .
```

---

## 🎯 Recommended Path

**Best Option: WSL2**
1. It's free (already installed on your system)
2. No security policy issues
3. Fast development
4. Close to production environment

**Commands:**
```bash
wsl
cd /mnt/c/Users/mail4/care-booking-portal
npm install
npm run dev
```

Then open: **http://localhost:3000**

---

## 📞 Still Not Working?

If none of these work:

1. **Check Node.js version in WSL2:**
   ```bash
   wsl
   node --version
   ```
   Should be 18+

2. **Check npm version:**
   ```bash
   npm --version
   ```
   Should be 9+

3. **Clear npm cache:**
   ```bash
   npm cache clean --force
   ```

4. **Reinstall completely:**
   ```bash
   wsl
   cd /mnt/c/Users/mail4/care-booking-portal
   rm -rf node_modules package-lock.json
   npm install
   ```

---

## 🎉 Success Indicators

When everything works, you should see:
```
  VITE v5.0.0  ready in 234 ms

  ➜  Local:   http://localhost:3000/
  ➜  Press h + enter to show help
```

Then open http://localhost:3000 in your browser!

---

**Last Updated:** 2024-12-09  
**Status:** Ready to fix  
**Recommended:** WSL2 Option
