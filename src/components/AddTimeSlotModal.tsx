import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, ChevronDown, X } from 'lucide-react-native';

import type { TimeSlot } from '@/src/types/availability';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';
import { formatDateLabel } from '@/src/utils/dates';
import { formatTime12Hour, validateTimeSlot } from '@/src/utils/time';

type TimeField = 'start' | 'end';

type AddTimeSlotModalProps = {
  dateKey: string;
  existingSlots: readonly TimeSlot[];
  visible: boolean;
  onClose: () => void;
  onSave: (slot: TimeSlot) => void;
};

const TIME_OPTIONS = Array.from({ length: 21 }, (_, index) => {
  const minutes = 8 * 60 + index * 30;
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
});

let slotSequence = 0;

function createSlotId(): string {
  slotSequence += 1;
  return `slot-${Date.now()}-${slotSequence}`;
}

export function AddTimeSlotModal({
  dateKey,
  existingSlots,
  visible,
  onClose,
  onSave,
}: AddTimeSlotModalProps) {
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [activeField, setActiveField] = useState<TimeField>('start');
  const [errorMessage, setErrorMessage] = useState('');
  const submittedRef = useRef(false);
  const dateLabel = useMemo(() => formatDateLabel(dateKey), [dateKey]);

  useEffect(() => {
    if (visible) {
      submittedRef.current = false;
      setStartTime('');
      setEndTime('');
      setActiveField('start');
      setErrorMessage('');
    }
  }, [visible]);

  const chooseTime = (time: string) => {
    if (activeField === 'start') {
      setStartTime(time);
      setActiveField('end');
    } else {
      setEndTime(time);
    }
    setErrorMessage('');
  };

  const submit = () => {
    if (submittedRef.current) {
      return;
    }

    const validation = validateTimeSlot(startTime, endTime, existingSlots);
    if (!validation.valid) {
      setErrorMessage(validation.message);
      return;
    }

    submittedRef.current = true;
    onSave({
      id: createSlotId(),
      startTime,
      endTime,
    });
  };

  const selectedTime = activeField === 'start' ? startTime : endTime;

  return (
    <Modal
      animationType="slide"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <View style={styles.overlay}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close add time slot"
          onPress={onClose}
          style={StyleSheet.absoluteFill}
        />
        <SafeAreaView edges={['bottom']} style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.heading}>
            <View style={styles.headingCopy}>
              <Text style={styles.title}>Add time slot</Text>
              <Text style={styles.subtitle}>{dateLabel}</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close add time slot"
              hitSlop={8}
              onPress={onClose}
              style={styles.closeButton}
            >
              <X size={20} color={colors.text} />
            </Pressable>
          </View>

          <View style={styles.fields}>
            <TimeFieldButton
              active={activeField === 'start'}
              label="Start time"
              value={startTime}
              onPress={() => {
                setActiveField('start');
                setErrorMessage('');
              }}
            />
            <TimeFieldButton
              active={activeField === 'end'}
              label="End time"
              value={endTime}
              onPress={() => {
                setActiveField('end');
                setErrorMessage('');
              }}
            />
          </View>

          <View style={styles.optionHeader}>
            <Text style={styles.optionTitle}>
              Choose {activeField === 'start' ? 'a start' : 'an end'} time
            </Text>
            {selectedTime ? (
              <Text style={styles.selectedTime}>
                {formatTime12Hour(selectedTime)}
              </Text>
            ) : null}
          </View>

          <FlatList
            data={TIME_OPTIONS}
            keyExtractor={(item) => item}
            numColumns={3}
            columnWrapperStyle={styles.optionRow}
            contentContainerStyle={styles.options}
            style={styles.optionList}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = item === selectedTime;
              return (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={formatTime12Hour(item)}
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => chooseTime(item)}
                  style={[
                    styles.timeOption,
                    isSelected && styles.selectedTimeOption,
                  ]}
                >
                  <Text
                    style={[
                      styles.timeOptionText,
                      isSelected && styles.selectedTimeOptionText,
                    ]}
                  >
                    {formatTime12Hour(item)}
                  </Text>
                  {isSelected ? (
                    <Check size={15} color={colors.onSageTint} />
                  ) : null}
                </Pressable>
              );
            }}
          />

          {errorMessage ? (
            <View accessibilityLiveRegion="polite" style={styles.errorBanner}>
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          ) : null}

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              onPress={onClose}
              style={[styles.actionButton, styles.cancelButton]}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={submit}
              style={[styles.actionButton, styles.saveButton]}
            >
              <Text style={styles.saveText}>Save slot</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

type TimeFieldButtonProps = {
  active: boolean;
  label: string;
  value: string;
  onPress: () => void;
};

function TimeFieldButton({
  active,
  label,
  value,
  onPress,
}: TimeFieldButtonProps) {
  const parsedValue = value ? formatTime12Hour(value) : '';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}${parsedValue ? `, ${parsedValue}` : ', not selected'}`}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.field, active && styles.activeField]}
    >
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.fieldValueRow}>
        <Text style={[styles.fieldValue, !value && styles.placeholder]}>
          {parsedValue || 'Select'}
        </Text>
        <ChevronDown
          size={16}
          color={active ? colors.onSageTint : colors.secondaryText}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: 'rgba(23, 28, 23, 0.42)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    gap: spacing.lg,
    maxHeight: '90%',
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.md,
  },
  handle: {
    alignSelf: 'center',
    backgroundColor: colors.border,
    borderRadius: radii.full,
    height: 4,
    width: 40,
  },
  heading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headingCopy: {
    gap: spacing.xs,
  },
  title: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 18,
  },
  subtitle: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 13,
  },
  closeButton: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.full,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  fields: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  field: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    flex: 1,
    gap: spacing.xs,
    minHeight: 70,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  activeField: {
    backgroundColor: colors.sageTint,
    borderColor: colors.deepSage,
  },
  fieldLabel: {
    color: colors.secondaryText,
    fontFamily: typefaces.medium,
    fontSize: 11,
  },
  fieldValueRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  fieldValue: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 14,
  },
  placeholder: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
  },
  optionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: -spacing.sm,
  },
  optionTitle: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 13,
  },
  selectedTime: {
    color: colors.onSageTint,
    fontFamily: typefaces.medium,
    fontSize: 12,
  },
  optionList: {
    flexGrow: 0,
    maxHeight: 220,
  },
  options: {
    paddingBottom: spacing.xs,
  },
  optionRow: {
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  timeOption: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.xs,
    justifyContent: 'center',
    minHeight: 42,
    width: '31.5%',
  },
  selectedTimeOption: {
    backgroundColor: colors.sageTint,
    borderColor: colors.deepSage,
  },
  timeOptionText: {
    color: colors.text,
    fontFamily: typefaces.medium,
    fontSize: 11,
  },
  selectedTimeOptionText: {
    color: colors.onSageTint,
    fontFamily: typefaces.semibold,
  },
  errorBanner: {
    backgroundColor: colors.errorContainer,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  errorText: {
    color: colors.onErrorContainer,
    fontFamily: typefaces.medium,
    fontSize: 12,
    lineHeight: 18,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  actionButton: {
    alignItems: 'center',
    borderRadius: radii.full,
    flex: 1,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: spacing.lg,
  },
  cancelButton: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  saveButton: {
    backgroundColor: colors.text,
  },
  cancelText: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 13,
  },
  saveText: {
    color: colors.white,
    fontFamily: typefaces.semibold,
    fontSize: 13,
  },
});
