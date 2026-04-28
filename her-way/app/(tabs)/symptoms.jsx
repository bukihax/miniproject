import { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePhase } from '../../context/PhaseContext';
import { colors, spacing, radius, cardShadow } from '../../constants/theme';
import { dateKey } from '../../utils/phaseEngine';

const SYMPTOMS = [
  { id: 'cramps',     label: 'Cramps',          icon: '🌀' },
  { id: 'headaches',  label: 'Headaches',        icon: '🤯' },
  { id: 'breastSore', label: 'Breast Soreness',  icon: '💜' },
  { id: 'fatigue',    label: 'Fatigue',          icon: '😴' },
  { id: 'mood',       label: 'Mood',             icon: '🌊' },
  { id: 'bloating',   label: 'Bloating',         icon: '🎈' },
  { id: 'acne',       label: 'Acne',             icon: '✨' },
];

function painFace(value) {
  if (value === 0) return { face: '😊', color: '#4CAF50', label: 'None' };
  if (value <= 2)  return { face: '🙂', color: '#8BC34A', label: 'Mild' };
  if (value <= 4)  return { face: '😐', color: '#FFC107', label: 'Moderate' };
  if (value <= 6)  return { face: '😟', color: '#FF9800', label: 'Severe' };
  if (value <= 8)  return { face: '😣', color: '#F44336', label: 'Very Severe' };
  return              { face: '😭', color: '#B71C1C', label: 'Worst' };
}

const todayKey = () => `@symptoms:${dateKey()}`;

export default function SymptomsScreen() {
  const { phaseData } = usePhase();
  const [values, setValues] = useState(Object.fromEntries(SYMPTOMS.map((s) => [s.id, 0])));

  useEffect(() => {
    AsyncStorage.getItem(todayKey()).then((stored) => {
      if (stored) setValues(JSON.parse(stored));
    });
  }, []);

  const handleChange = useCallback(async (id, value) => {
    const rounded = Math.round(value);
    const next = { ...values, [id]: rounded };
    setValues(next);
    await AsyncStorage.setItem(todayKey(), JSON.stringify(next));
  }, [values]);

  const highSymptoms = SYMPTOMS.filter((s) => values[s.id] >= 6);
  const avgScore = Math.round(SYMPTOMS.reduce((sum, s) => sum + values[s.id], 0) / SYMPTOMS.length);
  const avgPain = painFace(avgScore);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Symptoms</Text>
      <Text style={styles.subtitle}>How are you feeling today?</Text>

      <View style={[styles.legendCard, cardShadow()]}>
        <Text style={styles.legendTitle}>Pain Scale Reference</Text>
        <View style={styles.legendRow}>
          {[0, 2, 4, 6, 8, 10].map((v) => {
            const p = painFace(v);
            return (
              <View key={v} style={styles.legendItem}>
                <Text style={styles.legendFace}>{p.face}</Text>
                <Text style={[styles.legendNum, { color: p.color }]}>{v}</Text>
                <Text style={styles.legendLabel}>{p.label.split(' ')[0]}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={[styles.summaryCard, { borderLeftColor: avgPain.color }, cardShadow()]}>
        <Text style={styles.summaryFace}>{avgPain.face}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.summaryTitle}>Today's average: {avgPain.label}</Text>
          <Text style={styles.summaryText}>
            {highSymptoms.length > 0 ? `High: ${highSymptoms.map((s) => s.label).join(', ')}` : 'No severe symptoms logged'}
          </Text>
        </View>
        <Text style={[styles.summaryScore, { color: avgPain.color }]}>{avgScore}</Text>
      </View>

      {SYMPTOMS.map((symptom) => (
        <SymptomCard
          key={symptom.id}
          symptom={symptom}
          value={values[symptom.id]}
          onChange={(v) => handleChange(symptom.id, v)}
        />
      ))}
    </ScrollView>
  );
}

function SymptomCard({ symptom, value, onChange }) {
  const pain = painFace(value);
  return (
    <View style={[styles.card, cardShadow()]}>
      <View style={styles.cardTop}>
        <Text style={styles.symptomIconLeft}>{symptom.icon}</Text>
        <Text style={styles.symptomLabel}>{symptom.label}</Text>
        <View style={{ flex: 1 }} />
        <Text style={styles.painFace}>{pain.face}</Text>
        <Text style={[styles.painValue, { color: pain.color }]}>{value}</Text>
      </View>
      <Text style={[styles.painLabel, { color: pain.color }]}>{pain.label}</Text>
      <Slider
        style={styles.slider}
        minimumValue={0} maximumValue={10} step={1} value={value}
        onValueChange={onChange}
        minimumTrackTintColor={pain.color}
        maximumTrackTintColor={colors.border}
        thumbTintColor={pain.color}
      />
      <View style={styles.scaleRow}>
        {[0, 2, 4, 6, 8, 10].map((n) => (
          <Text key={n} style={[styles.scaleMark, n <= value && { color: pain.color }]}>{n}</Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingTop: 56, paddingBottom: 40, gap: spacing.md },
  title: { fontFamily: 'DancingScript_700Bold', fontSize: 38, color: colors.hotPink },
  subtitle: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.subtext },
  legendCard: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, gap: spacing.sm },
  legendTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: colors.text },
  legendRow: { flexDirection: 'row', justifyContent: 'space-between' },
  legendItem: { alignItems: 'center', gap: 2 },
  legendFace: { fontSize: 20 },
  legendNum: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  legendLabel: { fontFamily: 'Inter_400Regular', fontSize: 9, color: colors.subtext },
  summaryCard: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderLeftWidth: 4 },
  summaryFace: { fontSize: 36 },
  summaryTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.text },
  summaryText: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.subtext, marginTop: 2 },
  summaryScore: { fontFamily: 'DancingScript_700Bold', fontSize: 34 },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, gap: spacing.xs },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  symptomIconLeft: { fontSize: 22 },
  symptomLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: colors.text },
  painFace: { fontSize: 24 },
  painValue: { fontFamily: 'DancingScript_700Bold', fontSize: 26, minWidth: 28, textAlign: 'right' },
  painLabel: { fontFamily: 'Inter_400Regular', fontSize: 12, marginLeft: 30 },
  slider: { width: '100%', height: 36 },
  scaleRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10 },
  scaleMark: { fontFamily: 'Inter_400Regular', fontSize: 10, color: colors.border },
});
