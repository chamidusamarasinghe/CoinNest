// Header: the title at the top of each screen.
// onBack (optional) shows a back arrow. children (optional) show on the right side.

import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
import Icon from './Icon';

export default function Header({ title, subtitle, onBack, logo, children }) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <TouchableOpacity style={styles.back} onPress={onBack} accessibilityLabel="Back">
          <Icon name="arrow-left" size={22} color={COLORS.text} />
        </TouchableOpacity>
      ) : logo ? (
        <Image source={logo} style={styles.logo} />
      ) : null}
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 50, // space for the phone status bar
    paddingBottom: 18,
    backgroundColor: COLORS.primaryDark,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  back: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
  },
  texts: {
    flex: 1,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.primaryLight,
  },
});
