import type { TimeSlot } from '@/src/types/availability';

export type TimeSlotValidation =
  | { valid: true }
  | { valid: false; message: string };

export function parseTimeToMinutes(time: string): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  if (!match) {
    return null;
  }

  return Number(match[1]) * 60 + Number(match[2]);
}

export function formatTime12Hour(time: string): string {
  const minutes = parseTimeToMinutes(time);
  if (minutes === null) {
    throw new RangeError(`Invalid time: ${time}`);
  }

  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const period = hour >= 12 ? 'PM' : 'AM';
  const hour12 = (hour % 12) || 12;
  return `${String(hour12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${period}`;
}

export function formatTimeRange(
  slot: Pick<TimeSlot, 'startTime' | 'endTime'>,
): string {
  return `${formatTime12Hour(slot.startTime)} – ${formatTime12Hour(slot.endTime)}`;
}

export function sortTimeSlots(slots: readonly TimeSlot[]): TimeSlot[] {
  return [...slots].sort((first, second) => {
    return (
      (parseTimeToMinutes(first.startTime) ?? 0) -
      (parseTimeToMinutes(second.startTime) ?? 0)
    );
  });
}

export function validateTimeSlot(
  startTime: string,
  endTime: string,
  existingSlots: readonly TimeSlot[],
): TimeSlotValidation {
  if (!startTime || !endTime) {
    return { valid: false, message: 'Please select both a start and end time.' };
  }

  const start = parseTimeToMinutes(startTime);
  const end = parseTimeToMinutes(endTime);
  if (start === null || end === null) {
    return { valid: false, message: 'Choose a valid start and end time.' };
  }

  if (end <= start) {
    return { valid: false, message: 'End time must be after start time.' };
  }

  if (
    existingSlots.some(
      (slot) => slot.startTime === startTime && slot.endTime === endTime,
    )
  ) {
    return { valid: false, message: 'This time slot already exists.' };
  }

  const overlaps = existingSlots.some((slot) => {
    const existingStart = parseTimeToMinutes(slot.startTime);
    const existingEnd = parseTimeToMinutes(slot.endTime);
    return (
      existingStart !== null &&
      existingEnd !== null &&
      start < existingEnd &&
      end > existingStart
    );
  });

  if (overlaps) {
    return {
      valid: false,
      message: 'This slot overlaps with an existing time slot.',
    };
  }

  return { valid: true };
}
