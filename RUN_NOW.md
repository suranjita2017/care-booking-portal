# 🚀 QUICK COMMANDS TO RUN YOUR APP

## ✅ Setup is Complete!

The fix script has successfully:
- ✅ Removed problematic node_modules
- ✅ Reinstalled npm packages cleanly
- ✅ Verified dependencies
- ✅ Project is ready to run

---

## 🎯 FASTEST WAY TO RUN (Copy & Paste)

### Option A: WSL2 (Recommended - 30 seconds)

```bash
wsl
cd /mnt/c/Users/mail4/care-booking-portal
npm run dev
```

Then open: **http://localhost:3000**

---

### Option B: Docker (If WSL2 not working)

```powershell
cd C:\Users\mail4\care-booking-portal
docker build -t care-booking-portal .
docker run -p 3000:3000 --env VITE_CARE_API_URL=http://host.docker.internal:9000 care-booking-portal
```

Then open: **http://localhost:3000**

---

## 📋 Step-by-Step (WSL2 - Most Reliable)

### Step 1: Open WSL2 Terminal
Press `Win + R`, type:
```
wsl
```

**OR** Open PowerShell and type:
```powershell
wsl
```

### Step 2: Go to Your Project
```bash
cd /mnt/c/Users/mail4/care-booking-portal
```

### Step 3: Start Dev Server
```bash
npm run dev
```

### Step 4: Open Browser
```
http://localhost:3000
```

✅ **Done!** Your booking portal is now running!

---

## 🎓 What to Expect

When successful, you should see:
```
  VITE v5.0.0  ready in 234 ms

  ➜  Local:   http://localhost:3000/
  ➜  Press h + enter to show help
```

Then your browser opens automatically to the booking form.

---

## 🧪 Testing the App

Once running at http://localhost:3000:

1. **Fill Patient Details**
   - Name: John Doe
   - Age: 35
   - Gender: Male
   - Mobile: 9876543210

2. **Select a Date**
   - Pick today or future date

3. **Choose Time Slot**
   - Select from available slots

4. **Confirm Booking**
   - See booking confirmation

---

## ⚙️ Other Commands

### Type Check
```bash
npm run type-check
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 🆘 If Something Goes Wrong

### "Command not found: wsl"
You need WSL2 installed. Try Docker instead (Option B above).

### "npm: command not found" in WSL2
Install Node.js:
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

### "Cannot connect to backend"
Make sure CARE backend is running:
```powershell
docker ps | grep care-backend
```

If not running:
```powershell
cd C:\Users\mail4\work\care
docker-compose up -d
```

### "Port 3000 already in use"
Kill the process:
```bash
lsof -i :3000
kill -9 <PID>
```

---

## 📚 More Help

- **Detailed troubleshooting**: See `FIX_COMMANDS.md`
- **Full documentation**: See `README.md`
- **Quick start**: See `QUICKSTART.md`
- **Project overview**: See `PROJECT_SUMMARY.md`

---

## 🎉 You're All Set!

Your CARE Booking Portal is ready to run. Just use the commands above and you're good to go!

**Recommended:**
```bash
wsl
cd /mnt/c/Users/mail4/care-booking-portal
npm run dev
```

Then visit: **http://localhost:3000** 🚀
