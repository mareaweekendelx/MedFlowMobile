// MedFlow Mobile — Design tokens
export const colors = {
  primary: '#0B4F8A',       // Deep medical blue
  primaryLight: '#1A6BB5',
  primaryDark: '#083A6A',
  secondary: '#00A99D',     // Teal accent
  secondaryLight: '#00C4B7',
  background: '#F0F4F8',    // Soft blue-gray background
  surface: '#FFFFFF',
  border: '#D1DCE8',
  text: {
    primary: '#1A2B3C',
    secondary: '#4A6278',
    muted: '#8A9DB0',
    onPrimary: '#FFFFFF',
  },
  status: {
    waiting: '#F59E0B',
    triagem: '#3B82F6',
    atendimento: '#8B5CF6',
    concluido: '#10B981',
    urgente: '#EF4444',
  },
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  h2: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },
  h3: { fontSize: 18, fontWeight: '600' },
  body: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  bodySmall: { fontSize: 13, fontWeight: '400', lineHeight: 19 },
  caption: { fontSize: 11, fontWeight: '500', letterSpacing: 0.5 },
  label: { fontSize: 12, fontWeight: '600', letterSpacing: 0.8 },
};
