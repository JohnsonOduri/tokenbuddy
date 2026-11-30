import type {
  AvailabilityByDate,
  Doctor,
  Hospital,
  Patient,
  Provider,
  TimeSlot,
} from '@/src/types/availability';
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
  avatarUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbRJl2ifvA4NpbnkiPRabyGOKLunNG9ZKEm4lsAFiUNOz_NNzULfzJg0xT3HwZDaEwEDcRfj7oTH54a8JhSz9nVUgmbVLnUl4izQecfjwiUZh8BUVmCCJb6W467Y5H2wu9F6ns62WPGcd1ZgG0_t5tkUPxMqZXxPP1vhARr07erH9BykNxPPvgQXA7rbA_95ymlpy65E8Dy_hSA79GGUHB1HAMoGgkG_2gbj-fQuDUVi9oKzg',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB8rPUB-36ZNo0GOKyT5k1SUAsOJ4M4hwglpZa82bZi3mADRXHCPP30goO3xielCvoO30J064pz0Z5D8za-pc54EBx1ef0vzo671m9dD3HgFs3WkQf1sqyxDyu4hAEuL4mEz-tjy_qZy0tKJXA7MNlJ2LnNfPuKiDGu_7ujaVPXxT878HU8gLj4CTA1kmDyiIDbMBQ16YL57vAJGmIVk4Df22UrHcjozaRfQYcjI9CSUDs8qHMMfiWS',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAK18E8QlT8pA6HF8XCwrSigGiqKzxYNxdfSzG7DRZlNlGSU7g9tgfB974CzKnFR5y4dV_NE-TmlqPVxDGMRug7Tk_S-G5XmwPEG15IJ7-zHCqpR3rrC4jelXbis1ixIuluOZ08UAt4xQWgI6dyFpUd67FcpNW2yJi0V86S2p022MnzgXneMnoRYQNwpKrd4pCGe69oBsZw4xwc26HI_8T2fEGImvrNLriAZALfp1-plwEaGDjZikpC0A',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDeJpDH1SnC521mPm2RUUP72ib1-kUq7sLilww2gxcOd_3P_4SZ0ktbcVUthiRIVwlQ0JP6HHKdlPzbyXg7Y_fEDxV-T9q4-1OOtDQfxpIeeIc4iiFA2G5bATaheyh4_qxpuLA4Rr2M_3WI5qhkj0GwgXXF84tWj9bURy7im2CC8Ii_siSBVuTAwwdPkY6z2Y_kO3OZPBidJPgTG81Ge2J-2wu_MWBXlNJtDSHKzRiEeZzCTXw',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCRJPJz73riBiJkg1yOvKr0eavSAgUXlDZBmO7a4-rgHOAb5aGFa9Xhf8Y6ztxcaLjYHWX4QRNie2QzBTNtLLNwHRypTWhl0EcM-1J8q_d4YBRBF8gncx7LlaWdHRlk7MaaIorxcWFopAQnmCo6fObXsrbgYy6qq0tGygy63sK341K3fy_niHMLzL7jToUJrrC3u6G-YbHDO9C00wqYqfR82SRnxPm6SYazvzCq63j7byHYYqqUQA',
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
    imageUrl: mockProvider.avatarUrl ?? '',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCFmpLXvecKbENV6y5xoxMZoPChJBjpfcAiVnSHczuIFppwEjn6y_8cyePMBPctD5Be5OZd-wap8WW5sbAujwoLzZle3GDdaptz2fB7Tw6N0byQRmsvzoBVEFpbfA7QLTNEBPT18cuDAMxW3c9kEX_bCV0nVmH0jaonQWbgLAyO2HS9lsYN3EWFvBuqwuSvAfNCWf6utNi3p4DHSZ6zBIl4sPR4EEQl5iJfk4zv9Fy3nIXCP0j0',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC_Sld4dQfpAS__lybgrTjwXu0ze856FAx8-pEAKJ5I32Qo-71dJ9YQrj1ovZ2GyOddyoq5aXDMAbb3XfGMPVoIjAnAxBZGxDPPULQYYiRMmnBvQJ5Fbp_xiYD6rQCWSDySwxXdPaC68uvtnTRg2UxXMoA3pEl3WyeDIBZ_8sZ1WRsRJUWOmzORkPo9F4aMKqw1ndPF9gosRzkHcHimX7sRLBzIUzGPQW4wHG5-B4iKqbjKQA4',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBwiPFvKmjof4eJx484N5A2-el3m2dX5zEOp3hKUwefDYFFO3Y7Zi4u2EW4MT4tsJNgK9mkXAMXfUIOvLuVel7OZ7PwcQq2I5jVFMAloLAw-TfIlQSnJlgE4I0koT9Hy4rHnZCZK2dqMCtDl-aL24AQfGT0BE_VTK8woHlXKkXQ-BvZZIUGFp_nf1hh4iqR5pnaOb8_PDZDfSzynXhJ28Rhlm1-hhsK-z6oFAZTEGsKm-cA_a01',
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
