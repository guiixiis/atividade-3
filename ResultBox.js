import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme, spacing, radius } from '../theme/theme';

export default function ResultBox({ label = 'Resultado', value }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>▶ {label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: theme.accentSoft,
    borderRadius: radius.sm,
    borderLeftWidth: 3,
    borderLeftColor: theme.success,
    padding: spacing.sm,
  },
  label: {
    color: theme.success,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 2,
    letterSpacing: 0.5,
  },
  value: {
    color: theme.text,
    fontSize: 13,
    fontFamily: 'monospace',
  },
});
