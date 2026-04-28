export const PHASES = {
  menstruation: {
    id: 'menstruation',
    label: 'Menstruation',
    color: '#E8647A',
    icon: '🌹',
    duration: 5,
    symptoms: ['Cramps', 'Fatigue', 'Irritability', 'Breast tenderness'],
    order: 0,
  },
  follicular: {
    id: 'follicular',
    label: 'Follicular',
    color: '#4ECDC4',
    icon: '🌱',
    duration: 9,
    symptoms: ['High energy', 'Clear skin', 'Sharp focus', 'Feeling best'],
    order: 1,
  },
  ovulation: {
    id: 'ovulation',
    label: 'Ovulation',
    color: '#95D86B',
    icon: '✨',
    duration: 1,
    symptoms: ['Heightened drive', 'Bloating', 'Breast soreness', 'Clear discharge'],
    order: 2,
  },
  luteal: {
    id: 'luteal',
    label: 'Luteal',
    color: '#9B59B6',
    icon: '🌙',
    duration: 14,
    symptoms: ['Anxiety', 'Mood swings', 'Acne', 'Food cravings'],
    order: 3,
  },
};

export const PHASE_ORDER = ['menstruation', 'follicular', 'ovulation', 'luteal'];

export const DEFAULT_CYCLE_LENGTH =
  PHASES.menstruation.duration +
  PHASES.follicular.duration +
  PHASES.ovulation.duration +
  PHASES.luteal.duration;

function getPhaseBoundaries() {
  let day = 1;
  return PHASE_ORDER.map((id) => {
    const start = day;
    const end = day + PHASES[id].duration - 1;
    day = end + 1;
    return { phaseId: id, startDay: start, endDay: end };
  });
}

export function calculateCurrentPhase(lastPeriodStart, today = new Date()) {
  const start = stripTime(lastPeriodStart);
  const now = stripTime(today);
  const totalDaysElapsed = Math.floor((now - start) / MS_PER_DAY);
  const cycleDay = (totalDaysElapsed % DEFAULT_CYCLE_LENGTH) + 1;
  const boundaries = getPhaseBoundaries();
  const boundary = boundaries.find(
    (b) => cycleDay >= b.startDay && cycleDay <= b.endDay
  );
  const phase = PHASES[boundary.phaseId];
  const dayInPhase = cycleDay - boundary.startDay + 1;
  const daysRemainingInPhase = boundary.endDay - cycleDay;
  const progress = (dayInPhase - 1) / phase.duration;
  return { cycleDay, phase, dayInPhase, daysRemainingInPhase, progress };
}

export function predictNextPeriod(lastPeriodStart, today = new Date()) {
  const start = stripTime(lastPeriodStart);
  const now = stripTime(today);
  const totalDaysElapsed = Math.floor((now - start) / MS_PER_DAY);
  const daysIntoCurrentCycle = totalDaysElapsed % DEFAULT_CYCLE_LENGTH;
  const daysUntilNext = DEFAULT_CYCLE_LENGTH - daysIntoCurrentCycle;
  const nextDate = new Date(now);
  nextDate.setDate(nextDate.getDate() + daysUntilNext);
  return nextDate;
}

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function stripTime(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function dateKey(date = new Date()) {
  return new Date(date).toISOString().split('T')[0];
}
