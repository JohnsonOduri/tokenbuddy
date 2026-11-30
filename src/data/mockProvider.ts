import type {
  AvailabilityByDate,
  Doctor,
  Hospital,
  Patient,
  Provider,
  TimeSlot,
} from '@/src/types/availability';
import { mockImages } from '@/src/data/mockImages';
import {
  addDays,
  formatDateKey,
  parseDateKey,
  startOfDay,
} from '@/src/utils/dates';

export const mockProvider: Provider = {
  id: 'provider-arjun-mehta',
  name: 'Dr. Arjun Mehta',
  specialty: 'Cardiologist',
  hospital: 'Apollo Hospitals',
  location: 'Jubilee Hills, Hyderabad',
  experienceYears: 12,
  avatarSource: mockImages.doctorArjun,
};

export const mockPatient: Patient = {
  name: 'Johnson Oduri',
  location: 'Hyderabad, India',
  email: 'johnson.oduri@tokenbuddy.example',
  avatarUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrA9bYpyC6dMA1oN5w-ahzpWoBCgXqc_QyES3DI18uCRXtgNtrF4EHKsM7nq9KWw0MUaUnwocfljofSJ1mjWUUYVcxdMESnBPoovwsqTkzPhHzndZOGK6ZiDTURkpvW5GFl0pRBUSNwM-NfX2oO8Azw683Cuq8Y1oH2MNwyUrYH5YcRq6IWDxpUp4pq4jkkBamrCr-uKuzCqjn5HxJtx-D05qxH8mcRVAHbou5uaFks8jVDrDsQ',
};

export const hospitals: Hospital[] = [
  {
    id: 'apollo',
    name: 'Apollo Hospitals',
    imageSource: mockImages.hospitalApollo,
    address: 'Road No. 72, Jubilee Hills, Hyderabad, Telangana 500033',
    neighbourhood: 'Jubilee Hills',
    distanceKm: 2.4,
    rating: 4.9,
    reviewCount: '1.2k',
    doctorCount: 24,
    specialties: ['Cardiology', 'Orthopedics', 'Neurology'],
    doctorIds: ['arjun-mehta', 'meera-reddy'],
    description:
      'A leading multi-specialty centre known for cardiac sciences, neurosciences, orthopedics, and thoughtful outpatient care.',
  },
  {
    id: 'yashoda',
    name: 'Yashoda Hospitals',
    imageSource: mockImages.hospitalYashoda,
    address: 'Rajbhavan Road, Somajiguda, Hyderabad, Telangana 500082',
    neighbourhood: 'Somajiguda',
    distanceKm: 3.8,
    rating: 4.8,
    reviewCount: '940',
    doctorCount: 18,
    specialties: ['Dermatology', 'Neurology'],
    doctorIds: ['ananya-rao'],
    description:
      'A trusted network of specialists offering coordinated care across a wide range of disciplines.',
  },
  {
    id: 'kims',
    name: 'KIMS Hospitals',
    imageSource: mockImages.hospitalKims,
    address: 'Minister Road, Secunderabad, Telangana 500003',
    neighbourhood: 'Secunderabad',
    distanceKm: 5.1,
    rating: 4.7,
    reviewCount: '860',
    doctorCount: 22,
    specialties: ['Neurology', 'Dental'],
    doctorIds: ['vikram-nair'],
    description:
      'A comprehensive care centre with experienced teams and modern specialist services.',
  },
  {
    id: 'aster-prime',
    name: 'Aster Prime Hospital',
    imageSource: mockImages.hospitalAsterPrime,
    address: 'Ameerpet, Hyderabad, Telangana 500016',
    neighbourhood: 'Ameerpet',
    distanceKm: 4.2,
    rating: 4.8,
    reviewCount: '620',
    doctorCount: 14,
    specialties: ['General Medicine', 'Orthopedics'],
    doctorIds: [],
    description:
      'A neighbourhood hospital focused on accessible, high-quality care for the whole family.',
  },
];

export const doctors: Doctor[] = [
  {
    id: 'arjun-mehta',
    name: 'Dr. Arjun Mehta',
    specialty: 'Cardiologist',
    imageSource: mockImages.doctorArjun,
    hospitalId: 'apollo',
    experienceYears: 12,
    patientsTreated: '5K+',
    rating: 4.9,
    reviewCount: 420,
    consultationFee: 800,
    qualification: 'MD, DM Cardiology',
    languages: ['English', 'Hindi', 'Telugu'],
    about:
      'Senior interventional cardiologist specializing in preventive heart care, echocardiography, and hypertension management with a calm, patient-first approach.',
  },
  {
    id: 'ananya-rao',
    name: 'Dr. Ananya Rao',
    specialty: 'Dermatologist',
    imageSource: mockImages.doctorAnanya,
    hospitalId: 'yashoda',
    experienceYears: 9,
    patientsTreated: '3K+',
    rating: 4.8,
    reviewCount: 318,
    consultationFee: 650,
    qualification: 'MD Dermatology',
    languages: ['English', 'Hindi', 'Telugu'],
    about:
      'Dermatologist focused on evidence-based skin care, long-term treatment plans, and helping patients feel confident in their care.',
  },
  {
    id: 'meera-reddy',
    name: 'Dr. Meera Reddy',
    specialty: 'Orthopedic Surgeon',
    imageSource: mockImages.doctorMeera,
    hospitalId: 'apollo',
    experienceYears: 10,
    patientsTreated: '4K+',
    rating: 4.8,
    reviewCount: 276,
    consultationFee: 750,
    qualification: 'MS Orthopedics',
    languages: ['English', 'Hindi', 'Telugu'],
    about:
      'Orthopedic specialist supporting patients through injury recovery and practical, personalized musculoskeletal care.',
  },
  {
    id: 'vikram-nair',
    name: 'Dr. Vikram Nair',
    specialty: 'Neurologist',
    imageSource: mockImages.doctorVikram,
    hospitalId: 'kims',
    experienceYears: 15,
    patientsTreated: '7K+',
    rating: 4.9,
    reviewCount: 506,
    consultationFee: 950,
    qualification: 'MD, DM Neurology',
    languages: ['English', 'Hindi', 'Malayalam'],
    about:
      'Neurologist with a thoughtful approach to diagnosis and ongoing care for complex neurological conditions.',
  },
];

