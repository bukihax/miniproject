import { useEffect } from 'react';
import { View } from 'react-native';
import Svg, { Path, Circle, Ellipse, Defs, RadialGradient, Stop, G } from 'react-native-svg';
import Animated, {
  useSharedValue, useAnimatedStyle, useAnimatedProps,
  withRepeat, withTiming, withSequence, interpolate, Easing,
} from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);

const PHASE_CONFIG = {
  menstruation: { bodyColor: '#C0394F', accentColor: '#E8647A', glowColor: '#E8647A', dropColor: '#8B1A2A' },
  follicular:   { bodyColor: '#2A7A75', accentColor: '#4ECDC4', glowColor: '#4ECDC4', dropColor: '#4ECDC4' },
  ovulation:    { bodyColor: '#5A9E35', accentColor: '#95D86B', glowColor: '#95D86B', dropColor: '#95D86B' },
  luteal:       { bodyColor: '#6B3A8A', accentColor: '#9B59B6', glowColor: '#9B59B6', dropColor: '#9B59B6' },
};

export default function UterusAnimation({ phaseId = 'menstruation', progress = 0 }) {
  const config = PHASE_CONFIG[phaseId] ?? PHASE_CONFIG.menstruation;
  const pulse = useSharedValue(0);
  const drip = useSharedValue(0);
  const glow = useSharedValue(0);

  useEffect(() => {
    const duration = phaseId === 'menstruation' ? 900 : 1400;
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration, easing: Easing.in(Easing.quad) }),
      ),
      -1, false,
    );
    if (phaseId === 'menstruation') {
      drip.value = withRepeat(withTiming(1, { duration: 1800, easing: Easing.linear }), -1, false);
    } else {
      drip.value = 0;
    }
    glow.value = withRepeat(
      withSequence(withTiming(1, { duration: 1200 }), withTiming(0, { duration: 1200 })),
      -1, false,
    );
  }, [phaseId]);

  const bodyStyle = useAnimatedStyle(() => {
    const scale = interpolate(pulse.value, [0, 1], [1, 1 + 0.04 * (1 + progress)]);
    return { transform: [{ scale }] };
  });

  const dripProps = useAnimatedProps(() => ({
    cy: interpolate(drip.value, [0, 1], [145, 175]),
    opacity: interpolate(drip.value, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
    r: interpolate(drip.value, [0, 1], [4, 2]),
  }));

  const glowProps = useAnimatedProps(() => ({
    opacity: interpolate(glow.value, [0, 1], [0.3, 0.8 + 0.2 * progress]),
  }));

  const follicleProps = useAnimatedProps(() => ({
    r: interpolate(pulse.value, [0, 1], [6, 9 + 3 * progress]),
    opacity: interpolate(pulse.value, [0, 1], [0.6, 1]),
  }));

  return (
    <View>
      <Animated.View style={bodyStyle}>
        <Svg width={200} height={200} viewBox="0 0 200 200">
          <Defs>
            <RadialGradient id="bodyGrad" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={config.accentColor} stopOpacity="0.8" />
              <Stop offset="100%" stopColor={config.bodyColor} stopOpacity="1" />
            </RadialGradient>
            <RadialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={config.glowColor} stopOpacity="0.6" />
              <Stop offset="100%" stopColor={config.glowColor} stopOpacity="0" />
            </RadialGradient>
          </Defs>

          {phaseId === 'ovulation' && (
            <AnimatedCircle cx="100" cy="105" r="70" fill="url(#glowGrad)" animatedProps={glowProps} />
          )}

          <Path
            d={`M 100 155 C 60 140, 30 115, 35 85 C 38 60, 60 50, 75 55
                C 83 58, 90 65, 100 70 C 110 65, 117 58, 125 55
                C 140 50, 162 60, 165 85 C 170 115, 140 140, 100 155 Z`}
            fill="url(#bodyGrad)"
          />
          <Ellipse cx="100" cy="158" rx="14" ry="10" fill={config.bodyColor} />
          <Ellipse cx="100" cy="163" rx="8" ry="6" fill={config.accentColor} opacity={0.6} />

          <Path d="M 36 82 Q 20 70, 22 55 Q 24 42, 35 40" stroke={config.accentColor} strokeWidth="3" fill="none" strokeLinecap="round" />
          <Path d="M 164 82 Q 180 70, 178 55 Q 176 42, 165 40" stroke={config.accentColor} strokeWidth="3" fill="none" strokeLinecap="round" />
          <Ellipse cx="30" cy="40" rx="12" ry="9" fill={config.accentColor} opacity={0.8} />
          <Ellipse cx="170" cy="40" rx="12" ry="9" fill={config.accentColor} opacity={0.8} />

          {phaseId === 'menstruation' && (
            <>
              <Path
                d={`M 100 148 C 68 135, 48 115, 52 90 C 55 72, 72 64, 82 67
                    C 90 70, 95 76, 100 80 C 105 76, 110 70, 118 67
                    C 128 64, 145 72, 148 90 C 152 115, 132 135, 100 148 Z`}
                fill="#8B1A2A"
                opacity={0.6 + 0.3 * progress}
              />
              <AnimatedCircle cx="100" cy="145" fill={config.dropColor} animatedProps={dripProps} />
            </>
          )}

          {phaseId === 'follicular' && (
            <G>
              <AnimatedCircle cx="85" cy="95" fill={config.accentColor} animatedProps={follicleProps} />
              <Circle cx="112" cy="100" r={5 + 3 * progress} fill={config.accentColor} opacity={0.5} />
              <Circle cx="98" cy="115" r={4} fill={config.accentColor} opacity={0.4} />
            </G>
          )}

          {phaseId === 'ovulation' && (
            <>
              <Circle cx="170" cy="40" r={8 + 4 * progress} fill="#FFFFFF" opacity={0.9} />
              <Circle cx="170" cy="40" r={4} fill={config.accentColor} opacity={1} />
            </>
          )}

          {phaseId === 'luteal' && (
            <Path
              d={`M 100 150 C 65 136, 44 113, 48 88 C 51 68, 68 60, 80 63
                  C 88 66, 94 73, 100 77 C 106 73, 112 66, 120 63
                  C 132 60, 149 68, 152 88 C 156 113, 135 136, 100 150 Z`}
              fill="#6B3A8A"
              opacity={0.5 + 0.4 * progress}
            />
          )}
        </Svg>
      </Animated.View>
    </View>
  );
}
