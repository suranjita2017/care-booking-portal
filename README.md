# CARE Booking Portal

A modern, single-page appointment booking portal for the CARE healthcare management system. Built with React, TypeScript, and Tailwind CSS.

## Features

- 👤 **Patient Details Form** - Name, age, gender, and mobile number with inline validation
- 📅 **Date Picker** - Select today or future dates (past dates disabled)
- ⏰ **Available Slots** - View time slots with care team and doctor information
- ✅ **Booking Confirmation** - Instant confirmation with booking ID and appointment details
- 📱 **Mobile Responsive** - Fully responsive design for all screen sizes
- 🎨 **Modern UI** - Clean, professional healthcare interface with Tailwind CSS

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **Axios** - HTTP client
- **date-fns** - Date utilities
- **Lucide React** - Icon library

## Project Setup

### Prerequisites

- Node.js 18+ (check version with `node --version`)
- Booking service running on `http://127.0.0.1:5000`

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_CARE_TEAM_ID=0a125f66-c788-4237-824a-0ae79fbfc2b6
```

The development server proxies `/api/care-teams` to `http://127.0.0.1:5000`.
For a deployed portal, configure a same-origin reverse proxy for that path, or set
`VITE_BOOKING_API_URL` to a booking service that allows the portal's origin via CORS.
The service reads schedules and existing bookings from CARE. The portal requires
four selected doctors and displays only times where all four are available.

### Development

Start the dev server on http://localhost:3000:

```bash
npm run dev
```

### Production Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

### Type Checking

Run TypeScript type checking:

```bash
npm run type-check
```

## Project Structure

```
care-booking-portal/
├── src/
│   ├── components/        # React components
│   │   ├── PatientForm.tsx
│   │   ├── DatePicker.tsx
│   │   ├── SlotSelector.tsx
│   │   └── BookingConfirmation.tsx
│   ├── types/            # TypeScript interfaces
│   │   └── booking.ts
│   ├── api/              # API service
│   │   └── careBookingService.ts
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # React entry point
│   └── index.css         # Global styles
├── index.html            # HTML entry point
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.js    # Tailwind configuration
└── package.json          # Dependencies and scripts
```

## API Endpoints

The portal calls the booking-service API:

- **GET** `/api/care-teams/{careTeamId}/availability?date=YYYY-MM-DD` - Fetch CARE doctors
- **GET** `/api/care-teams/{careTeamId}/availability?date=YYYY-MM-DD&doctor_ids=...` - Fetch common CARE slots
- **POST** `/api/care-teams/{careTeamId}/appointments` - Create four appointments with rollback protection

## Features Breakdown

### 1. Patient Details Step
- Name validation (minimum 2 characters)
- Age validation (0-120 years)
- Gender selection (Male, Female, Other)
- Mobile number validation (10 digits)

### 2. Date Picker Step
- Calendar interface
- Disables past dates
- Highlights selected date
- Month navigation

### 3. Slot Selection Step
- Shows care team name and doctors
- Requires four selected doctors before checking availability
- Displays common CARE time slots as chips
- Shows friendly empty state if no slots available

### 4. Booking
- Rechecks each doctor's slot before booking
- Cancels earlier CARE bookings if a later doctor becomes unavailable
- Shows the patient and doctor for every created booking

## Form Validation

All forms use **Zod** for runtime validation:

```typescript
const patientSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.number().min(0).max(120),
  gender: z.enum(['M', 'F', 'Other']),
  mobileNumber: z.string().regex(/^[0-9]{10}$/),
});
```

## Error Handling

The app displays user-friendly error messages for:
- Network failures
- Validation errors
- Backend API errors
- Unavailable doctors
- Empty slot lists

## Loading States

Loading indicators show during:
- Fetching available slots
- Creating a booking
- Form submission

## Mobile Responsiveness

The portal is fully responsive:
- Mobile: Optimized single-column layout
- Tablet: Two-column layouts where appropriate
- Desktop: Full multi-column layouts with optimal spacing

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### "Cannot connect to booking service"
- Ensure CARE backend is running on `http://127.0.0.1:9000`
- Ensure booking-service is running on `http://127.0.0.1:5000`
- Check the development proxy, or `VITE_BOOKING_API_URL` if configured
- Check browser console for CORS errors

### "No available slots"
- Verify the care team ID in `.env.local` exists
- Check the selected date has slots available in CARE
- Try a different date

### "Build error with native modules"
- Clear `node_modules/` and reinstall: `rm -rf node_modules && npm install`
- Ensure Node.js version is 18+

## Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Commit changes: `git commit -m "Add my feature"`
3. Push to branch: `git push origin feature/my-feature`
4. Open a Pull Request

## License

MIT License - See LICENSE file for details
