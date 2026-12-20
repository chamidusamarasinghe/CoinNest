// ChipRow: a row of small round buttons.
// Used for categories, the list filter and the quick amounts.

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';

export default function ChipRow({ options, selected, onSelect }) {
  return (
    <View style={styles.row}>
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          style={[styles.chip, option === selected && styles.activeChip]}
          onPress={() => onSelect(option)}
        >
          <Text style={[styles.text, option === selected && styles.activeText]}>{option}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: COLORS.lightBlue,
  },
  activeChip: {
    backgroundColor: COLORS.primary,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  activeText: {
    color: COLORS.white,
  },
});
