import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { theme, spacing, radius } from '../theme/theme';

export default function CodeBlock({ code }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.dotsRow}>
        <View style={[styles.dot, { backgroundColor: '#F87171' }]} />
        <View style={[styles.dot, { backgroundColor: '#FBBF24' }]} />
        <View style={[styles.dot, { backgroundColor: '#34D399' }]} />
      </View>
      <Text style={styles.code}>{code}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#0A0716',
    borderRadius: radius.sm,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: theme.cardBorder,
  },
  dotsRow: {
    flexDirection: 'row',
    marginBottom: spacing.xs,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  code: {
    color: theme.code,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontSize: 12.5,
    lineHeight: 19,
  },
});
