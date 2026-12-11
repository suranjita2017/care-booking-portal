import { useState } from 'react';
import { ChevronRight, Loader } from 'lucide-react';
import { format, startOfToday } from 'date-fns';
import { PatientForm } from './components/PatientForm';
import { DatePicker } from './components/DatePicker';
import { SlotSelector } from './components/SlotSelector';
import { BookingConfirmation } from './components/BookingConfirmation';
import { PatientDetails, TimeSlot, AvailableSlot, BookingResponse, BookingError, BookingRequest } from './types/booking';
import { getAvailableSlots, bookAppointment } from './api/careBookingService';

type Step = 'patient' | 'date' | 'slots' | 'confirmation';

export default function App() {
  const [currentStep, setCurrentStep] = useState<Step>('patient');
  const [patientDetails, setPatientDetails] = useState<PatientDetails | null>(null);
  const [selectedDate, setSelectedDate] = useState(() => format(startOfToday(), 'yyyy-MM-dd'));
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [selectedDoctorIds, setSelectedDoctorIds] = useState<string[]>([]);
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [availableSlots, setAvailableSlots] = useState<AvailableSlot | null>(null);
  const [booking, setBooking] = useState<BookingResponse | null>(null);
  const [error, setError] = useState<BookingError | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const CARE_TEAM_ID =
    import.meta.env.VITE_CARE_TEAM_ID || '0a125f66-c788-4237-824a-0ae79fbfc2b6';

  const handlePatientSubmit = (data: PatientDetails) => {
    setPatientDetails(data);
    setCurrentStep('date');
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setAvailableSlots(null);
    setSelectedSlot(null);
    setSelectedDoctorIds([]);
    setAvailabilityChecked(false);
    setError(null);
  };

  const fetchSlots = async (date: string, doctorIds?: string[]) => {
    setIsLoading(true);
    setError(null);
    if (!doctorIds?.length) {
      setAvailableSlots(null);
    } else {
      setAvailableSlots((slots) => slots ? { ...slots, availableSlots: [] } : slots);
    }
    setSelectedSlot(null);
    try {
      const slots = await getAvailableSlots(date, CARE_TEAM_ID, doctorIds);
      setAvailableSlots(slots);
      setAvailabilityChecked(Boolean(doctorIds?.length));
      setCurrentStep('slots');
    } catch (err: unknown) {
      if (
        err &&
        typeof err === 'object' &&
        'message' in err &&
        typeof err.message === 'string'
      ) {
        setError(err as BookingError);
      } else {
        setError({
          message: 'Failed to fetch available slots. Please try again.',
          code: 'FETCH_SLOTS_ERROR',
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSlotSelect = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    setError(null);
  };

  const handleDoctorToggle = (doctor: { id: string }) => {
    setSelectedDoctorIds((current) => {
      if (current.includes(doctor.id)) {
        return current.filter((id) => id !== doctor.id);
      }
      if (current.length >= 4) {
        return current;
      }
      return [...current, doctor.id];
    });
    setSelectedSlot(null);
    setAvailabilityChecked(false);
    setError(null);
    setAvailableSlots((slots) => slots ? { ...slots, availableSlots: [] } : slots);
  };

  const handleProceedToConfirmation = async () => {
    if (!patientDetails || !selectedDate || !selectedSlot) {
      setError({
        message: 'Please complete all fields',
        code: 'INCOMPLETE_FORM',
      });
      return;
    }

    setIsLoading(true);
    setError(null);
    setBooking(null);

    try {
      const start = `${selectedDate}T${selectedSlot.startTime}:00+05:30`;
      const end = `${selectedDate}T${selectedSlot.endTime}:00+05:30`;
      const bookingData: BookingRequest = {
        patient: {
          name: patientDetails.name,
          age: patientDetails.age,
          gender:
            patientDetails.gender === 'M'
              ? 'male'
              : patientDetails.gender === 'F'
              ? 'female'
              : 'other',
          phone: `+91${patientDetails.mobileNumber}`,
        },
        start,
        end,
        doctorIds: selectedDoctorIds,
        note: `Booking from portal for ${selectedDate}`,
      };

      const result = await bookAppointment(CARE_TEAM_ID, bookingData);
      setBooking(result);
      setCurrentStep('confirmation');
    } catch (err: unknown) {
      let bookingError: BookingError;
      if (err && typeof err === 'object' && 'message' in err && typeof err.message === 'string') {
        bookingError = err as BookingError;
      } else {
        bookingError = {
          message: 'Booking failed. Please try again.',
          code: 'BOOKING_ERROR',
        };
      }
      setError(bookingError);
      setSelectedSlot(null);

      if (bookingError.availableSlots) {
        setAvailableSlots((slots) => slots ? {
          ...slots,
          availableSlots: bookingError.availableSlots ?? [],
        } : slots);
        setAvailabilityChecked(true);
        return;
      }

      try {
        const refreshedSlots = await getAvailableSlots(
          selectedDate,
          CARE_TEAM_ID,
          selectedDoctorIds,
        );
        setAvailableSlots(refreshedSlots);
        setAvailabilityChecked(true);
      } catch (refreshError: unknown) {
        if (
          refreshError &&
          typeof refreshError === 'object' &&
          'message' in refreshError &&
          typeof refreshError.message === 'string'
        ) {
          setError({
            ...bookingError,
            details: refreshError.message,
          });
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    setBooking(null);
    if (selectedDate) {
      fetchSlots(selectedDate, selectedDoctorIds);
    }
  };

  const handleStartOver = () => {
    setCurrentStep('patient');
    setPatientDetails(null);
    setSelectedDate(format(startOfToday(), 'yyyy-MM-dd'));
    setSelectedSlot(null);
    setSelectedDoctorIds([]);
    setAvailabilityChecked(false);
    setAvailableSlots(null);
    setBooking(null);
    setError(null);
  };

  const steps: { key: Step; label: string }[] = [
    { key: 'patient', label: 'Patient Details' },
    { key: 'date', label: 'Pick Date' },
    { key: 'slots', label: 'Select Slot' },
    { key: 'confirmation', label: 'Confirmation' },
  ];

  const stepIndex = steps.findIndex(s => s.key === currentStep);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Healthcare Appointment Booking</h1>
          <p className="text-gray-600">Book your appointment with our care team in a few simple steps</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {steps.map((step, idx) => (
              <div key={step.key} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition ${
                    idx <= stepIndex
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {idx + 1}
                </div>
                {idx < steps.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition ${
                      idx < stepIndex ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            {steps.map((step) => (
              <span key={step.key} className="text-gray-600 text-xs">
                {step.label}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          {currentStep === 'patient' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Patient Information</h2>
              <PatientForm onSubmit={handlePatientSubmit} isLoading={isLoading} />
            </div>
          )}

          {currentStep === 'date' && (
            <div>
              <DatePicker selectedDate={selectedDate} onDateSelect={handleDateSelect} isLoading={isLoading} />
              {error && (
                <div role="alert" className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-700">{error.message}</p>
                </div>
              )}
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => setCurrentStep('patient')}
                  disabled={isLoading}
                  className="flex-1 border border-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
                >
                  Back
                </button>
                <button
                  onClick={() => fetchSlots(selectedDate)}
                  disabled={!selectedDate || isLoading}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2 transition"
                >
                  {isLoading ? <><Loader size={20} className="animate-spin" /> Checking availability...</> : <>Continue <ChevronRight size={20} /></>}
                </button>
              </div>
            </div>
          )}

          {currentStep === 'slots' && (
            <div>
              <SlotSelector
                availableSlots={availableSlots}
                selectedSlot={selectedSlot}
                selectedDoctorIds={selectedDoctorIds}
                onSlotSelect={handleSlotSelect}
                onDoctorToggle={handleDoctorToggle}
                onCheckAvailability={() => fetchSlots(selectedDate, selectedDoctorIds)}
                availabilityChecked={availabilityChecked}
                isLoading={isLoading}
              />
              {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-700">{error.message}</p>
                  {error.details && (
                    <p className="mt-2 text-sm text-red-600">
                      Availability refresh: {error.details}
                    </p>
                  )}
                  {error.unavailableDoctors && error.unavailableDoctors.length > 0 && (
                    <div className="mt-3">
                      <p className="font-semibold text-red-900">
                        Unavailable doctors:
                      </p>
                      <ul className="mt-1 list-disc list-inside text-red-700">
                        {error.unavailableDoctors.map((doctor) => (
                          <li key={doctor}>{doctor}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => setCurrentStep('date')}
                  disabled={isLoading}
                  className="flex-1 border border-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
                >
                  Back
                </button>
                <button
                  onClick={handleProceedToConfirmation}
                  disabled={!availabilityChecked || !selectedSlot || isLoading || Boolean(error)}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2 transition"
                >
                  {isLoading ? 'Booking...' : 'Book Appointment'}
                </button>
              </div>
            </div>
          )}

          {currentStep === 'confirmation' && (
            <div>
              <BookingConfirmation
                booking={booking}
                error={error}
                isLoading={isLoading}
                onRetry={handleRetry}
              />
              {booking && !error && (
                <button
                  onClick={handleStartOver}
                  className="w-full mt-6 border border-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
                >
                  Book Another Appointment
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-600">
          <p>Need help? Contact support at support@healthcare.com | +91 1234567890</p>
        </div>
      </div>
    </div>
  );
}
