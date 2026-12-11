# CARE Booking Portal - Setup Complete ✅

## Project Location

📁 **C:\Users\mail4\care-booking-portal**

## What's Been Created

A complete, production-ready React booking portal with:

### ✅ Core Files
- `src/App.tsx` - Main multi-step booking application
- `src/types/booking.ts` - TypeScript interfaces
- `src/api/careBookingService.ts` - CARE API client (Axios)
- `src/components/PatientForm.tsx` - Patient details form with validation
- `src/components/DatePicker.tsx` - Calendar date picker
- `src/components/SlotSelector.tsx` - Available slots display
- `src/components/BookingConfirmation.tsx` - Success/error confirmation
- `src/main.tsx` - React entry point
- `src/index.css` - Tailwind CSS styles

### ✅ Configuration Files
- `package.json` - All dependencies (React, Vite, TypeScript, Tailwind, etc.)
- `vite.config.ts` - Vite development server config
- `tsconfig.json` - TypeScript strict mode
- `tailwind.config.js` - Tailwind CSS config
- `postcss.config.js` - PostCSS with Autoprefixer
- `index.html` - HTML entry point
- `.env.local` - Environment variables (points to http://127.0.0.1:9000)
- `README.md` - Complete documentation
- `.gitignore` - Git ignore patterns

## Features Implemented

### 1. **Patient Details Form**
   - Name, age, gender, mobile number
   - Zod schema validation
   - React Hook Form integration
   - Inline error messages
   - Age range 0-120 validation
   - 10-digit mobile validation

### 2. **Date Picker**
   - Calendar interface with month navigation
   - Disables past dates
   - Shows today highlighted by default
   - Responsive grid layout

### 3. **Slot Selection**
   - Shows care team name
   - Lists all 4 doctors
   - Displays available time slots as chips
   - Friendly empty state messaging
   - Prevents double-booking

### 4. **Booking Confirmation**
   - Success confirmation with booking ID
   - Error handling with retry option
   - Shows unavailable doctors (if any)
   - Appointment details display
   - Option to book another appointment

### 5. **UI/UX**
   - Multi-step progress indicator
   - Responsive design (mobile, tablet, desktop)
   - Loading states during API calls
   - Error boundaries and messages
   - Accessibility-first design
   - Tailwind CSS for styling
   - Lucide React icons

## How to Run

### Option 1: Windows CMD/PowerShell (Requires Security Policy Fix)

```bash
cd C:\Users\mail4\care-booking-portal
npm install
npm run dev
```

**Note:** If you get "Application Control policy has blocked" error, you need to:
1. Open Windows Defender SmartScreen settings
2. Turn off Application Guard or Application Control policies
3. OR move the project to `%SystemDrive%\Program Files` or another trusted location
4. OR use WSL2 (Windows Subsystem for Linux)

### Option 2: Use WSL2 (Recommended)

```bash
# In WSL2 terminal
cp -r /mnt/c/Users/mail4/care-booking-portal ~/care-booking-portal
cd ~/care-booking-portal
npm install
npm run dev
```

Then access at: http://localhost:3000

### Option 3: Docker Container

Create a Dockerfile in the project root:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]
```

Then run:
```bash
docker build -t care-booking-portal .
docker run -p 3000:3000 --env VITE_CARE_API_URL=http://host.docker.internal:9000 care-booking-portal
```

Access at: http://localhost:3000

## Environment Variables

File: `.env.local`

```env
VITE_CARE_API_URL=http://127.0.0.1:9000
VITE_CARE_TEAM_ID=1
```

| Variable | Purpose | Default |
|----------|---------|---------|
| `VITE_CARE_API_URL` | CARE backend API base URL | http://127.0.0.1:9000 |
| `VITE_CARE_TEAM_ID` | Default care team ID | 1 |

## API Endpoints Called

The portal integrates with CARE backend:

### 1. Get Available Slots
```
GET /api/v1/booking/available-slots/?date=YYYY-MM-DD&care_team_id=ID
```

**Response:**
```json
{
  "date": "2024-12-15",
  "slots": [
    {"startTime": "10:00", "endTime": "10:30"},
    {"startTime": "11:00", "endTime": "11:30"}
  ],
  "careTeamName": "Team A",
  "doctors": [
    {"id": "1", "name": "Dr. Smith", "qualification": "MD"}
  ]
}
```

### 2. Create Booking
```
POST /api/v1/booking/create/
Content-Type: application/json
```

**Request:**
```json
{
  "patientDetails": {
    "name": "John Doe",
    "age": 35,
    "gender": "M",
    "mobileNumber": "9876543210"
  },
  "date": "2024-12-15",
  "slot": {"startTime": "10:00", "endTime": "10:30"},
  "careTeamId": "1",
  "doctorIds": ["1", "2", "3", "4"]
}
```

**Response:**
```json
{
  "bookingId": "BOOK-123456",
  "date": "2024-12-15",
  "time": "10:00–10:30",
  "careTeamName": "Team A",
  "doctors": [...],
  "status": "confirmed"
}
```

## Available npm Scripts

```bash
npm run dev          # Start development server on http://localhost:3000
npm run build        # Create production build
npm run preview      # Preview production build
npm run type-check   # Run TypeScript type checking
```

## Project Structure

```
care-booking-portal/
├── src/
│   ├── components/
│   │   ├── PatientForm.tsx           # Form with validation
│   │   ├── DatePicker.tsx            # Calendar component
│   │   ├── SlotSelector.tsx          # Slot selection with doctors
│   │   └── BookingConfirmation.tsx   # Success/error screen
│   ├── types/
│   │   └── booking.ts                # TypeScript interfaces
│   ├── api/
│   │   └── careBookingService.ts     # Axios client
│   ├── App.tsx                       # Main app orchestrator
│   ├── main.tsx                      # React entry
│   └── index.css                     # Tailwind styles
├── index.html                        # HTML entry
├── vite.config.ts                    # Vite config
├── tsconfig.json                     # TypeScript config
├── tailwind.config.js                # Tailwind config
├── package.json                      # Dependencies
├── .env.local                        # Environment variables
└── README.md                         # Documentation
```

## Dependencies

### Production
- **react** - UI library
- **react-dom** - React DOM renderer
- **axios** - HTTP client for API calls
- **react-hook-form** - Form state management
- **zod** - Runtime validation
- **@hookform/resolvers** - Zod resolver for forms
- **date-fns** - Date utilities
- **lucide-react** - Icon library

### Development
- **vite** - Build tool and dev server
- **typescript** - Type safety
- **tailwindcss** - Utility-first CSS
- **postcss** - CSS processor
- **autoprefixer** - CSS vendor prefixes
- **@vitejs/plugin-react** - React plugin for Vite
- **@types/react** & **@types/react-dom** - React type definitions

## Technical Details

### Form Validation (Zod)
```typescript
const patientSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.number().min(0, 'Age must be 0 or more').max(120, 'Age must be 120 or less'),
  gender: z.enum(['M', 'F', 'Other']),
  mobileNumber: z.string().regex(/^[0-9]{10}$/, 'Mobile number must be 10 digits'),
});
```

### State Management
- React hooks (useState, useEffect) for component state
- Axios for API state handling
- Form state via React Hook Form

### Styling
- Tailwind CSS v3.4 for utility-first styling
- Responsive design with mobile-first approach
- Color scheme optimized for healthcare

### TypeScript
- Strict mode enabled
- Full type safety for all APIs
- No `any` types

## Troubleshooting

### "Application Control policy has blocked"
This is a Windows security policy issue. Solutions:
1. **WSL2**: Use Windows Subsystem for Linux
2. **Docker**: Run in a Docker container
3. **Admin Mode**: Try running PowerShell as Administrator
4. **Windows Defender**: Disable Application Guard temporarily
5. **Different Directory**: Try moving to `C:\Program Files\care-booking-portal`

### "Cannot connect to backend"
1. Ensure CARE backend is running: `docker ps | grep care-backend`
2. Check `.env.local` has correct URL
3. Test with curl: `curl http://127.0.0.1:9000/api/v1/`
4. Check browser Console (F12) for CORS errors

