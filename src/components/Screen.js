// Screen: standard scrollable page with a Header and padded content area.

import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
import Header from './Header';

export default function Screen({ title, subtitle, onBack, logo, headerRight, children }) {
  return (
    <ScrollView style={styles.screen} keyboardShouldPersistTaps="handled">
      <Header title={title} subtitle={subtitle} onBack={onBack} logo={logo}>
        {headerRight}
      </Header>
      <View style={styles.content}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
  },
});
