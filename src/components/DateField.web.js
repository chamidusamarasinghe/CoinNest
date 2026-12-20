// DateField for the browser. It uses the browser's own calendar and clock.
// Expo picks this file automatically when the app runs in a browser.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';

export default function DateField({ label, value, onChange, error, mode = 'date' }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <input
        type={mode}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onClick={(event) => event.target.showPicker()}
        style={{ ...inputStyle, borderColor: error ? COLORS.expense : COLORS.border }}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

// Normal CSS style, because <input> is a browser element
const inputStyle = {
  backgroundColor: COLORS.field,
  borderWidth: 1,
  borderStyle: 'solid',
  borderRadius: 12,
  padding: 12,
  fontSize: 16,
  fontFamily: 'Arial, sans-serif',
  color: COLORS.text,
};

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
  error: {
    color: COLORS.expense,
    fontSize: 13,
    marginTop: 4,
  },
});
