import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme, spacing, radius } from '../theme/theme';

export default function Card({ number, title, statement, children }) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.numberCircle}>
          <Text style={styles.numberTxt}>{number}</Text>
        </View>
        <Text style={styles.title}>{title}</Text>
      </View>

      {statement ? <Text style={styles.statement}>{statement}</Text> : null}

      <View style={styles.body}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: theme.cardBorder,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  numberCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: theme.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  numberTxt: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 13,
  },
  title: {
    color: theme.text,
    fontWeight: '700',
    fontSize: 15,
    flexShrink: 1,
  },
  statement: {
    color: theme.subtext,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: spacing.sm,
  },
  body: {
    gap: spacing.sm,
  },
});
