// DateField: tap it to pick a date from a calendar (or a time from a clock).
// This file is used on the phone. The browser uses DateField.web.js.
// mode "date" gives text like "2026-12-17". mode "time" gives "09:30".

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import DateTimePicker from '@expo/ui/community/datetime-picker';
import COLORS from '../constants/colors';
import { toDateText, toTimeText } from '../utils/helpers';
import Icon from './Icon';

export default function DateField({ label, value, onChange, error, mode = 'date' }) {
  const [show, setShow] = useState(false);

  // Change the saved text into a Date for the picker (empty = now)
  let pickerDate = new Date();
  if (value && mode === 'date') pickerDate = new Date(value + 'T00:00:00');
  if (value && mode === 'time') pickerDate = new Date(`${toDateText(new Date())}T${value}:00`);

  function handlePick(event, date) {
    setShow(false);
    onChange(mode === 'date' ? toDateText(date) : toTimeText(date));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={[styles.box, error ? styles.boxError : null]}
        onPress={() => setShow(true)}
      >
        <Icon name={mode === 'date' ? 'calendar-outline' : 'clock-outline'} color={COLORS.teal} />
        <Text style={value ? styles.value : styles.placeholder}>{value || `Select ${mode}`}</Text>
      </TouchableOpacity>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {show ? (
        <DateTimePicker
          value={pickerDate}
          mode={mode}
          presentation="dialog"
          onValueChange={handlePick}
          onDismiss={() => setShow(false)}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 5,
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.field,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 13,
  },
  boxError: {
    borderColor: COLORS.expense,
  },
  value: {
    fontSize: 16,
    color: COLORS.text,
  },
  placeholder: {
    fontSize: 16,
    color: COLORS.grey,
  },
  error: {
    color: COLORS.expense,
    fontSize: 13,
    marginTop: 4,
  },
});
