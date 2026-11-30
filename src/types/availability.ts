export type Provider = {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  location: string;
  experienceYears: number;
  avatarUrl?: string;
};

export type TimeSlot = {
  id: string;
  startTime: string;
  endTime: string;
};

export type AvailabilityByDate = Record<string, TimeSlot[]>;
