import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PatientDetails } from '../types/booking';

const patientSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.number().min(0, 'Age must be 0 or more').max(120, 'Age must be 120 or less'),
  gender: z.enum(['M', 'F', 'Other']),
  mobileNumber: z.string().regex(/^[0-9]{10}$/, 'Mobile number must be 10 digits'),
});

type PatientFormInputs = z.infer<typeof patientSchema>;

interface Props {
  onSubmit: (data: PatientDetails) => void;
  isLoading?: boolean;
}

export function PatientForm({ onSubmit, isLoading }: Props) {
  const { register, handleSubmit, formState: { errors, isValid }, watch } = useForm<PatientFormInputs>({
    resolver: zodResolver(patientSchema),
    mode: 'onChange',
  });

  const ageValue = watch('age');

  return (
    <form onSubmit={handleSubmit((data) => onSubmit(data as PatientDetails))} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
        <input
          {...register('name')}
          type="text"
          placeholder="John Doe"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={isLoading}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Age *</label>
          <input
            {...register('age', { valueAsNumber: true })}
            type="number"
            placeholder="25"
            min="0"
            max="120"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
          {ageValue && <p className="text-xs text-gray-500 mt-1">{ageValue} years old</p>}
          {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Gender *</label>
          <select
            {...register('gender')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          >
            <option value="">Select gender</option>
            <option value="M">Male</option>
            <option value="F">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number *</label>
        <div className="flex">
          <span className="inline-flex items-center px-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-500">
            +91
          </span>
          <input
            {...register('mobileNumber')}
            type="tel"
            placeholder="9876543210"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
        </div>
        {errors.mobileNumber && <p className="text-red-500 text-sm mt-1">{errors.mobileNumber.message}</p>}
      </div>

      <button
        type="submit"
        disabled={!isValid || isLoading}
        className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2 transition"
      >
        Continue →
      </button>
    </form>
  );
}
