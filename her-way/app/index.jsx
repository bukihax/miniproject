import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, {
  useSharedValue, useAnimatedStyle,
  withTiming, withDelay, withSpring, Easing,
} from 'react-native-reanimated';
import { colors, spacing, radius, cardShadow } from '../constants/theme';

const { width } = Dimensions.get('window');
const STORAGE_KEY = '@cycle_tracker:last_period_start';

export default function WelcomeScreen() {
  const [isNew, setIsNew] = useState(null);

  const titleY       = useSharedValue(40);
  const titleOpacity = useSharedValue(0);
  const card1X       = useSharedValue(-width);
  const card2X       = useSharedValue(width);
  const btnScale     = useSharedValue(0.8);
  const btnOpacity   = useSharedValue(0);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((val) => {
      if (val) {
        router.replace('/(tabs)');
      } else {
        setIsNew(true);
        titleOpacity.value = withTiming(1, { duration: 700 });
        titleY.value = withTiming(0, { duration: 700, easing: Easing.out(Easing.back(1.2)) });
        card1X.value = withDelay(300, withSpring(0, { damping: 16 }));
        card2X.value = withDelay(450, withSpring(0, { damping: 16 }));
        btnOpacity.value = withDelay(700, withTiming(1, { duration: 500 }));
        btnScale.value = withDelay(700, withSpring(1, { damping: 14 }));
      }
    });
  }, []);

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleY.value }],
  }));
  const card1Style = useAnimatedStyle(() => ({ transform: [{ translateX: card1X.value }] }));
  const card2Style = useAnimatedStyle(() => ({ transform: [{ translateX: card2X.value }] }));
  const btnStyle   = useAnimatedStyle(() => ({
    opacity: btnOpacity.value,
    transform: [{ scale: btnScale.value }],
  }));

  if (isNew === null) return null;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      <View style={styles.topBar}>
        <View>
          <Text style={styles.topLabel}>Welcome to</Text>
          <Animated.Text style={[styles.brandName, titleStyle]}>Her Way</Animated.Text>
        </View>
        <View style={styles.avatarWrap}>
          <View style={styles.avatarPlaceholder}>
            <Text style={{ fontSize: 18 }}>🌸</Text>
          </View>
        </View>
      </View>

      <Animated.View style={[styles.heroBanner, cardShadow(), card1Style]}>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Know Your Cycle,{'\n'}Know Yourself</Text>
          <Text style={styles.heroSub}>Track phases · Log symptoms · Eat well</Text>
        </View>
        <View style={styles.heroCircle1} />
        <View style={styles.heroCircle2} />
        <Text style={styles.heroEmoji}>🌺</Text>
      </Animated.View>

      <Text style={styles.sectionLabel}>What you'll track</Text>

      <View style={styles.cardRow}>
        <Animated.View style={[styles.featureCard, cardShadow(), card1Style]}>
          <Text style={styles.featureIcon}>🩸</Text>
          <Text style={styles.featureTitle}>Phases</Text>
          <Text style={styles.featureSub}>Menstruation → Luteal</Text>
        </Animated.View>
        <Animated.View style={[styles.featureCard, cardShadow(), card2Style]}>
          <Text style={styles.featureIcon}>📊</Text>
          <Text style={styles.featureTitle}>Symptoms</Text>
          <Text style={styles.featureSub}>Daily pain & mood logs</Text>
        </Animated.View>
      </View>

      <View style={styles.cardRow}>
        <Animated.View style={[styles.featureCard, cardShadow(), card2Style]}>
          <Text style={styles.featureIcon}>🥗</Text>
          <Text style={styles.featureTitle}>Nutrition</Text>
          <Text style={styles.featureSub}>Phase-matched foods</Text>
        </Animated.View>
        <Animated.View style={[styles.featureCard, cardShadow(), card1Style]}>
          <Text style={styles.featureIcon}>📋</Text>
          <Text style={styles.featureTitle}>Records</Text>
          <Text style={styles.featureSub}>Tests & appointments</Text>
        </Animated.View>
      </View>

      <Animated.View style={[styles.btnWrap, btnStyle]}>
        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={() => router.replace('/(tabs)')}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaBtnText}>Get Started  →</Text>
        </TouchableOpacity>
        <Text style={styles.ctaSub}>No sign-up needed · All data stays on your phone</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1, backgroundColor: colors.background,
    paddingHorizontal: spacing.lg, paddingTop: 56, paddingBottom: spacing.xl,
  },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.lg },
  topLabel: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.subtext },
  brandName: { fontFamily: 'DancingScript_700Bold', fontSize: 42, color: colors.hotPink, lineHeight: 48 },
  avatarWrap: { paddingTop: spacing.xs },
  avatarPlaceholder: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: colors.blushPink, alignItems: 'center', justifyContent: 'center',
  },
  heroBanner: {
    backgroundColor: colors.hotPink, borderRadius: radius.xl,
    padding: spacing.lg, marginBottom: spacing.lg,
    height: 150, overflow: 'hidden', justifyContent: 'center',
  },
  heroContent: { zIndex: 2 },
  heroTitle: { fontFamily: 'DancingScript_700Bold', fontSize: 28, color: colors.white, lineHeight: 34, zIndex: 2 },
  heroSub: { fontFamily: 'Inter_400Regular', fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 6 },
  heroCircle1: { position: 'absolute', right: -30, top: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.12)' },
  heroCircle2: { position: 'absolute', right: 60, bottom: -60, width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.08)' },
  heroEmoji: { position: 'absolute', right: 24, bottom: 16, fontSize: 64 },
  sectionLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: colors.subtext, textTransform: 'uppercase', letterSpacing: 1, marginBottom: spacing.sm },
  cardRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },
  featureCard: { flex: 1, backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, gap: spacing.xs },
  featureIcon: { fontSize: 28 },
  featureTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.text },
  featureSub: { fontFamily: 'Inter_400Regular', fontSize: 11, color: colors.subtext },
  btnWrap: { marginTop: 'auto', alignItems: 'center', gap: spacing.sm },
  ctaBtn: { backgroundColor: colors.hotPink, borderRadius: radius.full, paddingVertical: spacing.md, paddingHorizontal: spacing.xl * 2, width: '100%', alignItems: 'center' },
  ctaBtnText: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: colors.white, letterSpacing: 0.5 },
  ctaSub: { fontFamily: 'Inter_400Regular', fontSize: 11, color: colors.subtext, textAlign: 'center' },
});
