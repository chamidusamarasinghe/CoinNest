// SmallButton: a light button with an icon, used for Edit and Delete.
// Give "danger" to make it red.

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
import Icon from './Icon';

export default function SmallButton({ title, icon, onPress, danger }) {
  const color = danger ? COLORS.expense : COLORS.primary;

  return (
    <TouchableOpacity style={[styles.button, danger && styles.danger]} onPress={onPress}>
      <Icon name={icon} size={16} color={color} />
      <Text style={[styles.text, { color }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.field,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  danger: {
    backgroundColor: COLORS.lightRed,
  },
  text: {
    fontSize: 13,
    fontWeight: '600',
  },
});
