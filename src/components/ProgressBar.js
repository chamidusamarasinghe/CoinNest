// ProgressBar: shows a percentage (0 to 100) as a colored bar.

import React from 'react';
import { View, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';

export default function ProgressBar({ percent, color = COLORS.teal }) {
  // Do not let the bar go over 100%
  const width = Math.min(percent, 100);

  return (
    <View style={styles.background}>
      <View style={[styles.fill, { width: `${width}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    height: 10,
    backgroundColor: COLORS.lightBlue,
    borderRadius: 5,
    marginVertical: 8,
  },
  fill: {
    height: 10,
    borderRadius: 5,
  },
});