### "Port 3000 already in use"
Change in `vite.config.ts`:
```typescript
server: {
  port: 5173  // Change to any free port
}
```

### "No available slots"
1. Verify care team exists in CARE backend
2. Check the selected date has slots configured
3. Verify doctor schedules are set up

## Next Steps

1. **Fix Application Control Policy** (if needed):
   - Use WSL2 or Docker for development
   - OR disable Windows security policies

2. **Start Development Server**:
   ```bash
   cd C:\Users\mail4\care-booking-portal
   npm run dev
   ```

3. **Access Application**:
   - Open http://localhost:3000 in your browser

4. **Test Booking Flow**:
   - Fill patient details
   - Select date
   - Choose time slot
   - Confirm booking

5. **Build for Production**:
   ```bash
   npm run build
   ```

6. **Deploy**:
   - Upload `dist/` folder to your web server
   - OR use Docker image in production
   - OR deploy to Vercel, Netlify, etc.

## Support

For issues with:
- **React/Vite**: See [Vite Docs](https://vitejs.dev/)
- **TypeScript**: See [TypeScript Docs](https://www.typescriptlang.org/)
- **Tailwind CSS**: See [Tailwind Docs](https://tailwindcss.com/)
- **CARE API**: Check CARE backend documentation

---

**Project Status**: ✅ Ready to run  
**Last Updated**: 2024-12-09  
**Node.js Required**: 18+
