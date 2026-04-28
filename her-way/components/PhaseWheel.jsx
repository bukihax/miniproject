import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path, G, Circle, Text as SvgText } from 'react-native-svg';
import Animated, {
  useSharedValue, useAnimatedStyle,
  withTiming, Easing, runOnJS,
} from 'react-native-reanimated';
import { colors } from '../constants/theme';
import { PHASE_ORDER, PHASES } from '../utils/phaseEngine';

const SIZE = 240;
const CENTER = SIZE / 2;
const RADIUS = 108;
const SEGMENTS = PHASE_ORDER.length;
const SEGMENT_ANGLE = 360 / SEGMENTS;

function polar(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function slicePath(cx, cy, r, startAngle, endAngle) {
  const s = polar(cx, cy, r, startAngle);
  const e = polar(cx, cy, r, endAngle);
  return `M ${cx} ${cy} L ${s.x} ${s.y} A ${r} ${r} 0 0 1 ${e.x} ${e.y} Z`;
}

export default function PhaseSpinWheel({ selectedPhaseId, onPhaseChange }) {
  const rotation = useSharedValue(0);
  // useRef instead of shared value — readable reliably from JS thread
  const isSpinning = useRef(false);
  const selectedIndex = PHASE_ORDER.indexOf(selectedPhaseId);

  useEffect(() => {
    // Landing angle for each index: 315 - index * 90
    const landAngle = 315 - selectedIndex * SEGMENT_ANGLE;
    rotation.value = withTiming(landAngle, { duration: 800, easing: Easing.out(Easing.back(1.1)) });
  }, [selectedPhaseId]);

  function spin() {
    if (isSpinning.current) return;
    isSpinning.current = true;

    const landIndex = Math.floor(Math.random() * SEGMENTS);

    // Target angle for the landing segment
    const landAngle = 315 - landIndex * SEGMENT_ANGLE;

    // Current rotation normalised to 0–360
    const current = ((rotation.value % 360) + 360) % 360;

    // How far forward to spin to reach landAngle (always moves forward)
    let delta = landAngle - current;
    if (delta <= 0) delta += 360;

    // Add 4–6 full extra rotations for the spin effect
    const extraSpins = (4 + Math.floor(Math.random() * 3)) * 360;
    const total = rotation.value + extraSpins + delta;

    rotation.value = withTiming(
      total,
      { duration: 3500, easing: Easing.out(Easing.cubic) },
      () => {
        isSpinning.current = false;
        runOnJS(onPhaseChange)(PHASE_ORDER[landIndex]);
      },
    );
  }

  const wheelStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.pointer} />
      <Animated.View style={wheelStyle}>
        <Svg width={SIZE} height={SIZE}>
          {PHASE_ORDER.map((phaseId, i) => {
            const startAngle = i * SEGMENT_ANGLE - 90;
            const endAngle   = startAngle + SEGMENT_ANGLE;
            const phase      = PHASES[phaseId];
            const midAngle   = startAngle + SEGMENT_ANGLE / 2;
            const labelPos   = polar(CENTER, CENTER, RADIUS * 0.62, midAngle);
            return (
              <G key={phaseId}>
                <Path d={slicePath(CENTER, CENTER, RADIUS, startAngle, endAngle)} fill={phase.color} />
                <SvgText
                  x={labelPos.x} y={labelPos.y}
                  textAnchor="middle" dominantBaseline="middle"
                  fontSize={12} fontWeight="bold" fill="#FFFFFF"
                  rotation={midAngle + 90}
                  origin={`${labelPos.x},${labelPos.y}`}
                >
                  {phase.label}
                </SvgText>
              </G>
            );
          })}
          <Circle cx={CENTER} cy={CENTER} r={22} fill={colors.white} />
          <Circle cx={CENTER} cy={CENTER} r={14} fill={colors.hotPink} opacity={0.2} />
          <Circle cx={CENTER} cy={CENTER} r={6} fill={colors.hotPink} opacity={0.6} />
        </Svg>
      </Animated.View>
      <View style={styles.outerRing} pointerEvents="none" />
      <TouchableOpacity style={styles.spinBtn} onPress={spin} activeOpacity={0.8}>
        <Text style={styles.spinBtnText}>Spin to Explore</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 14, paddingTop: 12 },
  pointer: {
    width: 0, height: 0,
    borderLeftWidth: 10, borderRightWidth: 10, borderBottomWidth: 18,
    borderLeftColor: 'transparent', borderRightColor: 'transparent',
    borderBottomColor: colors.hotPink,
    marginBottom: -8, zIndex: 10,
  },
  outerRing: {
    position: 'absolute', top: 30,
    width: SIZE + 8, height: SIZE + 8,
    borderRadius: (SIZE + 8) / 2,
    borderWidth: 3, borderColor: colors.blushPink,
    pointerEvents: 'none',
  },
  spinBtn: {
    backgroundColor: colors.hotPink,
    borderRadius: 999,
    paddingVertical: 12, paddingHorizontal: 36,
    marginTop: 4,
  },
  spinBtnText: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.white, letterSpacing: 0.5 },
});
