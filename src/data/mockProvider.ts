import type {
  AvailabilityByDate,
  Provider,
  TimeSlot,
} from '@/src/types/availability';

export const mockProvider: Provider = {
  id: 'provider-arjun-mehta',
  name: 'Dr. Arjun Mehta',
  specialty: 'Cardiologist',
  hospital: 'Apollo Hospitals',
  location: 'Jubilee Hills, Hyderabad',
  experienceYears: 12,
};

export function createMockAvailability(
  dateKeys: readonly string[],
): AvailabilityByDate {
  const availability: AvailabilityByDate = {};

  for (const dateKey of dateKeys) {
    availability[dateKey] = [];
  }

  const [today, tomorrow, , , fifthDay] = dateKeys;
  if (today) {
    availability[today] = [
      { id: 'mock-today-1', startTime: '09:00', endTime: '09:30' },
      { id: 'mock-today-2', startTime: '10:00', endTime: '10:30' },
      { id: 'mock-today-3', startTime: '14:00', endTime: '14:30' },
    ];
  }

  if (tomorrow) {
    availability[tomorrow] = [
      { id: 'mock-tomorrow-1', startTime: '09:30', endTime: '10:00' },
      { id: 'mock-tomorrow-2', startTime: '15:00', endTime: '15:30' },
    ];
  }

  if (fifthDay) {
    const lateWeekSlot: TimeSlot = {
      id: 'mock-fifth-day-1',
      startTime: '10:00',
      endTime: '10:30',
    };
    availability[fifthDay] = [lateWeekSlot];
  }

  return availability;
}
