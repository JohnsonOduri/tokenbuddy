import type { ImageSource } from 'expo-image';

export type MockImageSource = number | ImageSource;

export type Provider = {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  location: string;
  experienceYears: number;
  avatarSource?: MockImageSource;
};

export type TimeSlot = {
  id: string;
  startTime: string;
  endTime: string;
};

export type AvailabilityByDate = Record<string, TimeSlot[]>;

export type Hospital = {
  id: string;
  name: string;
  imageSource: MockImageSource;
  address: string;
  neighbourhood: string;
  distanceKm: number;
  rating: number;
  reviewCount: string;
  doctorCount: number;
  specialties: string[];
  doctorIds: string[];
  description: string;
};

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  imageSource: MockImageSource;
  hospitalId: string;
  experienceYears: number;
  patientsTreated: string;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  qualification: string;
  languages: string[];
  about: string;
};

export type Patient = {
  name: string;
  location: string;
  email: string;
  avatarUrl: string;
};

export type AppointmentStatus = 'confirmed' | 'completed' | 'cancelled';

export type Appointment = {
  id: string;
  doctorId: string;
  hospitalId: string;
  date: string;
  startTime: string;
  endTime: string;
  consultationFee: number;
  status: AppointmentStatus;
  bookingReference: string;
};

export type BookingDraft = {
  doctorId: string;
  date: string;
  startTime: string;
  endTime: string;
};
