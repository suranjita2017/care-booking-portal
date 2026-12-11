import { CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { BookingResponse, BookingError } from '../types/booking';

interface Props {
  booking: BookingResponse | null;
  error: BookingError | null;
  isLoading?: boolean;
  onRetry?: () => void;
}

export function BookingConfirmation({ booking, error, isLoading, onRetry }: Props) {
  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center space-y-4">
          <AlertCircle size={48} className="mx-auto text-red-500" />
          <h2 className="text-2xl font-bold text-red-600">Booking Failed</h2>
          <p className="text-gray-700 text-lg">{error.message}</p>

          {error.unavailableDoctors && error.unavailableDoctors.length > 0 && (
            <div className="bg-red-50 p-4 rounded-lg mt-4 text-left">
              <p className="font-semibold text-red-900 mb-2">Unavailable doctors:</p>
              <ul className="list-disc list-inside text-red-700">
                {error.unavailableDoctors.map((doctor, idx) => (
                  <li key={idx}>{doctor}</li>
                ))}
              </ul>
            </div>
          )}

          {onRetry && (
            <button
              onClick={onRetry}
              disabled={isLoading}
              className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <RefreshCw size={18} />
              Retry Booking
            </button>
          )}
        </div>
      </div>
    );
  }

  if (!booking) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="text-center space-y-6">
        <CheckCircle size={64} className="mx-auto text-green-500" />
        <div>
          <h2 className="text-3xl font-bold text-green-600 mb-2">Appointments Booked</h2>
          <p className="text-gray-600">
            {booking.bookings.length} CARE booking
            {booking.bookings.length === 1 ? '' : 's'} created for the selected doctors.
          </p>
        </div>

        <div className="bg-green-50 p-6 rounded-lg space-y-4 text-left">
          <div>
            <p className="text-sm text-gray-600">Booking ID</p>
            <p className="text-lg font-semibold text-gray-900">{booking.team_appointment_id}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Date</p>
              <p className="text-lg font-semibold text-gray-900">
                {format(new Date(booking.start), 'yyyy-MM-dd')}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Time</p>
              <p className="text-lg font-semibold text-gray-900">
                {format(new Date(booking.start), 'HH:mm')}–{format(new Date(booking.end), 'HH:mm')}
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600">Care Team</p>
            <p className="text-lg font-semibold text-gray-900">{booking.care_team.name}</p>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-2">
              Selected doctors ({booking.bookings.length})
            </p>
            <ul className="list-disc list-inside text-gray-900">
              {booking.bookings.map((doctorBooking) => (
                <li key={doctorBooking.doctor_id}>{doctorBooking.doctor}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-2">
              Care bookings ({booking.bookings.length})
            </p>
            <div className="space-y-2">
              {booking.bookings.map((doctorBooking) => (
                <div
                  key={doctorBooking.care_booking_id}
                  className="flex items-start gap-3 rounded-lg border border-green-200 bg-white p-3 text-gray-900"
                >
                  <span className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-green-500"></span>
                  <div>
                    <p className="font-semibold">{doctorBooking.doctor}</p>
                    <p className="text-sm text-gray-600">
                      Patient: {booking.patient.name}
                    </p>
                    <p className="break-all text-xs text-gray-500">
                      Booking: {doctorBooking.care_booking_id}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600">Status</p>
            <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-green-200 text-green-800">
              {booking.status === 'booked' ? 'Booked' : booking.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