export const specialties = [
  'Cardiology',
  'Dermatology',
  'Neurology',
  'Orthopedics',
  'Dental',
  'General Medicine',
];

export function getHospital(hospitalId: string | undefined): Hospital | undefined {
  return hospitals.find((hospital) => hospital.id === hospitalId);
}

export function getDoctor(doctorId: string | undefined): Doctor | undefined {
  return doctors.find((doctor) => doctor.id === doctorId);
}

export function getDoctorsForHospital(hospitalId: string): Doctor[] {
  const hospital = getHospital(hospitalId);
  if (!hospital) {
    return [];
  }
  return hospital.doctorIds
    .map((doctorId) => getDoctor(doctorId))
    .filter((doctor): doctor is Doctor => doctor !== undefined);
}

const SPECIALTY_SEARCH_TERMS: Readonly<Record<string, string>> = {
  cardiology: 'cardio',
  dermatology: 'derm',
  neurology: 'neuro',
  orthopedics: 'ortho',
  dental: 'dent',
  'general medicine': 'general',
};

export function doctorMatchesSpecialty(
  doctor: Doctor,
  specialty: string,
): boolean {
  const searchTerm =
    SPECIALTY_SEARCH_TERMS[specialty.toLowerCase()] ?? specialty.toLowerCase();
  return doctor.specialty.toLowerCase().includes(searchTerm);
}

export function createMockAvailability(): AvailabilityByDate {
  const availability: AvailabilityByDate = {};
  const today = startOfDay(new Date());

  for (let index = 0; index < 60; index += 1) {
    const dateKey = formatDateKey(addDays(today, index));
    availability[dateKey] = [];
  }

  const dayKeys = Object.keys(availability);
  const bookableDayKeys = dayKeys.filter((dateKey) => {
    const date = parseDateKey(dateKey);
    return date !== null && date.getDay() !== 0;
  });
  const firstDay = bookableDayKeys[0];
  const secondDay = bookableDayKeys[1];
  const fifthDay = bookableDayKeys[4];

  if (firstDay) {
    availability[firstDay] = [
      { id: 'mock-today-1', startTime: '09:00', endTime: '09:30' },
      { id: 'mock-today-2', startTime: '10:00', endTime: '10:30' },
      { id: 'mock-today-3', startTime: '14:00', endTime: '14:30' },
    ];
  }
  if (secondDay) {
    availability[secondDay] = [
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

export function createMockAppointments() {
  const today = startOfDay(new Date());
  const date = (offset: number) => formatDateKey(addDays(today, offset));
  return [
    {
      id: 'appointment-sample-upcoming',
      doctorId: 'arjun-mehta',
      hospitalId: 'apollo',
      date: date(2),
      startTime: '09:30',
      endTime: '10:00',
      consultationFee: 800,
      status: 'confirmed' as const,
      bookingReference: 'MN-84920',
    },
    {
      id: 'appointment-sample-completed',
      doctorId: 'vikram-nair',
      hospitalId: 'kims',
      date: date(-28),
      startTime: '16:00',
      endTime: '16:30',
      consultationFee: 950,
      status: 'completed' as const,
      bookingReference: 'MN-74108',
    },
    {
      id: 'appointment-sample-cancelled',
      doctorId: 'ananya-rao',
      hospitalId: 'yashoda',
      date: date(-12),
      startTime: '11:00',
      endTime: '11:30',
      consultationFee: 650,
      status: 'cancelled' as const,
      bookingReference: 'MN-68035',
    },
  ];
}

export function getDoctorAvailability(
  doctorId: string,
  dateKey: string,
): TimeSlot[] {
  const date = parseDateKey(dateKey);
  if (!date) {
    return [];
  }

  const doctor = getDoctor(doctorId);
  if (!doctor || date.getDay() === 0) {
    return [];
  }

  const timeRanges = [
    ['09:00', '09:30'],
    ['09:30', '10:00'],
    ['10:00', '10:30'],
    ['10:30', '11:00'],
    ['14:30', '15:00'],
    ['15:00', '15:30'],
    ['16:00', '16:30'],
    ['17:30', '18:00'],
    ['18:00', '18:30'],
  ] as const;

  const skipIndex = (date.getDate() + doctor.id.length) % timeRanges.length;
  return timeRanges
    .filter((_, index) => index !== skipIndex)
    .map(([startTime, endTime]) => ({
      id: `${doctor.id}-${dateKey}-${startTime}`,
      startTime,
      endTime,
    }));
}
