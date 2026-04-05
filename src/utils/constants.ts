export const APP_NAME = 'TV Remote';
export const APP_VERSION = '1.0.0';

// Discovery settings
export const DISCOVERY_TIMEOUT = 30000; // 30 seconds
export const DISCOVERY_INTERVAL = 2000; // 2 seconds

// TV Ports
export const TV_PORTS = {
  SAMSUNG: [8001, 8002],
  LG: [8080, 3000],
  ROKU: [8060, 3000],
  ANDROID_TV: [6466, 8008, 8009],
  PHILIPS: [1925],
  TOSHIBA: [56789],
  HISENSE: [10001],
};

// SSDP Settings
export const SSDP_MULTICAST_ADDRESS = '239.255.255.250';
export const SSDP_PORT = 1900;

// Storage Keys
export const STORAGE_KEYS = {
  DEVICES: '@tv_remote_devices',
  SETTINGS: '@tv_remote_settings',
  LAST_CONNECTED: '@tv_remote_last_connected',
};

// Default Settings
export const DEFAULT_SETTINGS = {
  hapticFeedback: true,
  soundEffects: true,
  autoConnect: true,
  darkMode: true,
};

// Button Sizes
export const BUTTON_SIZES = {
  small: { width: 45, height: 45, iconSize: 20 },
  medium: { width: 60, height: 60, iconSize: 24 },
  large: { width: 75, height: 75, iconSize: 28 },
  xlarge: { width: 100, height: 60, iconSize: 24 },
};

// D-Pad Size
export const DPAD_SIZE = 220;

// Animation Durations
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
};

// Haptic Feedback Patterns
export const HAPTIC = {
  light: 20,
  medium: 50,
  heavy: 100,
};
