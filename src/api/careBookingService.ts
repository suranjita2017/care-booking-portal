import axios from 'axios';
import { AvailableSlot, BookingRequest, BookingResponse, BookingError } from '../types/booking';

const API_BASE_URL = import.meta.env.VITE_BOOKING_API_URL || '';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Fetch available slots for a specific date and care team
export const getAvailableSlots = async (
  date: string,
  careTeamId: string,
  doctorIds?: string[]
): Promise<AvailableSlot> => {
  try {
    const response = await apiClient.get<AvailableSlot>(
      `/api/care-teams/${encodeURIComponent(careTeamId)}/availability`,
      {
        params: {
          date,
          doctor_ids: doctorIds?.join(',') || undefined,
        },
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorData = error.response?.data as
        | {
            error?: string;
            detail?: string;
            unavailable_doctors?: string[];
            available_slots?: AvailableSlot['availableSlots'];
          }
        | undefined;
      throw {
        message: errorData?.error || errorData?.detail || 'Failed to fetch available slots',
        unavailableDoctors: errorData?.unavailable_doctors,
        availableSlots: errorData?.available_slots,
        code: 'FETCH_SLOTS_ERROR',
      } as BookingError;
    }
    throw error;
  }
};

// Book an appointment
export const bookAppointment = async (
  careTeamId: string,
  booking: BookingRequest
): Promise<BookingResponse> => {
  try {
    const response = await apiClient.post<BookingResponse>(
      `/api/care-teams/${encodeURIComponent(careTeamId)}/appointments`,
      booking
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorData = error.response?.data as
        | {
            error?: string;
            detail?: string;
            unavailable_doctors?: string[];
            available_slots?: AvailableSlot['availableSlots'];
          }
        | undefined;
      throw {
        message: errorData?.error || errorData?.detail || 'Booking failed. Please try again.',
        unavailableDoctors: errorData?.unavailable_doctors,
        availableSlots: errorData?.available_slots,
        code: 'BOOKING_ERROR',
      } as BookingError;
    }
    throw error;
  }
};
