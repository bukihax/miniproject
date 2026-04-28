import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, {
  useSharedValue, useAnimatedStyle,
  withTiming, withDelay, withSpring, Easing,
} from 'react-native-reanimated';
import { colors, spacing, radius } from '../constants/theme';

const STORAGE_KEY = '@cycle_tracker:last_period_start';

export default function WelcomeScreen() {
  const [isNew, setIsNew] = useState(null);

  const titleOpacity = useSharedValue(0);
  const titleY       = useSharedValue(30);
  const tagOpacity   = useSharedValue(0);
  const btnOpacity   = useSharedValue(0);
  const btnY         = useSharedValue(20);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((val) => {
      if (val) {
        router.replace('/(tabs)');
      } else {
        setIsNew(true);
        titleOpacity.value = withTiming(1, { duration: 900 });
        titleY.value = withTiming(0, { duration: 900, easing: Easing.out(Easing.back(1.1)) });
        tagOpacity.value = withDelay(600, withTiming(1, { duration: 700 }));
        btnOpacity.value = withDelay(1000, withTiming(1, { duration: 600 }));
        btnY.value = withDelay(1000, withSpring(0, { damping: 14 }));
      }
    });
  }, []);

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleY.value }],
  }));

  const tagStyle = useAnimatedStyle(() => ({
    opacity: tagOpacity.value,
  }));

  const btnStyle = useAnimatedStyle(() => ({
    opacity: btnOpacity.value,
    transform: [{ translateY: btnY.value }],
  }));

  if (isNew === null) return null;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      {/* Decorative circles */}
      <View style={styles.circleTopRight} />
      <View style={styles.circleBottomLeft} />

      {/* Center content */}
      <View style={styles.center}>
        <Animated.Text style={[styles.brand, titleStyle]}>
          Her Way
        </Animated.Text>
        <Animated.Text style={[styles.tagline, tagStyle]}>
          your cycle, your way
        </Animated.Text>
      </View>

      {/* Bottom CTA */}
      <Animated.View style={[styles.btnWrap, btnStyle]}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => router.push('/onboarding')}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>Get Started</Text>
        </TouchableOpacity>
        <Text style={styles.sub}>No account needed · Stays on your phone</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl * 2,
  },

  // Decorative background circles
  circleTopRight: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: colors.blushPink,
    opacity: 0.5,
  },
  circleBottomLeft: {
    position: 'absolute',
    bottom: -80,
    left: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: colors.palePink,
    opacity: 0.6,
  },

  // Brand
  center: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  brand: {
    fontFamily: 'DancingScript_700Bold',
    fontSize: 72,
    color: colors.hotPink,
    lineHeight: 80,
  },
  tagline: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: colors.subtext,
    letterSpacing: 1,
  },

  // Button
  btnWrap: {
    position: 'absolute',
    bottom: 60,
    left: spacing.xl,
    right: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  btn: {
    backgroundColor: colors.hotPink,
    borderRadius: radius.full,
    paddingVertical: spacing.md,
    width: '100%',
    alignItems: 'center',
  },
  btnText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: colors.white,
    letterSpacing: 0.5,
  },
  sub: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: colors.subtext,
  },
});
