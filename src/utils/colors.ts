export const Colors = {
  // Background
  background: '#0A0A0A',
  surface: '#1A1A1A',
  surfaceLight: '#2A2A2A',
  surfaceLighter: '#3A3A3A',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#AAAAAA',
  textMuted: '#888888',
  textDisabled: '#666666',

  // Accent
  primary: '#4A90D9',
  primaryLight: '#6BA5E7',
  primaryDark: '#357ABD',

  // Status
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#FF4444',
  info: '#2196F3',

  // TV Brand Colors
  samsung: '#1428A0',
  lg: '#A50034',
  sony: '#000000',
  roku: '#6F2585',
  androidTv: '#3DDC84',

  // App Colors
  netflix: '#E50914',
  youtube: '#FF0000',
  primeVideo: '#00A8E1',
  disneyPlus: '#113CCF',
  hulu: '#1CE783',
  hboMax: '#9900FF',

  // Buttons
  buttonDefault: '#2A2A2A',
  buttonPressed: '#3A3A3A',
  buttonPower: '#FF4444',
  buttonNavigation: '#4A90D9',
};

export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 8,
  },
  glow: (color: string) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  }),
};
