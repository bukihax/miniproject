import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, Easing,
} from 'react-native-reanimated';
import { colors, spacing, radius } from '../constants/theme';

const STORAGE_KEY = '@cycle_tracker:last_period_start';

export default function OnboardingScreen() {
  const [date, setDate] = useState(new Date());
  const [picked, setPicked] = useState(false);
  const [showPicker, setShowPicker] = useState(false);

  const cardScale = useSharedValue(1);
  const cardStyle = useAnimatedStyle(() => ({ transform: [{ scale: cardScale.value }] }));

  function onDateChange(_, selected) {
    setShowPicker(Platform.OS === 'ios');
    if (selected) {
      setDate(selected);
      setPicked(true);
      cardScale.value = withTiming(1.02, { duration: 150 }, () => {
        cardScale.value = withTiming(1, { duration: 150 });
      });
    }
  }

  async function handleContinue() {
    await AsyncStorage.setItem(STORAGE_KEY, date.toISOString());
    router.replace('/(tabs)');
  }

  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });

  return (
    <View style={styles.screen}>
      <View style={styles.circleTop} />
      <View style={styles.circleBottom} />

      <View style={styles.content}>
        {/* Header */}
        <Text style={styles.brand}>Her Way</Text>
        <Text style={styles.heading}>When did your{'\n'}last period start?</Text>
        <Text style={styles.sub}>This helps us calculate your current phase and predict your next cycle.</Text>

        {/* Date display card */}
        <Animated.View style={[styles.dateCard, cardStyle, picked && styles.dateCardActive]}>
          <Text style={styles.dateLabel}>First day of last period</Text>
          <Text style={[styles.dateValue, picked && { color: colors.hotPink }]}>
            {formattedDate}
          </Text>
          <TouchableOpacity
            style={[styles.changeDateBtn, picked && { borderColor: colors.hotPink }]}
            onPress={() => setShowPicker(true)}
          >
            <Text style={[styles.changeDateText, picked && { color: colors.hotPink }]}>
              {picked ? 'Change date' : 'Select date'}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Date picker */}
        {(showPicker || Platform.OS === 'ios') && (
          <View style={styles.pickerWrap}>
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              maximumDate={new Date()}
              onChange={onDateChange}
              themeVariant="light"
            />
          </View>
        )}

        {/* Phase preview chips */}
        {picked && (
          <View style={styles.phaseRow}>
            {[
              { label: 'Menstruation', color: '#E8647A' },
              { label: 'Follicular', color: '#4ECDC4' },
              { label: 'Ovulation', color: '#95D86B' },
              { label: 'Luteal', color: '#9B59B6' },
            ].map((p) => (
              <View key={p.label} style={[styles.phaseChip, { borderColor: p.color }]}>
                <Text style={[styles.phaseChipText, { color: p.color }]}>{p.label}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Continue button */}
      <View style={styles.btnWrap}>
        <TouchableOpacity
          style={[styles.btn, !picked && styles.btnDisabled]}
          onPress={handleContinue}
          activeOpacity={picked ? 0.85 : 1}
        >
          <Text style={styles.btnText}>
            {picked ? 'Continue →' : 'Select a date to continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  circleTop: {
    position: 'absolute', top: -80, right: -80,
    width: 240, height: 240, borderRadius: 120,
    backgroundColor: colors.blushPink, opacity: 0.4,
  },
  circleBottom: {
    position: 'absolute', bottom: -60, left: -60,
    width: 200, height: 200, borderRadius: 100,
    backgroundColor: colors.palePink, opacity: 0.5,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: 80,
    gap: spacing.lg,
  },
  brand: {
    fontFamily: 'DancingScript_700Bold',
    fontSize: 32,
    color: colors.hotPink,
  },
  heading: {
    fontFamily: 'DancingScript_700Bold',
    fontSize: 42,
    color: colors.text,
    lineHeight: 50,
  },
  sub: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: colors.subtext,
    lineHeight: 22,
  },
  // Date card
  dateCard: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  dateCardActive: {
    borderColor: colors.blushPink,
  },
  dateLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: colors.subtext,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  dateValue: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 18,
    color: colors.text,
    lineHeight: 26,
  },
  changeDateBtn: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
  },
  changeDateText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: colors.subtext,
  },
  pickerWrap: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  // Phase chips shown after picking
  phaseRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  phaseChip: {
    borderWidth: 1,
    borderRadius: radius.full,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
  },
  phaseChipText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
  },
  // Button
  btnWrap: {
    padding: spacing.lg,
    paddingBottom: 40,
  },
  btn: {
    backgroundColor: colors.hotPink,
    borderRadius: radius.full,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  btnDisabled: {
    backgroundColor: colors.blushPink,
  },
  btnText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: colors.white,
    letterSpacing: 0.5,
  },
});
