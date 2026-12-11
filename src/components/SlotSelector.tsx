import { Clock, Users } from 'lucide-react';
import { TimeSlot, Doctor, AvailableSlot } from '../types/booking';

interface Props {
  availableSlots: AvailableSlot | null;
  selectedSlot: TimeSlot | null;
  selectedDoctorIds: string[];
  onSlotSelect: (slot: TimeSlot) => void;
  onDoctorToggle: (doctor: Doctor) => void;
  onCheckAvailability: () => void;
  availabilityChecked: boolean;
  isLoading?: boolean;
}

export function SlotSelector({
  availableSlots,
  selectedSlot,
  selectedDoctorIds,
  onSlotSelect,
  onDoctorToggle,
  onCheckAvailability,
  availabilityChecked,
  isLoading,
}: Props) {
  if (!availableSlots) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-center text-gray-500">Select a date to view available slots</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-4">Select 4 Doctors</h2>
        <div className="bg-blue-50 p-4 rounded-lg mb-4">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <Users size={18} />
            {availableSlots.careTeamName}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {availableSlots.doctors.map((doctor) => {
              const selected = selectedDoctorIds.includes(doctor.id);
              const selectionLimitReached = selectedDoctorIds.length >= 4;
              const hasSchedule = doctor.hasSchedule !== false;
              return (
                <label
                  key={doctor.id}
                  className={`flex items-start gap-3 bg-white p-3 rounded-lg border cursor-pointer ${
                    selected ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-200'
                  } ${(selectionLimitReached && !selected) || !hasSchedule ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    disabled={isLoading || !hasSchedule || (selectionLimitReached && !selected)}
                    onChange={() => onDoctorToggle(doctor)}
                    className="mt-1 h-4 w-4"
                  />
                  <span>
                    <span className="block font-medium text-gray-900">{doctor.name}</span>
                    {doctor.username && (
                      <span className="block text-sm text-gray-600">@{doctor.username}</span>
                    )}
                    {!hasSchedule && (
                      <span className="mt-1 block text-xs font-medium text-red-700">
                        Not assigned to an available care-team service schedule
                      </span>
                    )}
                  </span>
                </label>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-blue-800">
            Selected {selectedDoctorIds.length} of 4 doctors
          </p>
          <button
            onClick={onCheckAvailability}
            disabled={isLoading || selectedDoctorIds.length !== 4}
            className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Check Availability
          </button>
        </div>
      </div>

      {availabilityChecked && <div>
        <h2 className="text-lg font-semibold mb-4">Available Time Slots</h2>
        {availableSlots.availableSlots.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No available slots for this date
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {availableSlots.availableSlots.map((slot, index) => {
              const isSelected =
                selectedSlot &&
                selectedSlot.startTime === slot.startTime &&
                selectedSlot.endTime === slot.endTime;

              return (
                <button
                  key={index}
                  onClick={() => onSlotSelect(slot)}
                  disabled={isLoading}
                  className={`py-3 px-2 rounded-lg font-medium transition ${
                    isSelected
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <Clock size={16} className="inline mr-1" />
                  {slot.startTime}–{slot.endTime}
                </button>
              );
            })}
          </div>
        )}
      </div>}

      {availabilityChecked && selectedSlot && (
        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
          <p className="text-sm text-green-700">
            ✓ Selected: {selectedSlot.startTime}–{selectedSlot.endTime}
          </p>
        </div>
      )}
    </div>
  );
}
