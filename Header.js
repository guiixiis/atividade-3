import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme, spacing, radius } from '../theme/theme';

export default function Header({ title, subtitle, badge, onBack }) {
  return (
    <View style={styles.wrapper}>
      {onBack ? (
        <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.7}>
          <Text style={styles.backTxt}>‹ Voltar</Text>
        </TouchableOpacity>
      ) : null}

      {badge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeTxt}>{badge}</Text>
        </View>
      ) : null}

      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}

      <View style={styles.underline} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingTop: 54,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    backgroundColor: theme.bgAlt,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  backBtn: {
    alignSelf: 'flex-start',
    marginBottom: spacing.sm,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
    backgroundColor: theme.accentSoft,
  },
  backTxt: {
    color: theme.accent,
    fontWeight: '600',
    fontSize: 13,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: theme.accent2,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.pill,
    marginBottom: spacing.sm,
  },
  badgeTxt: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  title: {
    color: theme.text,
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    color: theme.subtext,
    fontSize: 13,
    marginTop: 4,
  },
  underline: {
    marginTop: spacing.md,
    height: 3,
    width: 46,
    backgroundColor: theme.accent,
    borderRadius: radius.pill,
  },
});
