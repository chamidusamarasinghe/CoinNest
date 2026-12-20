// Icon: one small line icon. All icons in the app use this component.

import React from 'react';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import COLORS from '../constants/colors';

export default function Icon({ name, size = 20, color = COLORS.primary }) {
  return <MaterialCommunityIcons name={name} size={size} color={color} />;
}
