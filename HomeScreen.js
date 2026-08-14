import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { theme, spacing, radius } from '../theme/theme';

const BLOCOS = [
  {
    id: 'bloco1',
    numero: '01',
    titulo: 'Template Literals & Destructuring',
    desc: '3 exercícios',
    icone: '{ }',
  },
  {
    id: 'bloco2',
    numero: '02',
    titulo: 'Spread, Rest e Módulos',
    desc: '3 exercícios',
    icone: '...',
  },
  {
    id: 'bloco3',
    numero: '03',
    titulo: 'Métodos de Array',
    desc: '4 exercícios',
    icone: '[ ]',
  },
  {
    id: 'bloco4',
    numero: '04',
    titulo: 'Refatoração ES5 → ES6+ e JSON',
    desc: '3 exercícios',
    icone: '=>',
  },
];

export default function HomeScreen({ onSelect }) {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.kicker}>TURMA · REACT NATIVE</Text>
        <Text style={styles.heroTitle}>Aula 03</Text>
        <Text style={styles.heroSubtitle}>JavaScript ES6+</Text>
        <Text style={styles.heroFoot}>Essencial para React Native</Text>

        <View style={styles.codeStrip}>
          <Text style={styles.codeStripTxt}>
            {'const { nome } = aluno;\nconst ola = `Oi, ${nome}!`;\n// isso é ES6+ 🚀'}
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        <Text style={styles.listLabel}>LISTA DE EXERCÍCIOS</Text>

        {BLOCOS.map((b) => (
          <TouchableOpacity
            key={b.id}
            style={styles.blocoCard}
            activeOpacity={0.8}
            onPress={() => onSelect(b.id)}
          >
            <View style={styles.iconBox}>
              <Text style={styles.iconTxt}>{b.icone}</Text>
            </View>
            <View style={styles.blocoInfo}>
              <Text style={styles.blocoNumero}>BLOCO {b.numero}</Text>
              <Text style={styles.blocoTitulo}>{b.titulo}</Text>
              <Text style={styles.blocoDesc}>{b.desc}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.rodape}>React Native · Prof. Bruno A. Dias</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  hero: {
    paddingTop: 60,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    backgroundColor: theme.bgAlt,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  kicker: {
    color: theme.accent,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: spacing.xs,
  },
  heroTitle: {
    color: theme.text,
    fontSize: 34,
    fontWeight: '800',
  },
  heroSubtitle: {
    color: theme.accent2,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 2,
  },
  heroFoot: {
    color: theme.subtext,
    fontSize: 13,
    marginTop: 4,
  },
  codeStrip: {
    marginTop: spacing.md,
    backgroundColor: '#0A0716',
    borderRadius: radius.sm,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: theme.cardBorder,
  },
  codeStripTxt: {
    color: theme.code,
    fontFamily: 'monospace',
    fontSize: 12,
    lineHeight: 18,
  },
  list: {
    padding: spacing.lg,
    paddingBottom: 40,
  },
  listLabel: {
    color: theme.subtext,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  blocoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: theme.cardBorder,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    backgroundColor: theme.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  iconTxt: {
    color: theme.accent,
    fontWeight: '800',
    fontSize: 13,
  },
  blocoInfo: { flex: 1 },
  blocoNumero: {
    color: theme.accent2,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 2,
  },
  blocoTitulo: {
    color: theme.text,
    fontSize: 15,
    fontWeight: '700',
  },
  blocoDesc: {
    color: theme.subtext,
    fontSize: 12,
    marginTop: 2,
  },
  arrow: {
    color: theme.subtext,
    fontSize: 22,
    marginLeft: spacing.sm,
  },
  rodape: {
    textAlign: 'center',
    color: theme.subtext,
    fontSize: 11,
    marginTop: spacing.lg,
  },
});
