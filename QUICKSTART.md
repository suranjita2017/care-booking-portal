# Quick Start Guide - CARE Booking Portal

## 📁 Project Location
```
C:\Users\mail4\care-booking-portal
```

## ✅ Project Status: COMPLETE

All files have been created and configured. Ready to run!

## 🚀 Getting Started

### Step 1: Ensure CARE Backend is Running
```bash
# Check if backend is running
docker ps | findstr care-backend

# If not running, start it
docker-compose up -d
```

Backend should be accessible at: `http://127.0.0.1:9000`

### Step 2: Navigate to Project
```bash
cd C:\Users\mail4\care-booking-portal
```

### Step 3: Start Development Server

#### Option A: Windows PowerShell/CMD
```bash
npm run dev
```

If you get "Application Control policy" error, see **Troubleshooting** below.

#### Option B: Windows Subsystem for Linux (Recommended)
```bash
# In WSL2 terminal
cp -r /mnt/c/Users/mail4/care-booking-portal ~/
cd ~/care-booking-portal
npm run dev
```

#### Option C: Docker
```bash
# Build and run in Docker
docker build -t care-booking-portal .
docker run -p 3000:3000 --env VITE_CARE_API_URL=http://host.docker.internal:9000 care-booking-portal
```

### Step 4: Open in Browser
```
http://localhost:3000
```

## 📋 What You'll See

A multi-step booking form with:
1. **Patient Details** - Name, age, gender, mobile
2. **Date Selection** - Calendar with future dates
3. **Time Slots** - Available slots with doctors
4. **Confirmation** - Booking result with ID

## 📦 Project Contents

### Source Files (`src/`)
- **App.tsx** - Main booking flow orchestrator
- **types/booking.ts** - TypeScript interfaces
- **api/careBookingService.ts** - CARE backend API client
- **components/PatientForm.tsx** - Patient details form
- **components/DatePicker.tsx** - Calendar component
- **components/SlotSelector.tsx** - Slot selection
- **components/BookingConfirmation.tsx** - Confirmation screen

### Configuration
- **vite.config.ts** - Dev server config (port 3000)
- **tsconfig.json** - TypeScript strict mode
- **tailwind.config.js** - Tailwind CSS config
- **.env.local** - API endpoint configuration

### Documentation
- **README.md** - Full documentation
- **SETUP.md** - Detailed setup guide
- **QUICKSTART.md** - This file

## 🔧 Troubleshooting

### "Application Control policy has blocked" Error

This is a Windows security issue. Try these solutions:

#### Solution 1: Use WSL2 (Recommended)
```bash
# Install WSL2 if not already installed
wsl --install

# In WSL2 terminal:
cp -r /mnt/c/Users/mail4/care-booking-portal ~/
cd ~/care-booking-portal
npm run dev
```

#### Solution 2: Use Docker
```bash
docker build -t care-booking-portal .
docker run -p 3000:3000 --env VITE_CARE_API_URL=http://host.docker.internal:9000 care-booking-portal
```

#### Solution 3: Move to Program Files
```bash
# In PowerShell as Administrator
Move-Item "C:\Users\mail4\care-booking-portal" "C:\Program Files\care-booking-portal"
cd "C:\Program Files\care-booking-portal"
npm run dev
```

#### Solution 4: Windows Defender Settings
1. Open Windows Defender SmartScreen
2. Turn off "Application Guard" or "Application Control"
3. Try again

---

### "Cannot connect to backend" Error

```bash
# Check if backend is running
docker ps | findstr care-backend

# Check if port 9000 is accessible
curl http://127.0.0.1:9000/api/v1/

# If fails, restart backend
docker stop care-backend-1
docker start care-backend-1
```

---

### "Port 3000 already in use" Error

Edit `vite.config.ts`:
```typescript
server: {
  port: 5173,  // Change to any free port
  open: true,
}
```

---

### No Available Slots Showing

1. Verify care team exists in CARE backend
2. Check if doctors have schedules configured
3. Try a different date
4. Check browser Console (F12) for API errors

---

## 📞 Available Commands

```bash
npm run dev          # Start development server
npm run build        # Create production build
npm run preview      # Preview production build
npm run type-check   # Check TypeScript errors
```

## 🌍 Environment Variables

File: `.env.local`

```env
VITE_CARE_API_URL=http://127.0.0.1:9000
VITE_CARE_TEAM_ID=1
```

Change these if your backend is on a different URL or port.

## 📊 API Integration

The app calls two CARE backend endpoints:

1. **Get Available Slots**
   ```
   GET /api/v1/booking/available-slots/?date=YYYY-MM-DD&care_team_id=1
   ```

2. **Create Booking**
   ```
   POST /api/v1/booking/create/
   ```

Both endpoints must exist in your CARE backend.

## 🛠 Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool (fast!)
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hook Form** - Form handling
- **Zod** - Validation
- **Axios** - HTTP client
- **date-fns** - Date utilities
- **Lucide React** - Icons

## 📱 Browser Support

✅ Chrome, Edge, Firefox, Safari (latest versions)  
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Next Steps

1. **Fix any startup errors** (see Troubleshooting)
2. **Test the booking flow** at http://localhost:3000
3. **Check browser Console** (F12) for any errors
4. **Verify CARE backend** is running and accessible
5. **Build for production**:
   ```bash
   npm run build
   ```

## 📝 Notes

- All form data is validated before sending
- API errors show friendly messages
- Loading states prevent double-booking
- Responsive design works on mobile
- TypeScript catches type errors early

## 🆘 Still Having Issues?

1. Check `.env.local` has correct backend URL
2. Ensure CARE backend is running: `docker ps`
3. Check browser Console for errors (F12)
4. Try restarting: `npm run dev`
5. Clear node_modules and reinstall:
   ```bash
   rm -r node_modules package-lock.json
   npm install
   npm run dev
   ```

---

**Happy booking! 🎉**

For more details, see `README.md` or `SETUP.md`
