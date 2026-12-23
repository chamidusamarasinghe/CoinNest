// AlertBox: shows a status or warning message box.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
import Icon from './Icon';

export default function AlertBox({ title, text, warning = false }) {
  const backgroundColor = warning ? COLORS.lightOrange : COLORS.lightBlue;
  const accentColor = warning ? COLORS.warning : COLORS.primary;
  const iconName = warning ? 'alert-circle-outline' : 'check-circle-outline';

  return (
    <View style={[styles.box, { backgroundColor, borderLeftColor: accentColor }]}>
      <Icon name={iconName} size={22} color={accentColor} />
      <View style={styles.content}>
        {title ? <Text style={[styles.title, { color: accentColor }]}>{title}</Text> : null}
        {text ? <Text style={styles.text}>{text}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 12,
    borderRadius: 12,
    borderLeftWidth: 4,
    marginTop: 8,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  text: {
    fontSize: 14,
    color: COLORS.text,
  },
});
