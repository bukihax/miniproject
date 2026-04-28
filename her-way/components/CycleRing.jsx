import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '../constants/theme';
import { PHASES, PHASE_ORDER, DEFAULT_CYCLE_LENGTH } from '../utils/phaseEngine';

const SIZE = 260;
const CENTER = SIZE / 2;
const OUTER_R = 110;
const INNER_R = 72;

function polar(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function donutSlicePath(cx, cy, outerR, innerR, startAngle, endAngle) {
  const oStart = polar(cx, cy, outerR, startAngle);
  const oEnd   = polar(cx, cy, outerR, endAngle);
  const iStart = polar(cx, cy, innerR, startAngle);
  const iEnd   = polar(cx, cy, innerR, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return [
    `M ${oStart.x} ${oStart.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${oEnd.x} ${oEnd.y}`,
    `L ${iEnd.x} ${iEnd.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${iStart.x} ${iStart.y}`,
    'Z',
  ].join(' ');
}

export default function CycleRing({ cycleDay, phaseData, nextPeriod }) {
  if (!phaseData) return null;

  const degsPerDay = 360 / DEFAULT_CYCLE_LENGTH;
  const gap = 0.8;

  let dayStart = 0;
  const phaseBoundaries = PHASE_ORDER.map((id) => {
    const phase = PHASES[id];
    const start = dayStart;
    dayStart += phase.duration;
    return { id, startDay: start, endDay: dayStart };
  });

  function colorForDay(day) {
    const b = phaseBoundaries.find((p) => day >= p.startDay && day < p.endDay);
    return b ? PHASES[b.id].color : colors.blushPink;
  }

  const daysLeft = nextPeriod
    ? Math.ceil((new Date(nextPeriod) - new Date()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <View style={styles.wrap}>
      <Svg width={SIZE} height={SIZE}>
        {Array.from({ length: DEFAULT_CYCLE_LENGTH }, (_, i) => {
          const startAngle = i * degsPerDay + gap / 2;
          const endAngle   = (i + 1) * degsPerDay - gap / 2;
          const isToday    = i + 1 === cycleDay;
          const isPast     = i + 1 < cycleDay;
          const dayColor   = colorForDay(i);
          return (
            <Path
              key={i}
              d={donutSlicePath(CENTER, CENTER, OUTER_R, INNER_R, startAngle, endAngle)}
              fill={dayColor}
              opacity={isPast ? 1 : isToday ? 1 : 0.25}
            />
          );
        })}

        {(() => {
          const todayAngle = (cycleDay - 1) * degsPerDay + degsPerDay / 2;
          const dotPos = polar(CENTER, CENTER, OUTER_R + 10, todayAngle);
          return (
            <Circle cx={dotPos.x} cy={dotPos.y} r={6} fill={colors.hotPink} stroke={colors.white} strokeWidth={2} />
          );
        })()}
      </Svg>

      <View style={styles.centerText} pointerEvents="none">
        <Text style={styles.centerPhase}>{phaseData.phase.icon}</Text>
        <Text style={styles.centerPhaseName}>{phaseData.phase.label}</Text>
        {daysLeft !== null && daysLeft > 0 && (
          <>
            <Text style={styles.centerCountLabel}>next period in</Text>
            <Text style={styles.centerCount}>{daysLeft}</Text>
            <Text style={styles.centerCountUnit}>days</Text>
          </>
        )}
        <Text style={styles.centerDay}>Day {cycleDay}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center', position: 'relative' },
  centerText: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: INNER_R * 2 - 16,
  },
  centerPhase: { fontSize: 26 },
  centerPhaseName: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: '#D4588A', marginTop: 2 },
  centerCountLabel: { fontFamily: 'Inter_400Regular', fontSize: 10, color: '#9E7A8A', marginTop: 6 },
  centerCount: { fontFamily: 'DancingScript_700Bold', fontSize: 38, color: '#2D1B24', lineHeight: 42 },
  centerCountUnit: { fontFamily: 'Inter_600SemiBold', fontSize: 12, color: '#E91E8C' },
  centerDay: { fontFamily: 'Inter_400Regular', fontSize: 10, color: '#9E7A8A', marginTop: 2 },
});
