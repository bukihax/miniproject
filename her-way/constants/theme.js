export const colors = {
  hotPink:      '#E91E8C',
  rosePink:     '#D4588A',
  blushPink:    '#F4B8D1',
  palePink:     '#FAD4E8',
  white:        '#FFFFFF',

  menstruation: '#E8647A',
  follicular:   '#4ECDC4',
  ovulation:    '#95D86B',
  luteal:       '#9B59B6',

  background:   '#FFF5F9',
  surface:      '#FFFFFF',
  surfaceHigh:  '#FEF0F5',
  text:         '#2D1B24',
  subtext:      '#9E7A8A',
  border:       '#F0D4E2',
  shadow:       '#E8648A',
};

export const spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32,
};

export const radius = {
  sm: 8, md: 16, lg: 24, xl: 32, full: 9999,
};

export function phaseGlow(color) {
  return {
    shadowColor: color,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  };
}

export function cardShadow() {
  return {
    shadowColor: '#E8648A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  };
}
