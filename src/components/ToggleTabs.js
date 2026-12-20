// ToggleTabs: the big Expense / Income switch. Only one side is selected.

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
import Icon from './Icon';

// Each option has: value, title, icon and color
export default function ToggleTabs({ options, selected, onSelect }) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const active = option.value === selected;
        const color = active ? option.color : COLORS.grey;
        return (
          <TouchableOpacity
            key={option.value}
            style={[styles.tab, active && styles.activeTab]}
            onPress={() => onSelect(option.value)}
          >
            <Icon name={option.icon} color={color} />
            <Text style={[styles.text, { color }]}>{option.title}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: COLORS.lightBlue,
    borderRadius: 14,
    padding: 4,
    marginBottom: 14,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    padding: 12,
    borderRadius: 11,
  },
  activeTab: {
    backgroundColor: COLORS.white,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
