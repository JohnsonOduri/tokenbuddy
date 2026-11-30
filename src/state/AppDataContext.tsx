import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';

import {
  createMockAppointments,
  createMockAvailability,
  getDoctor,
  getDoctorAvailability,
  getHospital,
  mockPatient,
} from '@/src/data/mockProvider';
import type {
  Appointment,
  AvailabilityByDate,
  BookingDraft,
  TimeSlot,
} from '@/src/types/availability';
import { addDays, formatDateKey, startOfDay } from '@/src/utils/dates';

type AppDataContextValue = {
  appointments: Appointment[];
  availabilityByDate: AvailabilityByDate;
  bookingDraft: BookingDraft | null;
  patient: typeof mockPatient;
  addAvailabilitySlot: (dateKey: string, slot: TimeSlot) => void;
  removeAvailabilitySlot: (dateKey: string, slotId: string) => void;
  beginBooking: (doctorId: string) => void;
  updateBooking: (updates: Partial<BookingDraft>) => void;
  createAppointment: () => Appointment | null;
  cancelAppointment: (appointmentId: string) => void;
  getAppointment: (appointmentId: string | undefined) => Appointment | undefined;
};

const AppDataContext = createContext<AppDataContextValue | null>(null);

let appointmentSequence = 0;

function createAppointmentId(): string {
  appointmentSequence += 1;
  return `appointment-${Date.now()}-${appointmentSequence}`;
}

function createBookingReference(): string {
  return `MN-${String(Math.floor(10000 + Math.random() * 90000))}`;
}

export function AppDataProvider({ children }: PropsWithChildren) {
  const [appointments, setAppointments] = useState<Appointment[]>(
    createMockAppointments,
  );
  const [availabilityByDate, setAvailabilityByDate] =
    useState<AvailabilityByDate>(createMockAvailability);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft | null>(null);

  const addAvailabilitySlot = useCallback((dateKey: string, slot: TimeSlot) => {
    setAvailabilityByDate((current) => ({
      ...current,
      [dateKey]: [...(current[dateKey] ?? []), slot],
    }));
  }, []);

  const removeAvailabilitySlot = useCallback(
    (dateKey: string, slotId: string) => {
      setAvailabilityByDate((current) => ({
        ...current,
        [dateKey]: (current[dateKey] ?? []).filter(
          (slot) => slot.id !== slotId,
        ),
      }));
    },
    [],
  );

  const beginBooking = useCallback((doctorId: string) => {
    const today = startOfDay(new Date());
    let firstAvailableDate = addDays(today, 1);
    for (let offset = 1; offset <= 60; offset += 1) {
      const candidate = addDays(today, offset);
      const dateKey = formatDateKey(candidate);
      const slots =
        doctorId === 'arjun-mehta'
          ? availabilityByDate[dateKey] ?? []
          : getDoctorAvailability(doctorId, dateKey);
      const hasOpenSlot =
        candidate.getDay() !== 0 &&
        slots.some(
          (slot) =>
            !appointments.some(
              (appointment) =>
                appointment.status === 'confirmed' &&
                appointment.doctorId === doctorId &&
                appointment.date === dateKey &&
                appointment.startTime === slot.startTime,
            ),
        );
      if (hasOpenSlot) {
        firstAvailableDate = candidate;
        break;
      }
    }
    setBookingDraft({
      doctorId,
      date: formatDateKey(firstAvailableDate),
      startTime: '',
      endTime: '',
    });
  }, [appointments, availabilityByDate]);

  const updateBooking = useCallback((updates: Partial<BookingDraft>) => {
    setBookingDraft((current) => (current ? { ...current, ...updates } : null));
  }, []);

  const createAppointment = useCallback(() => {
    if (!bookingDraft?.startTime || !bookingDraft.endTime) {
      return null;
    }

    const doctor = getDoctor(bookingDraft.doctorId);
    const hospital = doctor ? getHospital(doctor.hospitalId) : undefined;
    if (!doctor || !hospital) {
      return null;
    }
    const availableSlots =
      doctor.id === 'arjun-mehta'
        ? availabilityByDate[bookingDraft.date] ?? []
        : [];
    const matchingSlot = availableSlots.find(
      (slot) =>
        slot.startTime === bookingDraft.startTime &&
        slot.endTime === bookingDraft.endTime,
    );
    if (
      doctor.id === 'arjun-mehta'
        ? !matchingSlot
        : !getDoctorAvailability(doctor.id, bookingDraft.date).some(
            (slot) =>
              slot.startTime === bookingDraft.startTime &&
              slot.endTime === bookingDraft.endTime,
          )
    ) {
      return null;
    }
    const timeSlotAlreadyBooked = appointments.some(
      (appointment) =>
        appointment.status === 'confirmed' &&
        appointment.doctorId === doctor.id &&
        appointment.date === bookingDraft.date &&
        appointment.startTime === bookingDraft.startTime,
    );
    if (timeSlotAlreadyBooked) {
      return null;
    }

    const appointment: Appointment = {
      id: createAppointmentId(),
      doctorId: doctor.id,
      hospitalId: hospital.id,
      date: bookingDraft.date,
      startTime: bookingDraft.startTime,
      endTime: bookingDraft.endTime,
      consultationFee: doctor.consultationFee,
      status: 'confirmed',
      bookingReference: createBookingReference(),
    };

    setAppointments((current) => [appointment, ...current]);
    setBookingDraft(null);
    return appointment;
  }, [appointments, availabilityByDate, bookingDraft]);

  const cancelAppointment = useCallback((appointmentId: string) => {
    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === appointmentId
          ? { ...appointment, status: 'cancelled' }
          : appointment,
      ),
    );
  }, []);

  const getAppointment = useCallback(
    (appointmentId: string | undefined) =>
      appointments.find((appointment) => appointment.id === appointmentId),
    [appointments],
  );

  const value = useMemo(
    () => ({
      appointments,
      availabilityByDate,
      bookingDraft,
      patient: mockPatient,
      addAvailabilitySlot,
      removeAvailabilitySlot,
      beginBooking,
      updateBooking,
      createAppointment,
      cancelAppointment,
      getAppointment,
    }),
    [
      appointments,
      availabilityByDate,
      bookingDraft,
      addAvailabilitySlot,
      removeAvailabilitySlot,
      beginBooking,
      updateBooking,
      createAppointment,
      cancelAppointment,
      getAppointment,
    ],
  );

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData(): AppDataContextValue {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within AppDataProvider.');
  }
  return context;
}
