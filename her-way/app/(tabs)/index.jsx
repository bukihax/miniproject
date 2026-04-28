import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Platform, ActivityIndicator } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { usePhase } from '../../context/PhaseContext';
import { colors, spacing, radius, phaseGlow, cardShadow } from '../../constants/theme';
import { PHASES, formatDate } from '../../utils/phaseEngine';
import UterusAnimation from '../../components/UterusAnimation';
import PhaseSpinWheel from '../../components/PhaseWheel';
import CycleRing from '../../components/CycleRing';

export default function HomeScreen() {
  const { phaseData, lastPeriodStart, nextPeriod, updateLastPeriodStart, loading } = usePhase();
  const [showPicker, setShowPicker] = useState(false);
  const [previewPhaseId, setPreviewPhaseId] = useState(null);

  if (loading) {
    return <View style={styles.center}><ActivityIndicator color={colors.hotPink} size="large" /></View>;
  }

  const activePhaseId  = phaseData?.phase?.id ?? 'menstruation';
  const displayPhaseId = previewPhaseId ?? activePhaseId;
  const displayPhase   = PHASES[displayPhaseId];
  const isPreviewing   = previewPhaseId && previewPhaseId !== activePhaseId;

  function onDateChange(_, selectedDate) {
    setShowPicker(Platform.OS === 'ios');
    if (selectedDate) updateLastPeriodStart(selectedDate);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good day 🌸</Text>
          <Text style={styles.title}>Her Way</Text>
        </View>
        <TouchableOpacity
          style={[styles.dateChip, { borderColor: displayPhase.color, backgroundColor: showPicker ? displayPhase.color : 'transparent' }]}
          onPress={() => setShowPicker((prev) => !prev)}
        >
          <Text style={[styles.dateChipText, { color: showPicker ? colors.white : displayPhase.color }]}>
            {showPicker ? '✕  Close' : lastPeriodStart ? `📅 ${formatDate(lastPeriodStart)}` : '📅 Set date'}
          </Text>
        </TouchableOpacity>
      </View>

      {showPicker && (
        <View style={styles.pickerCard}>
          <Text style={styles.pickerLabel}>First day of last period</Text>
          <DateTimePicker
            value={lastPeriodStart ?? new Date()}
            mode="date"
            display={Platform.OS === 'ios' ? 'inline' : 'default'}
            maximumDate={new Date()}
            onChange={onDateChange}
          />
          <TouchableOpacity
            style={[styles.pickerDoneBtn, { backgroundColor: displayPhase.color }]}
            onPress={() => setShowPicker(false)}
          >
            <Text style={styles.pickerDoneText}>Done</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Period date cards */}
      {lastPeriodStart && (
        <View style={styles.dateRow}>
          <View style={[styles.dateCard, { borderLeftColor: colors.menstruation }]}>
            <Text style={styles.dateCardLabel}>Last Period</Text>
            <Text style={[styles.dateCardValue, { color: colors.menstruation }]}>
              {formatDate(lastPeriodStart)}
            </Text>
            <TouchableOpacity onPress={() => setShowPicker(true)}>
              <Text style={styles.dateCardEdit}>Edit</Text>
            </TouchableOpacity>
          </View>
          {nextPeriod && (
            <View style={[styles.dateCard, { borderLeftColor: colors.hotPink }]}>
              <Text style={styles.dateCardLabel}>Next Period</Text>
              <Text style={[styles.dateCardValue, { color: colors.hotPink }]}>
                {formatDate(nextPeriod)}
              </Text>
              <Text style={styles.dateCardSub}>
                {Math.ceil((new Date(nextPeriod) - new Date()) / (1000 * 60 * 60 * 24))} days away
              </Text>
            </View>
          )}
        </View>
      )}

      {phaseData && (
        <View style={[styles.phasePill, { backgroundColor: displayPhase.color }]}>
          <Text style={styles.phasePillIcon}>{displayPhase.icon}</Text>
          <Text style={styles.phasePillText}>{displayPhase.label} · Day {phaseData.dayInPhase}</Text>
          {isPreviewing && (
            <View style={styles.previewBadge}><Text style={styles.previewBadgeText}>Preview</Text></View>
          )}
        </View>
      )}

      {phaseData && (
        <View style={[styles.ringCard, cardShadow()]}>
          <CycleRing cycleDay={phaseData.cycleDay} phaseData={phaseData} nextPeriod={nextPeriod} />
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: displayPhase.color }]}>{phaseData.dayInPhase}</Text>
              <Text style={styles.statLabel}>Day in phase</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: displayPhase.color }]}>{phaseData.daysRemainingInPhase}</Text>
              <Text style={styles.statLabel}>Days left</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: displayPhase.color }]}>{phaseData.cycleDay}</Text>
              <Text style={styles.statLabel}>Cycle day</Text>
            </View>
          </View>
        </View>
      )}

      <View style={[styles.uterusCard, cardShadow()]}>
        <Text style={styles.cardTitle}>What's happening inside</Text>
        <View style={styles.uterusWrap}>
          <UterusAnimation phaseId={displayPhaseId} progress={phaseData?.progress ?? 0} />
        </View>
        <Text style={styles.uterusCaption}>{getUterusCaption(displayPhaseId, phaseData?.dayInPhase ?? 1)}</Text>
        <View style={styles.chipRow}>
          {displayPhase.symptoms.map((s) => (
            <View key={s} style={[styles.chip, { backgroundColor: displayPhase.color + '22', borderColor: displayPhase.color }]}>
              <Text style={[styles.chipText, { color: displayPhase.color }]}>{s}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={[styles.wheelCard, cardShadow()]}>
        <Text style={styles.cardTitle}>Explore phases</Text>
        <Text style={styles.cardSub}>Spin to preview any phase of your cycle</Text>
        {isPreviewing && (
          <TouchableOpacity onPress={() => setPreviewPhaseId(null)} style={styles.resetLink}>
            <Text style={[styles.resetLinkText, { color: displayPhase.color }]}>↩ Return to my phase</Text>
          </TouchableOpacity>
        )}
        <PhaseSpinWheel
          selectedPhaseId={displayPhaseId}
          onPhaseChange={(id) => setPreviewPhaseId(id === activePhaseId ? null : id)}
        />
      </View>
    </ScrollView>
  );
}

function getUterusCaption(phaseId, dayInPhase) {
  return {
    menstruation: `Day ${dayInPhase}: The uterus sheds its lining. Prostaglandins trigger contractions — that's what causes cramps.`,
    follicular: `Day ${dayInPhase}: Estrogen rises and the lining begins to rebuild. Follicles develop in the ovaries.`,
    ovulation: `The dominant follicle releases an egg into the fallopian tube. Your most fertile window.`,
    luteal: `Day ${dayInPhase}: Progesterone thickens the lining, preparing for potential implantation.`,
  }[phaseId] ?? '';
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingTop: 56, paddingBottom: 40, gap: spacing.md },
  center: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.xs },
  greeting: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.subtext },
  title: { fontFamily: 'DancingScript_700Bold', fontSize: 38, color: colors.hotPink, lineHeight: 44 },
  dateChip: { borderWidth: 1.5, borderRadius: radius.full, paddingVertical: 6, paddingHorizontal: 14, marginTop: 8 },
  dateChipText: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  pickerCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.md,
    gap: spacing.sm,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  pickerLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: colors.subtext, textTransform: 'uppercase', letterSpacing: 0.8 },
  pickerDoneBtn: { borderRadius: radius.full, paddingVertical: spacing.sm, alignItems: 'center', marginTop: spacing.xs },
  pickerDoneText: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.white },
  dateRow: { flexDirection: 'row', gap: spacing.sm },
  dateCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderLeftWidth: 4,
    gap: 4,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  dateCardLabel: { fontFamily: 'Inter_400Regular', fontSize: 11, color: colors.subtext, textTransform: 'uppercase', letterSpacing: 0.8 },
  dateCardValue: { fontFamily: 'Inter_600SemiBold', fontSize: 16 },
  dateCardSub: { fontFamily: 'Inter_400Regular', fontSize: 11, color: colors.subtext },
  dateCardEdit: { fontFamily: 'Inter_600SemiBold', fontSize: 11, color: colors.hotPink, marginTop: 2 },
  phasePill: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderRadius: radius.full, paddingVertical: 10, paddingHorizontal: spacing.md, alignSelf: 'flex-start' },
  phasePillIcon: { fontSize: 18 },
  phasePillText: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.white },
  previewBadge: { backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: radius.full, paddingHorizontal: 8, paddingVertical: 2 },
  previewBadgeText: { fontFamily: 'Inter_400Regular', fontSize: 10, color: colors.white },
  ringCard: { backgroundColor: colors.surface, borderRadius: radius.xl, padding: spacing.md, alignItems: 'center', gap: spacing.md },
  statsRow: { flexDirection: 'row', width: '100%', paddingHorizontal: spacing.md },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontFamily: 'DancingScript_700Bold', fontSize: 28 },
  statLabel: { fontFamily: 'Inter_400Regular', fontSize: 11, color: colors.subtext },
  statDivider: { width: 1, backgroundColor: colors.border, marginVertical: 4 },
  uterusCard: { backgroundColor: colors.surface, borderRadius: radius.xl, padding: spacing.md, gap: spacing.sm },
  cardTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: colors.text },
  cardSub: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.subtext },
  uterusWrap: { alignItems: 'center', paddingVertical: spacing.sm },
  uterusCaption: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.subtext, lineHeight: 20, textAlign: 'center' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chip: { borderWidth: 1, borderRadius: radius.full, paddingVertical: 3, paddingHorizontal: 10 },
  chipText: { fontFamily: 'Inter_400Regular', fontSize: 11 },
  wheelCard: { backgroundColor: colors.surface, borderRadius: radius.xl, padding: spacing.md, alignItems: 'center', gap: spacing.xs },
  resetLink: { paddingVertical: 4 },
  resetLinkText: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
});
