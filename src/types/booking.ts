export interface PatientDetails {
  name: string;
  age: number;
  gender: "M" | "F" | "Other";
  mobileNumber: string;
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
}

export interface Doctor {
  id: string;
  name: string;
  username?: string;
  hasSchedule?: boolean;
}

export interface AvailableSlot {
  careTeamId: string;
  date: string;
  availableSlots: TimeSlot[];
  careTeamName: string;
  doctors: Doctor[];
  selectedDoctors?: Doctor[];
  timezone: string;
}

export interface BookingRequest {
  patient: {
    name: string;
    age: number;
    gender: "male" | "female" | "other";
    phone: string;
  };
  start: string;
  end: string;
  doctorIds: string[];
  note?: string;
}

export interface BookingResponse {
  team_appointment_id: string;
  status: "booked";
  care_team: {
    id: string;
    name: string;
  };
  patient: {
    id: string;
    name: string;
    age: number;
    gender: string;
    phone: string;
  };
  start: string;
  end: string;
  bookings: {
    doctor: string;
    doctor_id: string;
    care_booking_id: string;
  }[];
}

export interface BookingError {
  message: string;
  details?: string;
  unavailableDoctors?: string[];
  availableSlots?: TimeSlot[];
  code: string;
}
